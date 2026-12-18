(()=>{
const CFG={correo:"tucorreo@ejemplo.com",github:"https://github.com/TU_USUARIO/TU_REPOSITORIO"}; // EDITA ESTOS DOS DATOS
const $=(q,r=document)=>r.querySelector(q);
const sp='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'+[...document.querySelectorAll('symbol')].map(x=>x.outerHTML).join('')+'</defs></svg>';
const hd=$('#hd');if(hd)hd.outerHTML=`<header><div class="w"><a class="logo" href="index.html"><b>&#128214;</b>Mi Aula Académica</a>
<button class="mb" aria-expanded="false" id="mb">Menú</button>
<nav aria-label="Principal"><div class="dd"><a href="index.html#funciones">Aplicación</a><div><a href="index.html#demo">Demostración</a><a href="index.html#funciones">Funciones</a><a href="index.html#empezar">Cómo empezar</a></div></div>
<div class="dd"><a href="documentacion.html">Documentación</a><div><a href="documentacion.html#guias">Manual de uso</a><a href="documentacion.html#documentos">Documentos</a></div></div>
<div class="dd"><a href="recursos.html">Recursos</a><div><a href="recursos.html#noticias">Noticias</a><a href="recursos.html#descargas">Descargas</a><a href="recursos.html#videos">Videos</a></div></div>
<a href="soporte.html">Soporte</a></nav><a class="btn s" href="recursos.html#descargas">Descargar</a></div></header>`;
const ft=$('#ft');if(ft)ft.outerHTML=`<footer><div class="fc"><div><h4>Mi Aula Académica</h4><p>Tu cuaderno de estudio. Funciona sin internet y sin cuenta.</p></div>
<div><h4>Aplicación</h4><a href="index.html#funciones">Funciones</a><a href="index.html#demo">Demostración</a><a href="index.html#empezar">Cómo empezar</a></div>
<div><h4>Recursos</h4><a href="documentacion.html">Documentación</a><a href="recursos.html#noticias">Noticias</a><a href="recursos.html#descargas">Descargas</a></div>
<div><h4>Ayuda</h4><a href="soporte.html">Soporte</a><a href="${CFG.github}">GitHub</a></div></div>
<div class="w sub"><p>Mi Aula Académica es una herramienta independiente de estudio. No es un producto oficial de ninguna universidad ni está afiliada a ellas.</p><p>© 2026 Mi Aula Académica</p></div></footer>`;
const mb=$('#mb');if(mb)mb.onclick=()=>{const o=$('nav').classList.toggle('open');mb.setAttribute('aria-expanded',o)};
const e=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fd=d=>{try{return new Date(d+'T00:00').toLocaleDateString('es-VE',{day:'numeric',month:'long',year:'numeric'})}catch{return d}};
const vac=m=>`<div class="vc">${m}</div>`;
const load=async f=>{try{const r=await fetch('contenido/'+f);if(!r.ok)throw 0;return await r.json()}catch{return null}};
const R={
async guias(el){const d=await load('guias.json');el.innerHTML=d&&d.length?d.map(g=>`<details><summary>${e(g.titulo)}</summary><p>${e(g.resumen)}</p>${g.pasos?'<ol style="color:var(--mut);margin:12px 0 0 1.2em">'+g.pasos.map(p=>`<li>${e(p)}</li>`).join('')+'</ol>':''}</details>`).join(''):vac('Abre el sitio desde GitHub Pages para ver las guías.')},
async documentos(el){const d=await load('documentos.json');if(!d||!d.length){el.innerHTML=vac('Aún no hay documentos publicados.');return}
const cats=[...new Set(d.map(x=>x.categoria))];el.innerHTML=`<div class="bar2"><input id="q" type="search" placeholder="Buscar documentos" aria-label="Buscar"><select id="c"><option value="">Todas las categorías</option>${cats.map(c=>`<option>${e(c)}</option>`).join('')}</select></div><div class="ls" id="l"></div>`;
const p=()=>{const q=$('#q').value.toLowerCase(),c=$('#c').value;const r=d.filter(x=>(!c||x.categoria==c)&&(x.titulo+x.descripcion).toLowerCase().includes(q));$('#l').innerHTML=r.length?r.map(x=>`<div class="it"><div><h3>${e(x.titulo)}</h3><p>${e(x.descripcion)}</p><small>${e(x.categoria)} · ${e(x.tipo||'')} · ${fd(x.fecha)}</small></div><a class="btn s" href="archivos/${encodeURI(x.archivo)}">Abrir</a></div>`).join(''):vac('Sin resultados.')};$('#q').oninput=$('#c').onchange=p;p()},
async noticias(el){const d=await load('noticias.json');el.innerHTML=d&&d.length?'<div class="ls">'+d.sort((a,b)=>b.fecha.localeCompare(a.fecha)).map(n=>`<article class="it"><div><small>${fd(n.fecha)}</small><h3>${e(n.titulo)}</h3><p>${e(n.resumen)}</p></div>${n.enlace?`<a class="btn o s" href="${e(n.enlace)}">Leer más</a>`:''}</article>`).join('')+'</div>':vac('Aún no hay noticias.')},
async descargas(el){const d=await load('descargas.json');el.innerHTML=d&&d.length?'<div class="ls">'+d.map(v=>`<div class="it"><div><h3>Versión ${e(v.version)} <span class="chip">${e(v.estado)}</span></h3><p>${e(v.notas)}</p><small>${v.fecha?fd(v.fecha):''} ${v.tamano?'· '+e(v.tamano):''}</small></div><a class="btn s" href="${e(v.url)}">Descargar</a></div>`).join('')+'</div>':vac('Aún no hay descargas.')},
async videos(el){const d=await load('videos.json');el.innerHTML=d&&d.length?'<div class="vd">'+d.map(v=>`<div><iframe loading="lazy" src="https://www.youtube-nocookie.com/embed/${e(v.youtube)}" title="${e(v.titulo)}" allowfullscreen></iframe><h3 style="font-size:1.05rem;margin-top:10px">${e(v.titulo)}</h3><p style="color:var(--mut);font-size:.93rem">${e(v.descripcion)}</p></div>`).join('')+'</div>':vac('Aún no hay videos. Pronto publicaremos demostraciones de la app.')}};
document.querySelectorAll('[data-r]').forEach(el=>R[el.dataset.r]&&R[el.dataset.r](el));
const fm=$('#fm');if(fm)fm.onsubmit=ev=>{ev.preventDefault();const f=new FormData(fm);location.href=`mailto:${CFG.correo}?subject=${encodeURIComponent('['+f.get('t')+'] Mi Aula Académica')}&body=${encodeURIComponent(f.get('m')+'\n\n'+f.get('n'))}`};
})();