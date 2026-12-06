import { Hono } from 'hono';

const app = new Hono();

const config = () => ({
  clientIdConfigured: Boolean(process.env.GOOGLE_CLIENT_ID),
  clientSecretConfigured: Boolean(process.env.GOOGLE_CLIENT_SECRET),
  redirectUriConfigured: Boolean(process.env.GOOGLE_REDIRECT_URI),
  oauthReady: Boolean(
    process.env.GOOGLE_CLIENT_ID &&
    process.env.GOOGLE_CLIENT_SECRET &&
    process.env.GOOGLE_REDIRECT_URI
  )
});

app.get('/health', (c) => c.json({ ok: true, service: 'youtube-smart-manager' }));

app.get('/api/status', (c) => c.json({
  service: 'YouTube Smart Manager',
  stage: 'foundation',
  oauth: config(),
  integrations: { youtubeDataApi: 'not-connected' }
}));

app.get('/', (c) => {
  const status = config();
  const statusText = status.oauthReady
    ? 'تنظیمات OAuth وارد شده‌اند؛ مرحله بعد تکمیل جریان ورود و آزمایش دسترسی کانال است.'
    : 'اتصال گوگل هنوز کامل نیست. شناسه، کلید محرمانه و آدرس بازگشت OAuth باید در تنظیمات امن سرویس ثبت شوند.';
  return c.html(`<!doctype html>
<html lang="fa" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#111827"><title>مدیریت هوشمند یوتیوب</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#0b1220;color:#f5f7fb;font-family:Tahoma,Arial,sans-serif;padding:26px 16px}.wrap{max-width:760px;margin:auto}.panel{background:#152238;border:1px solid #2a3c56;border-radius:18px;padding:22px;margin-top:18px}h1{font-size:27px}.muted{color:#aab8ca;line-height:1.9}.tag{display:inline-block;border:1px solid #4b607b;border-radius:999px;padding:7px 12px;color:#f0c77b;font-size:12px}.row{display:flex;justify-content:space-between;gap:12px;border-bottom:1px solid #2a3c56;padding:12px 0}.row:last-child{border:0}.value{color:#f0c77b}
</style></head><body><main class="wrap"><span class="tag">نسخه پایه · OAuth در انتظار تکمیل</span><h1>مدیریت هوشمند یوتیوب</h1><p class="muted">این صفحه وضعیت اتصال را شفاف نشان می‌دهد. هنوز هیچ کانالی خوانده یا تغییری در حساب یوتیوب انجام نمی‌شود.</p><section class="panel"><h2>وضعیت اتصال گوگل</h2><div class="row"><span>Google Client ID</span><b class="value">${status.clientIdConfigured ? 'ثبت شده' : 'ثبت نشده'}</b></div><div class="row"><span>Google Client Secret</span><b class="value">${status.clientSecretConfigured ? 'ثبت شده' : 'ثبت نشده'}</b></div><div class="row"><span>OAuth Redirect URI</span><b class="value">${status.redirectUriConfigured ? 'ثبت شده' : 'ثبت نشده'}</b></div><p class="muted">${statusText}</p></section></main></body></html>`);
});

export default {
  port: Number(process.env.PORT || 8080),
  fetch: app.fetch
};