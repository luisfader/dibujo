/* Luis Fader Arte — instalar el sitio como aplicación (PWA) y usarlo sin internet. */
(function () {
  const btn = document.querySelector('.install-btn');
  const help = document.querySelector('.install-help');
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  let deferred = null;

  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }
  if (standalone) return;   // ya está instalada

  btn.hidden = false;       // en todos los navegadores se ofrece la instalación o las instrucciones
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; });
  window.addEventListener('appinstalled', () => { btn.hidden = true; deferred = null; });

  btn.addEventListener('click', async () => {
    if (deferred) {
      deferred.prompt();
      const { outcome } = await deferred.userChoice;
      if (outcome === 'accepted') btn.hidden = true;
      deferred = null;
      return;
    }
    help.querySelector('.ios-help').hidden = !isIOS;
    help.querySelector('.other-help').hidden = isIOS;
    help.hidden = false;
  });
  help.addEventListener('click', e => { if (e.target === help || e.target.closest('.install-close')) help.hidden = true; });
})();
