/**
 * B2B 标准化工况/参数化 RFQ 询盘提交与 /thank-you 转化闭环 Helper
 *
 * 沉淀自扬州华力机泵（rfq.i18n.js）+ 统一后台 CAPTCHA 规范：
 * - 独立表单实例使用独立 captchaScope（crypto.randomUUID）
 * - 自动将所有非空工况/选型字段拼装为结构化 message，天然兼容统一后台 inquiries 表
 * - 仅在服务端真实写入成功（res.ok）后触发 generate_lead 并跳转 /thank-you
 */

import { trackConversionEvent } from './analytics-events';

export interface CaptchaChallenge {
  svgDataUrl: string;
  token: string;
}

export interface RfqSubmitOptions {
  /** 表单标识，如 'rfq' | 'contact' | 'product-drawer' */
  formId: string;
  /** 当前语言码，如 'en' | 'ru' | 'ar' | 'fr' */
  locale: string;
  /** 独立表单 captchaScope */
  captchaScope: string;
  /** 当前验证码 token */
  captchaToken: string;
  /** 用户输入的 4 位验证码 */
  captchaAnswer: string;
  /** 基础联系字段 */
  contact: {
    name: string;
    email: string;
    company?: string;
    phone?: string;
    country?: string;
    subject?: string;
  };
  /** 行业工况/选型参数（键值对，例如 { product: 'ZJ-100', flow: '120 m3/h', head: '45 m' }） */
  dutyFields: Record<string, string | undefined>;
  /** 补充留言 */
  notes?: string;
  /** 成功后是否跳转 /thank-you 页（默认 true，确保触发 thank_you_view） */
  redirectToThankYou?: boolean;
  /** 感谢页路径前缀，默认非 en 语言加 /${locale} */
  thankYouPath?: string;
}

export async function fetchCaptchaChallenge(captchaScope: string): Promise<CaptchaChallenge> {
  const res = await fetch(`/api/captcha?scope=${encodeURIComponent(captchaScope)}`, {
    cache: 'no-store',
  });
  if (!res.ok) {
    throw new Error('Failed to load verification code');
  }
  const data = (await res.json()) as { svg: string; token: string };
  return {
    svgDataUrl: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(data.svg)}`,
    token: data.token,
  };
}

export function formatDutyMessage(
  dutyFields: Record<string, string | undefined>,
  notes?: string,
  fallbackSubject = 'Request for quotation'
): string {
  const lines = Object.entries(dutyFields)
    .map(([k, v]) => [k.trim(), (v ?? '').trim()] as const)
    .filter(([, v]) => v.length > 0)
    .map(([k, v]) => `${k}: ${v}`);

  if (notes && notes.trim()) {
    lines.push(`notes: ${notes.trim()}`);
  }
  return lines.join('\n') || fallbackSubject;
}

export async function submitStandardRfq(options: RfqSubmitOptions): Promise<{ ok: true }> {
  const message = formatDutyMessage(
    options.dutyFields,
    options.notes,
    options.contact.subject || 'Request for quotation'
  );

  const payload = {
    name: options.contact.name.trim(),
    email: options.contact.email.trim(),
    company: options.contact.company?.trim() || '',
    phone: options.contact.phone?.trim() || '',
    country: options.contact.country?.trim() || '',
    subject: options.contact.subject?.trim() || options.dutyFields.product?.trim() || 'Website RFQ',
    message,
    source_page: typeof window !== 'undefined' ? window.location.pathname : '',
    captchaScope: options.captchaScope,
    captchaToken: options.captchaToken,
    captchaAnswer: options.captchaAnswer.trim(),
  };

  const res = await fetch('/api/inquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}));
    throw new Error((errBody as { error?: string }).error || 'Unable to send inquiry');
  }

  // 仅在真实入库成功后上报转化事件（绝不携带 PII）
  trackConversionEvent('generate_lead', {
    form: options.formId,
    locale: options.locale,
  });

  if (options.redirectToThankYou !== false && typeof window !== 'undefined') {
    const prefix = options.locale === 'en' ? '' : `/${options.locale}`;
    const target = options.thankYouPath || `${prefix}/thank-you/`;
    window.setTimeout(() => {
      window.location.assign(target);
    }, 200);
  }

  return { ok: true };
}
