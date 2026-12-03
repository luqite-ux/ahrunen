'use client'

import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

export type Metallurgy = 'TA2 Titanium' | 'Duplex 2205' | '316L' | '304'

interface MvrProcess3DProps {
  capacity: number
  metallurgy: Metallurgy
  step: number
  forceStatic?: boolean
}

const METAL_COLORS: Record<Metallurgy, string> = {
  'TA2 Titanium': '#8f9aa6',
  'Duplex 2205': '#bfc6cd',
  '316L': '#d3d8dd',
  '304': '#e4e7ea',
}

const FLOW_COLORS = { feed: '#0f172a', vapor: '#006bb7', concentrate: '#009542', condensate: '#5b6b7a' } as const
type FlowKind = keyof typeof FLOW_COLORS

const STEP_FLOWS: Record<number, FlowKind[]> = {
  0: ['feed'],
  1: ['vapor', 'feed'],
  2: ['concentrate', 'vapor'],
  3: ['concentrate', 'condensate'],
}

function planFor(capacity: number) {
  if (capacity <= 500) return { units: 1, scale: capacity <= 150 ? 0.72 : 0.88, mvr: true }
  if (capacity <= 1500) return { units: 1, scale: 1, mvr: true }
  if (capacity <= 3500) return { units: 2, scale: 1, mvr: true }
  if (capacity <= 5000) return { units: 2, scale: 1, mvr: false }
  return { units: 3, scale: 1, mvr: false }
}

interface Flow {
  curve: THREE.CatmullRomCurve3
  kind: FlowKind
  meshes: THREE.Mesh[]
  offsets: number[]
}

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

function StaticSchematic({ metallurgy }: { metallurgy: Metallurgy }) {
  return (
    <svg viewBox="0 0 720 360" role="img" aria-label="Process schematic: feed preheater, calandria, separator, vapor compressor and salt centrifuge" className="h-full w-full">
      <rect width="720" height="360" fill="#ffffff" />
      <g stroke="#e5e5e5" fill="#ffffff" strokeWidth="2">
        <rect x="40" y="220" width="90" height="60" rx="6" />
        <rect x="190" y="110" width="70" height="170" rx="10" fill={METAL_COLORS[metallurgy]} />
        <rect x="330" y="80" width="110" height="140" rx="14" fill={METAL_COLORS[metallurgy]} />
        <path d="M330 220 L440 220 L400 270 L370 270 Z" fill={METAL_COLORS[metallurgy]} />
        <rect x="330" y="290" width="120" height="44" rx="8" fill="#007a3d" />
        <rect x="590" y="220" width="90" height="60" rx="30" fill="#007a3d" />
      </g>
      <g fill="none" strokeWidth="3" strokeLinecap="round">
        <path className="flow-dash" stroke="#0f172a" d="M130 250 H190" />
        <path className="flow-dash" stroke="#006bb7" d="M385 80 V40 H225 V110" />
        <path className="flow-dash" stroke="#009542" d="M400 270 H590" />
        <path className="flow-dash" stroke="#5b6b7a" d="M225 280 V310 H40" />
      </g>
      <g className="tabular" fontSize="12" fill="#0f172a" textAnchor="middle">
        <text x="85" y="305">Preheater</text>
        <text x="225" y="100">Calandria</text>
        <text x="385" y="150">Separator</text>
        <text x="390" y="318" fill="#ffffff">MVR compressor</text>
        <text x="635" y="310">Centrifuge</text>
      </g>
    </svg>
  )
}

