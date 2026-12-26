/* Puente de rediseño: permite que una persona o una IA con navegador cambie el simulador
   sin tocar el código. Los cambios quedan en este navegador y se exportan como texto. */
(() => {
  const CLAVE = 'miaula_rediseno';
  let cambios = [];
  try { cambios = JSON.parse(localStorage.getItem(CLAVE) || '[]'); } catch (e) {}
  const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(cambios)); } catch (e) {} };
  const estilo = document.head.appendChild(document.createElement('style'));
  const originales = new Map();

  function textos() {
    const w = document.createTreeWalker(document.querySelector('.ph'), NodeFilter.SHOW_TEXT);
    const r = [];
    while (w.nextNode()) if (w.currentNode.nodeValue.trim()) r.push(w.currentNode);
    return r;
  }
  function pintar() {
    estilo.textContent = cambios.filter(c => c.tipo === 'css').map(c => c.selector + '{' + c.reglas + '}').join('\n');
    for (const n of textos()) {
      let v = originales.has(n) ? originales.get(n) : n.nodeValue;
      const base = v;
      for (const c of cambios) if (c.tipo === 'texto') v = v.split(c.antes).join(c.despues);
      if (v !== n.nodeValue) { originales.set(n, base); n.nodeValue = v; }
    }
  }
  const mirar = () => obs.observe(document.querySelector('.ph'), { subtree: true, childList: true });
  const obs = new MutationObserver(() => { obs.disconnect(); pintar(); mirar(); });
  function aplicar(lista) {
    for (const c of [].concat(lista)) {
      const ok = c && ((c.tipo === 'css' && c.selector && c.reglas) ||
        (c.tipo === 'texto' && c.antes && typeof c.despues === 'string') || (c.tipo === 'nota' && c.texto));
      if (!ok) throw new Error('Cambio no válido: ' + JSON.stringify(c));
      cambios.push(c);
    }
    guardar(); pintar(); return cambios.length;
  }

  window.MiAula = {
    pantallas: () => Object.keys(P),
    ir(pantalla, pestana = 0) {
      if (!P[pantalla]) throw new Error('No existe la pantalla ' + pantalla);
      const antes = [tab, sub];
      try { tab = pantalla; sub = pestana; draw(); } catch (e) { [tab, sub] = antes; draw(); throw new Error(pantalla + ' se abre tocando un elemento dentro de la app'); }
      window.lucide?.createIcons(); return this.ver();
    },
    ver: () => ({ pantalla: tab, pestana: sub, textos: textos().map(n => n.nodeValue.trim()) }),
    aplicar,
    color: (variable, valor) => aplicar({ tipo: 'css', selector: ':root,:root[data-d]', reglas: variable + ':' + valor }),
    estilo: (selector, reglas) => aplicar({ tipo: 'css', selector, reglas }),
    texto: (antes, despues) => aplicar({ tipo: 'texto', antes, despues }),
    nota: texto => aplicar({ tipo: 'nota', texto }),
    cambios: () => JSON.parse(JSON.stringify(cambios)),
    deshacer() { cambios.pop(); guardar(); location.reload(); },
    limpiar() { cambios = []; guardar(); location.reload(); },
    exportar: () => JSON.stringify(cambios, null, 2)
  };
  pintar(); mirar();

  if (new URLSearchParams(location.search).has('editar')) {
    const d = document.body.appendChild(document.createElement('details'));
    d.open = true;
    d.style.cssText = 'position:fixed;right:8px;bottom:8px;z-index:20;width:min(320px,94vw);background:var(--c);border:2px solid var(--p);border-radius:14px;padding:8px';
    d.innerHTML = '<summary>Modo rediseño</summary><p>Pega los cambios que te dé la IA y toca Aplicar.</p>' +
      '<textarea aria-label="Cambios" rows="7" style="width:100%;font:12px monospace"></textarea>' +
      '<button data-x="a">Aplicar</button> <button data-x="e">Exportar</button> <button data-x="d">Deshacer</button> <p role="status"></p>';
    const t = d.querySelector('textarea'), s = d.querySelector('[role=status]');
    d.addEventListener('click', e => {
      const x = e.target.dataset.x; if (!x) return;
      e.stopPropagation();
      try {
        if (x === 'a') s.textContent = 'Total de cambios: ' + aplicar(JSON.parse(t.value));
        if (x === 'e') { t.value = window.MiAula.exportar(); t.select(); s.textContent = 'Copia este texto.'; }
        if (x === 'd') window.MiAula.deshacer();
      } catch (err) { s.textContent = err.message; }
    });
  }
})();

/* Botón sin destino en la demostración: avisar en vez de quedarse mudo. */
document.addEventListener('click', e => {
  if (e.target.closest('button')?.textContent.trim().startsWith('Ver entregas')) window.avisa?.('No incluido en esta demostración.');
});
