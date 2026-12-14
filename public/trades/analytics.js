// The standalone landing page does not render the React root or its cookie banner.
(() => {
  const key = 'wb-consent-v1';
  const id = 'G-TPCE2DBF86';
  const host = location.hostname;
  const live = host === 'wynback.co.uk' || host.endsWith('.wynback.co.uk');
  let choice = null;
  try { choice = localStorage.getItem(key); } catch { /* Ask again without storage. */ }
  if (navigator.globalPrivacyControl === true) choice = 'denied';
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag('consent', 'default', {
    analytics_storage: 'denied', ad_storage: 'denied',
    ad_user_data: 'denied', ad_personalization: 'denied',
  });
  function load() {
    if (!live || choice !== 'granted' || window.__wbAnalytics) return;
    window.__wbAnalytics = true;
    window.gtag('consent', 'update', { analytics_storage: 'granted' });
    window.gtag('set', 'developer_id.dZjgwMW', true);
    window.gtag('js', new Date());
    window.gtag('config', id);
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.appendChild(script);
  }
  function save(value) {
    choice = navigator.globalPrivacyControl === true ? 'denied' : value;
    try { localStorage.setItem(key, choice); } catch { /* This page keeps the choice. */ }
    panel.hidden = true;
    window.gtag('consent', 'update', { analytics_storage: choice });
    if (choice === 'granted') load();
    else if (window.__wbAnalytics) location.reload();
  }
  const style = document.createElement('style');
  style.textContent = `.wb-cookies{position:fixed;z-index:1000;bottom:20px;left:20px;max-width:440px;box-sizing:border-box;padding:24px;border-radius:16px;background:var(--p-surface);color:var(--p-ink);box-shadow:0 8px 40px #0003;font:15px/1.5 var(--font-text)}.wb-cookies[hidden]{display:none}.wb-cookies p{margin:0 0 12px}.wb-cookies a{color:inherit;text-decoration:underline}.wb-cookie-actions{display:flex;gap:12px}.wb-cookie-actions button{flex:1;min-height:44px;border:0;border-radius:10px;background:var(--p-action);color:var(--p-action-ink);font:600 15px var(--font-text);cursor:pointer}.wb-cookie-link{color:inherit;background:none;border:0;text-decoration:underline;cursor:pointer;font:inherit}@media(max-width:500px){.wb-cookies{left:12px;right:12px;bottom:12px;padding:20px}}`;
  document.head.appendChild(style);
  const panel = document.createElement('div');
  panel.className = 'wb-cookies';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-modal', 'false');
  panel.setAttribute('aria-labelledby', 'wb-cookie-title');
  panel.setAttribute('aria-describedby', 'wb-cookie-text');
  panel.innerHTML = '<p id="wb-cookie-title"><strong>We use cookies</strong></p><p id="wb-cookie-text">Cookies help us see how the site is used and improve it. Accept to allow them, or reject to keep only the essentials. <a href="/privacy#cookies">Privacy policy</a></p><div class="wb-cookie-actions"><button type="button">Reject all</button><button type="button">Accept all</button></div>';
  panel.hidden = choice === 'granted' || choice === 'denied';
  const buttons = panel.querySelectorAll('button');
  buttons[0].addEventListener('click', () => save('denied'));
  buttons[1].addEventListener('click', () => save('granted'));
  document.body.appendChild(panel);
  const settings = document.createElement('button');
  settings.type = 'button';
  settings.className = 'wb-cookie-link';
  settings.textContent = 'Cookie settings';
  settings.addEventListener('click', () => { panel.hidden = false; buttons[0].focus(); });
  (document.querySelector('.footer__legal') || document.body).appendChild(settings);
  load();
  const fired = new Set();
  window.addEventListener('scroll', () => {
    if (!live || choice !== 'granted') return;
    const available = document.documentElement.scrollHeight - innerHeight;
    if (available <= 0) return;
    const depth = Math.min(100, (scrollY / available) * 100);
    for (const threshold of [25, 50, 75, 100]) {
      if (depth >= threshold && !fired.has(threshold)) {
        fired.add(threshold);
        window.gtag('event', 'scroll_' + threshold, { send_to: id, percent_scrolled: threshold });
      }
    }
  }, { passive: true });
})();