export default function MvrProcess3D({ capacity, metallurgy, step, forceStatic = false }: MvrProcess3DProps) {
  const mountRef = useRef<HTMLDivElement>(null)
  const stepRef = useRef(step)
  const metalRef = useRef(metallurgy)
  const rebuildRef = useRef<((cap: number) => void) | null>(null)
  const metalMaterialRef = useRef<THREE.MeshStandardMaterial | null>(null)
  const [mode, setMode] = useState<'loading' | 'webgl' | 'static'>('loading')

  useEffect(() => {
    stepRef.current = step
  }, [step])

  useEffect(() => {
    metalRef.current = metallurgy
    metalMaterialRef.current?.color.set(METAL_COLORS[metallurgy])
  }, [metallurgy])

  useEffect(() => {
    rebuildRef.current?.(capacity)
  }, [capacity])

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const urlStatic = new URLSearchParams(window.location.search).get('webgl') === 'fallback'
    if (forceStatic || urlStatic || reduced || !hasWebGL()) {
      setMode('static')
      return
    }

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.setClearColor(0xffffff, 0)
    mount.appendChild(renderer.domElement)
    renderer.domElement.style.display = 'block'

    const scene = new THREE.Scene()
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100)
    camera.position.set(9, 8, 10)
    camera.lookAt(0, 1.8, 0)

    scene.add(new THREE.HemisphereLight(0xffffff, 0xffffff, 1.15))
    const sun = new THREE.DirectionalLight(0xffffff, 1.6)
    sun.position.set(6, 12, 7)
    sun.castShadow = true
    sun.shadow.mapSize.set(2048, 2048)
    sun.shadow.camera.left = -14
    sun.shadow.camera.right = 14
    sun.shadow.camera.top = 14
    sun.shadow.camera.bottom = -14
    sun.shadow.radius = 4
    scene.add(sun)

    const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ opacity: 0.16 }))
    floor.rotation.x = -Math.PI / 2
    floor.receiveShadow = true
    scene.add(floor)

    const metalMat = new THREE.MeshStandardMaterial({ color: METAL_COLORS[metalRef.current], metalness: 0.45, roughness: 0.38 })
    metalMaterialRef.current = metalMat
    const greenMat = new THREE.MeshStandardMaterial({ color: '#007a3d', metalness: 0.2, roughness: 0.5 })
    const darkMat = new THREE.MeshStandardMaterial({ color: '#334155', metalness: 0.3, roughness: 0.6 })
    const pipeMat = new THREE.MeshStandardMaterial({ color: '#cfd6dc', metalness: 0.2, roughness: 0.3, transparent: true, opacity: 0.38 })
    const sphereGeo = new THREE.SphereGeometry(0.075, 12, 12)
    const sphereMats: Record<FlowKind, THREE.MeshBasicMaterial> = {
      feed: new THREE.MeshBasicMaterial({ color: FLOW_COLORS.feed, transparent: true }),
      vapor: new THREE.MeshBasicMaterial({ color: FLOW_COLORS.vapor, transparent: true }),
      concentrate: new THREE.MeshBasicMaterial({ color: FLOW_COLORS.concentrate, transparent: true }),
      condensate: new THREE.MeshBasicMaterial({ color: FLOW_COLORS.condensate, transparent: true }),
    }

    let plant = new THREE.Group()
    scene.add(plant)
    let flows: Flow[] = []
    let impellers: THREE.Mesh[] = []
    let currentWidth = 8

    const cast = (m: THREE.Mesh) => {
      m.castShadow = true
      m.receiveShadow = true
      return m
    }
    const cyl = (r: number, h: number, mat: THREE.Material, seg = 40) => cast(new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg), mat))
    const box = (w: number, h: number, d: number, mat: THREE.Material) => cast(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat))

    const disposeGroup = (g: THREE.Group) => {
      g.traverse((o) => {
        const m = o as THREE.Mesh
        if (m.isMesh && m.geometry && m.geometry !== sphereGeo) m.geometry.dispose()
      })
      scene.remove(g)
    }

    const addPipe = (g: THREE.Group, pts: number[][], kind: FlowKind, spheres = 7) => {
      const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(p[0], p[1], p[2])), false, 'catmullrom', 0.05)
      const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 48, 0.07, 10, false), pipeMat)
      g.add(tube)
      const meshes: THREE.Mesh[] = []
      const offsets: number[] = []
      for (let i = 0; i < spheres; i++) {
        const s = new THREE.Mesh(sphereGeo, sphereMats[kind].clone())
        g.add(s)
        meshes.push(s)
        offsets.push(i / spheres)
      }
      flows.push({ curve, kind, meshes, offsets })
    }

    const build = (cap: number) => {
      disposeGroup(plant)
      plant = new THREE.Group()
      flows = []
      impellers = []
      const { units, scale, mvr } = planFor(cap)
      const spacing = 3.8
      const xs = Array.from({ length: units }, (_, i) => (i - (units - 1) / 2) * spacing)

      const unitGroup = new THREE.Group()
      xs.forEach((x, idx) => {
        const cal = cyl(0.55, 2.3, metalMat)
        cal.position.set(x - 0.95, 1.35, 0)
        unitGroup.add(cal)
        ;[0.2, 2.5].forEach((y) => {
          const fl = cyl(0.64, 0.1, darkMat)
          fl.position.set(x - 0.95, y, 0)
          unitGroup.add(fl)
        })

        const sepBody = cyl(0.85, 1.9, metalMat)
        sepBody.position.set(x + 0.95, 2.75, 0)
        unitGroup.add(sepBody)
        const dome = cast(new THREE.Mesh(new THREE.SphereGeometry(0.85, 36, 18, 0, Math.PI * 2, 0, Math.PI / 2), metalMat))
        dome.position.set(x + 0.95, 3.7, 0)
        unitGroup.add(dome)
        const cone = cast(new THREE.Mesh(new THREE.ConeGeometry(0.85, 0.9, 36), metalMat))
        cone.rotation.x = Math.PI
        cone.position.set(x + 0.95, 1.35, 0)
        unitGroup.add(cone)
        const leg = cyl(0.18, 0.5, darkMat)
        leg.position.set(x + 0.95, 0.65, 0)
        unitGroup.add(leg)

        addPipe(unitGroup, [[x - 0.95, 2.5, 0], [x - 0.95, 2.9, 0], [x + 0.1, 3.0, 0], [x + 0.1, 3.0, 0.01], [x + 0.1, 3.0, 0], [x + 0.1, 2.9, 0]], 'concentrate', 4)
        addPipe(unitGroup, [[x + 0.95, 0.6, 0], [x + 0.95, 0.3, 0], [x - 0.95, 0.3, 0], [x - 0.95, 0.2, 0], [x - 0.95, 0.4, 0]], 'concentrate', 6)

        if (mvr) {
          const body = box(1.7, 0.8, 0.9, greenMat)
          body.position.set(x + 0.2, 0.55, 2.1)
          unitGroup.add(body)
          const motor = cyl(0.42, 1.0, greenMat)
          motor.rotation.z = Math.PI / 2
          motor.position.set(x + 1.3, 0.62, 2.1)
          unitGroup.add(motor)
          const imp = cast(new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.12, 24), new THREE.MeshStandardMaterial({ color: '#009542', metalness: 0.4, roughness: 0.4 })))
          imp.rotation.z = Math.PI / 2
          imp.position.set(x - 0.68, 0.55, 2.1)
          unitGroup.add(imp)
          impellers.push(imp)
          const skidBase = box(3.0, 0.1, 1.2, darkMat)
          skidBase.position.set(x + 0.4, 0.05, 2.1)
          unitGroup.add(skidBase)
          addPipe(unitGroup, [[x + 0.95, 3.8, 0], [x + 0.95, 4.5, 0], [x + 0.95, 4.5, 2.1], [x + 0.2, 1.1, 2.1]], 'vapor', 8)
          addPipe(unitGroup, [[x - 0.7, 0.8, 2.1], [x - 0.95, 1.2, 1.3], [x - 0.95, 1.2, 0.55]], 'vapor', 4)
        } else {
          const header = cyl(0.14, 3.2, darkMat)
          header.rotation.z = Math.PI / 2
          header.position.set(x, 4.3, -1.0)
          unitGroup.add(header)
          addPipe(unitGroup, [[x + 0.95, 3.8, 0], [x + 0.95, 4.3, -0.5], [x + 1.9 + (idx < units - 1 ? 0.2 : 0), 4.3, -0.5], [x + 2.85, 2.8, 0]], 'vapor', 8)
        }

        addPipe(unitGroup, [[x - 0.95, 0.7, -0.55], [x - 0.95, 0.3, -1.9], [x + 0.95, 0.3, -1.9]], 'condensate', 6)
      })
      plant.add(unitGroup)

      const left = xs[0] - 2.6
      const right = xs[xs.length - 1] + 2.8
      for (let i = 0; i < 4; i++) {
        const plate = box(0.1, 1.0, 0.9, metalMat)
        plate.position.set(left - 0.3 + i * 0.17, 0.6, -1.4)
        plant.add(plate)
      }
      const frame = box(1.1, 0.1, 1.1, darkMat)
      frame.position.set(left + 0.05, 0.05, -1.4)
      plant.add(frame)
      addPipe(plant, [[left - 2.2, 0.35, -1.4], [left, 0.35, -1.4], [xs[0] - 1.6, 0.35, -0.7], [xs[0] - 0.95, 0.35, -0.3]], 'feed', 8)

      const centrifuge = cyl(0.55, 1.1, greenMat)
      centrifuge.position.set(right, 0.75, 0.2)
      plant.add(centrifuge)
      const cenBase = box(1.3, 0.2, 1.3, darkMat)
      cenBase.position.set(right, 0.1, 0.2)
      plant.add(cenBase)
      const last = xs[xs.length - 1]
      addPipe(plant, [[last + 0.95, 0.45, 0], [last + 1.8, 0.45, 0.1], [right - 0.5, 0.9, 0.2]], 'concentrate', 6)
      addPipe(plant, [[right, 0.2, 0.9], [right + 1.4, 0.3, 1.6]], 'condensate', 4)

      plant.scale.setScalar(scale)
      scene.add(plant)
      currentWidth = (right - (left - 2.2)) * scale + 2
      resize()
    }

    const resize = () => {
      const w = mount.clientWidth || 1
      const h = mount.clientHeight || 1
      renderer.setSize(w, h, false)
      renderer.domElement.style.width = '100%'
      renderer.domElement.style.height = '100%'
      const aspect = w / h
      const viewW = Math.max(currentWidth * 1.05, 12)
      const viewH = viewW / aspect
      const half = Math.max(viewH, 7.5) / 2
      camera.left = -half * aspect
      camera.right = half * aspect
      camera.top = half
      camera.bottom = -half
      camera.updateProjectionMatrix()
    }

    rebuildRef.current = build
    build(capacity)
    setMode('webgl')

    const ro = new ResizeObserver(resize)
    ro.observe(mount)

    let visible = true
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
    })
    io.observe(mount)

    const clock = new THREE.Clock()
    let raf = 0
    const tick = () => {
      raf = requestAnimationFrame(tick)
      if (!visible) return
      const dt = clock.getDelta()
      const active = STEP_FLOWS[stepRef.current] ?? []
      impellers.forEach((m) => (m.rotation.x += dt * (active.includes('vapor') ? 9 : 2)))
      flows.forEach((f) => {
        const on = active.includes(f.kind)
        f.meshes.forEach((m, i) => {
          f.offsets[i] = (f.offsets[i] + dt * (on ? 0.16 : 0.03)) % 1
          m.position.copy(f.curve.getPointAt(f.offsets[i]))
          ;(m.material as THREE.MeshBasicMaterial).opacity = on ? 1 : 0.18
        })
      })
      plant.rotation.y = Math.sin(clock.elapsedTime * 0.25) * 0.06
      renderer.render(scene, camera)
    }
    tick()

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      rebuildRef.current = null
      disposeGroup(plant)
      renderer.dispose()
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="relative h-full w-full bg-white">
      {mode === 'loading' && (
        <div className="absolute inset-0 flex items-end gap-4 p-10" aria-hidden>
          <div className="h-1/2 w-16 animate-pulse rounded-md border border-[#e5e5e5] bg-white" />
          <div className="h-2/3 w-24 animate-pulse rounded-md border border-[#e5e5e5] bg-white" />
          <div className="h-1/3 w-20 animate-pulse rounded-md border border-[#e5e5e5] bg-white" />
        </div>
      )}
      {mode === 'static' && <StaticSchematic metallurgy={metallurgy} />}
      <div
        ref={mountRef}
        className={mode === 'static' ? 'hidden' : 'h-full w-full'}
        role="img"
        aria-label="Interactive 3D model of an MVR evaporation and crystallization plant"
      />
    </div>
  )
}
