/* Demostración a pantalla completa, como una app instalada. */
(() => {
  const marco = document.querySelector('iframe[src^="simulador/"]');
  if (!marco) return;
  const css = document.createElement('style');
  css.textContent = `
  .pc-caja{position:relative;display:block;width:100%}
  .pc-toca{position:absolute;inset:0;z-index:2;border:0;background:transparent;cursor:pointer;display:flex;align-items:flex-end;justify-content:center;padding:0 0 84px}
  .pc-toca span,.pc-abrir{font:700 .95rem Montserrat,system-ui,sans-serif;background:#171a2e;color:#fff;border-radius:99px;padding:14px 22px;box-shadow:0 10px 30px #0007}
  .pc-abrir{display:block;margin:14px auto 0;border:0;cursor:pointer}
  .pc-barra{display:none}
  @media (hover:hover) and (pointer:fine){.pc-toca{display:none}}
  html.pc-on,html.pc-on body{overflow:hidden!important;overscroll-behavior:none}
  html.pc-on .pc-padre{transform:none!important;filter:none!important;backdrop-filter:none!important;animation:none!important;transition:none!important;opacity:1!important;z-index:auto!important;contain:none!important;perspective:none!important;will-change:auto!important}
  .pc-caja.pc-full{position:fixed!important;inset:0;z-index:1000;display:flex;flex-direction:column;background:#171a30;height:100vh;height:100dvh;max-width:none;margin:0}
  .pc-full .pc-barra{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top) + 4px) 10px 4px 14px;color:#c9cdf5;font:600 .75rem Montserrat,system-ui,sans-serif}
  .pc-barra button{font:700 .8rem Montserrat,system-ui,sans-serif;color:#fff;background:#ffffff22;border:0;border-radius:99px;min-height:40px;padding:0 16px;cursor:pointer}
  .pc-full iframe{flex:1;min-height:0!important;width:100%!important;height:auto!important;max-width:520px;margin:0 auto!important;border-radius:0!important;box-shadow:none!important}
  .pc-full .pc-toca{display:none}`;
  document.head.append(css);

  // Se envuelve antes de que cargue, para no reiniciar la demostración después.
  const caja = document.createElement('div');
  caja.className = 'pc-caja';
  marco.before(caja);
  caja.innerHTML = '<div class="pc-barra"><span>Demostración · datos de ejemplo</span><button type="button">✕ Salir</button></div>';
  marco.loading = 'eager';
  caja.append(marco);
  const toca = document.createElement('button');
  toca.type = 'button'; toca.className = 'pc-toca';
  toca.innerHTML = '<span>⛶ Toca para usar la app</span>';
  caja.append(toca);
  const abrir = document.createElement('button');
  abrir.type = 'button'; abrir.className = 'pc-abrir'; abrir.textContent = '⛶ Pantalla completa';
  caja.after(abrir);

  let abierta = false, y = 0;
  function entrar() {
    if (abierta) return;
    abierta = true; y = scrollY;
    for (let p = caja.parentElement; p && p !== document.body; p = p.parentElement) p.classList.add('pc-padre');
    document.documentElement.classList.add('pc-on');
    caja.classList.add('pc-full');
    history.pushState({ pc: 1 }, '');
    document.documentElement.requestFullscreen?.().catch(() => {});
  }
  function cerrar() {
    if (!abierta) return;
    abierta = false;
    caja.classList.remove('pc-full');
    document.documentElement.classList.remove('pc-on');
    document.querySelectorAll('.pc-padre').forEach(e => e.classList.remove('pc-padre'));
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    scrollTo({ top: y, behavior: 'instant' });
  }
  const salir = () => { if (history.state?.pc) history.back(); else cerrar(); };
  toca.addEventListener('click', entrar);
  abrir.addEventListener('click', entrar);
  caja.querySelector('.pc-barra button').addEventListener('click', salir);
  addEventListener('popstate', cerrar);                 // botón «atrás» del teléfono
  addEventListener('keydown', e => { if (e.key === 'Escape') salir(); });
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && abierta) salir(); });
})();
