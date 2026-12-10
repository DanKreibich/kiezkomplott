/* Einwilligung & Google Analytics (GA4)
   Hier steht die ID des Google-Tags (GTM-XXXXXXX) oder die Measurement-ID (G-XXXXXXXXXX).
   Leer = kein Banner, kein Tracking. */
const GA_ID = "GTM-N2P286LL";

(function () {
  if (!GA_ID) return;
  const KEY = 'kk-consent'; // 'granted' | 'denied'

  window.dataLayer = window.dataLayer || [];
  function gtag(){ dataLayer.push(arguments); }
  gtag('consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });

  function loadGA() {
    if (document.getElementById('ga-script')) return;
    gtag('consent', 'update', { analytics_storage: 'granted' });
    const s = document.createElement('script');
    s.id = 'ga-script'; s.async = true;
    if (GA_ID.indexOf('GTM-') === 0) {
      // Google-Tag-Container (wird erst nach Einwilligung geladen)
      dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
      s.src = 'https://www.googletagmanager.com/gtm.js?id=' + GA_ID;
      document.head.appendChild(s);
    } else {
      s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
      document.head.appendChild(s);
      gtag('js', new Date());
      gtag('config', GA_ID, { anonymize_ip: true });
    }
  }

  const css = document.createElement('style');
  css.textContent = `#kk-banner{position:fixed;left:16px;right:16px;bottom:16px;max-width:620px;margin:0 auto;z-index:999;background:#FFF4E0;color:#17132B;border:3px solid #17132B;border-radius:22px;box-shadow:6px 6px 0 #17132B;padding:22px 24px;font:16px/1.5 'DM Sans',system-ui,sans-serif}
#kk-banner b{font:800 22px 'Bricolage Grotesque',system-ui,sans-serif;display:block;margin-bottom:6px}
#kk-banner a{color:#17132B}
#kk-banner .row{display:flex;gap:12px;flex-wrap:wrap;margin-top:16px}
#kk-banner button{font:700 16px 'Bricolage Grotesque',system-ui,sans-serif;border:3px solid #17132B;border-radius:99px;padding:11px 22px;cursor:pointer;color:#17132B;background:#fff;box-shadow:3px 3px 0 #17132B}
#kk-banner button.ok{background:#C8F23D}
#kk-banner button:active{transform:translate(2px,2px);box-shadow:1px 1px 0 #17132B}`;
  document.head.appendChild(css);

  function decide(v) {
    localStorage.setItem(KEY, v);
    const b = document.getElementById('kk-banner'); if (b) b.remove();
    if (v === 'granted') loadGA();
  }

  function showBanner() {
    if (document.getElementById('kk-banner')) return;
    const d = document.createElement('div');
    d.id = 'kk-banner'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Cookie-Einstellungen');
    d.innerHTML = `<b>Kurz zu Cookies 🍪</b>Wir möchten mit Google Analytics verstehen, wie unsere Seite genutzt wird, und sie verbessern. Das passiert nur mit deiner Einwilligung. Mehr dazu in der <a href="datenschutz.html">Datenschutzerklärung</a>.<div class="row"><button class="ok" id="kk-yes">Akzeptieren</button><button id="kk-no">Nur Notwendige</button></div>`;
    document.body.appendChild(d);
    document.getElementById('kk-yes').onclick = () => decide('granted');
    document.getElementById('kk-no').onclick = () => decide('denied');
  }

  window.kkConsentOpen = function () { localStorage.removeItem(KEY); showBanner(); };

  function init() {
    const v = localStorage.getItem(KEY);
    if (v === 'granted') loadGA(); else if (!v) showBanner();
    document.querySelectorAll('[data-cookie-settings]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); window.kkConsentOpen(); }));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
