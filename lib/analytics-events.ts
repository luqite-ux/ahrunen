/**
 * B2B 独立站标准化转化事件追踪模块
 *
 * 沉淀自扬州华力机泵（analytics-events.js）与达伟新能源（GA4 + GTM）实践：
 * - 自动上报 6 类无 PII 核心转化事件：
 *   1. generate_lead（仅在服务端 /api/inquiries 返回成功时手动调用）
 *   2. thank_you_view（访问 /thank-you 及其多语言路径自动触发）
 *   3. whatsapp_click（点击 wa.me / api.whatsapp.com 链接）
 *   4. email_click（点击 mailto: 链接，仅上报域名或标记，不发访客隐私）
 *   5. language_switch（点击带 hreflang 属性的语言切换链接）
 *   6. file_download（点击 .pdf / .dwg / .step / .zip 等技术文档下载链接）
 * - 严禁向 GA4/GTM 发送姓名、邮箱、电话、留言或含个人信息的查询串。
 */

declare global {
  interface Window {
    gtag?: (command: 'event', eventName: string, params?: Record<string, string | number | boolean>) => void;
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export interface AnalyticsConfig {
  /** 支持的多语言前缀，默认 ['en', 'ru', 'ar', 'fr', 'es', 'th', 'vi', 'id', 'zh'] */
  locales?: string[];
  /** 感谢页路径片段，默认 'thank-you' */
  thankYouSegment?: string;
}

const DEFAULT_LOCALES = ['en', 'ru', 'ar', 'fr', 'es', 'th', 'vi', 'id', 'zh'];

export function detectLocaleFromPath(pathname: string, locales: string[] = DEFAULT_LOCALES): string {
  const nonEn = locales.filter((l) => l !== 'en');
  if (!nonEn.length) return 'en';
  const re = new RegExp(`^/(${nonEn.join('|')})(?:/|$)`);
  const match = re.exec(pathname);
  return match?.[1] || 'en';
}

export function trackConversionEvent(
  eventName:
    | 'generate_lead'
    | 'thank_you_view'
    | 'whatsapp_click'
    | 'email_click'
    | 'language_switch'
    | 'file_download',
  params: Record<string, string | number | boolean> = {}
): void {
  if (typeof window === 'undefined') return;
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  } else if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: eventName, ...params });
  }
}

/**
 * 在根客户端组件（如 AnalyticsEventsListener）的 useEffect 中调用一次，返回清理函数
 */
export function initStandardConversionTracking(config: AnalyticsConfig = {}): () => void {
  if (typeof window === 'undefined') return () => {};
  const locales = config.locales ?? DEFAULT_LOCALES;
  const thankYouSegment = config.thankYouSegment ?? 'thank-you';
  const locale = detectLocaleFromPath(window.location.pathname, locales);

  const nonEnPattern = locales.filter((l) => l !== 'en').map((l) => `${l}/`).join('|');
  const thankYouRe = new RegExp(`^/(?:${nonEnPattern})?${thankYouSegment}/?$`);
  if (thankYouRe.test(window.location.pathname)) {
    trackConversionEvent('thank_you_view', { locale });
  }

  const onClick = (event: MouseEvent) => {
    const target = event.target instanceof Element ? event.target.closest('a[href]') : null;
    if (!target) return;
    const href = target.getAttribute('href') || '';
    if (!href) return;

    // 1. WhatsApp 点击
    if (/^https?:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(href)) {
      trackConversionEvent('whatsapp_click', { locale, channel: 'whatsapp' });
      return;
    }

    // 2. 邮箱点击（不上报完整邮箱地址，仅记录触发事件与当前页面路径）
    if (href.toLowerCase().startsWith('mailto:')) {
      trackConversionEvent('email_click', { locale, page_path: window.location.pathname });
      return;
    }

    // 3. 语言切换
    const hreflang = target.getAttribute('hreflang');
    if (hreflang && locales.includes(hreflang)) {
      trackConversionEvent('language_switch', { from_locale: locale, target_locale: hreflang });
      return;
    }

    // 4. 技术文档 / 样本下载
    if (/\.(pdf|dwg|dxf|step|stp|zip|xlsx?)(\?.*)?$/i.test(href) || target.hasAttribute('download')) {
      const fileName = href.split('?')[0].split('/').pop() || 'document';
      trackConversionEvent('file_download', { locale, file_name: fileName });
    }
  };

  document.addEventListener('click', onClick, true);
  return () => document.removeEventListener('click', onClick, true);
}
