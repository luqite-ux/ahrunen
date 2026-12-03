# Content Maintenance Scope — Anhui Runen Environmental Technology Co., Ltd. (ahrunen)

- Tenant ID: `903b79d7-83f1-4e80-8cda-2594a0d503c1`
- Task ID: `17f538dd-9816-4a52-b815-de630d48e81d`
- Site ID: `28a5fa91-dc2e-4b73-a130-76e57b8d702c`
- Single Authoritative Source Mapping:
  - Fixed Homepage / Page Copy, Hero Banners (desktop & mobile), Navigation Links, Typography Controls & Per-Route SEO: Managed via **Unified Site Content Protocol (`site_content` v1)**.
  - Evaporator Products (8 models), Specs, Alloys & Product Galleries: Managed independently in **`products`** (`/admin/products`).
  - Product Categories (4 series): Managed independently in **`product_categories`** (`/admin/categories`).
  - News Releases: Managed independently in **`articles`** (`/admin/articles`, sorted by `sort_order ASC, published_at DESC NULLS LAST, id ASC`).
  - Site Identity, Logo, Favicon, Analytics IDs, Certificates (15), Cases (6), Cooperative Clients (19), CNC Fleet (6), Sectors (8) & Grouped FAQ (8): Stored under **`tenants`** (`/admin/settings`) & `tenants.extra_settings`.
  - Media Assets (42 uploaded assets): Stored in Cloudflare R2 under `tenants/903b79d7-83f1-4e80-8cda-2594a0d503c1/...` & indexed in `media_assets`.
- Duplicate legacy `content_entries` editing surfaces are disabled once `site_content` published snapshot adoption verifies live.
