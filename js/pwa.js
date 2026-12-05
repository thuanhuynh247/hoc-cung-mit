'use strict';
/* Cài Học cùng Mít như ứng dụng (PWA): đăng ký service worker, bắt lời mời cài đặt, nhận biết iPhone/iPad. */
(function () {
  const ua = navigator.userAgent || '';
  const isIOS = /iPad|iPhone|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const isMacSafari = !isIOS && /Macintosh/.test(ua) && /Safari\//.test(ua) && !/Chrome|Chromium|Edg|Firefox/.test(ua);
  const standalone = () => (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
  let deferred = null;
  const fire = () => document.dispatchEvent(new CustomEvent('pwa-change'));
  const P = window.PWA = {
    isIOS, isMacSafari, standalone,
    canPrompt: () => !!deferred,
    async prompt() {
      if (!deferred) return false;
      deferred.prompt();
      const r = await deferred.userChoice.catch(() => null);
      deferred = null; fire();
      return !!(r && r.outcome === 'accepted');
    },
    hidden() { try { return localStorage.getItem('hcm.pwa-hide') === '1'; } catch (e) { return false; } },
    hide() { try { localStorage.setItem('hcm.pwa-hide', '1'); } catch (e) { /* bỏ qua */ } fire(); },
    offlineReady: false
  };
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferred = e; fire(); });
  window.addEventListener('appinstalled', () => { deferred = null; P.hide(); });
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js').then((reg) => {
        P.offlineReady = !!reg.active; fire();
        navigator.serviceWorker.ready.then(() => { P.offlineReady = true; fire(); });
      }).catch(() => { /* trình duyệt không hỗ trợ thì web vẫn chạy bình thường */ });
    });
  }
  // Khi đã cài, xin trình duyệt giữ dữ liệu học của bé lâu dài (tránh bị dọn khi máy đầy).
  if (standalone() && navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
})();
