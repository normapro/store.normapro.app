// Construye el paquete de carga del blog (entradas.json, fotos, resumen.md) a partir de los cuadernos.
// Solo lee ficheros locales y escribe en carga-blog\.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const SP = 'C:/Users/juanm/AppData/Local/Temp/claude/s/300464728254/scratchpad';
const OUT = SP + '/carga-blog';
const FOTOS_BC = 'E:/SECRET ARCHIVADOS/NormaPro/NormaPro Web/_wt/store-traspaso/blog-redes/fotos';
const SEO_MD = 'E:/SECRET ARCHIVADOS/NormaPro/NormaPro Web/docs/SEO-BLOG-2026-12-05.md';
const YT_NOTAS = {
  '-c2xEUtK8Hk': 'Fotograma de un Short vertical con bandas laterales difuminadas: un ponente con la acreditación del CIAS habla ante una pantalla.',
  'uGpn3etBa9U': 'Fotograma de un Short vertical con bandas laterales difuminadas: foto de grupo ante el photocall de patrocinadores.',
  '6iUPrzCjmoY': 'Fotograma de un Short vertical con bandas laterales difuminadas: un cortador de jamón al aire libre. Hay personas, pero nada de la escuela FormaT ni texto que la identifique; conviene elegir otra imagen.',
  'ZFHa_9Xaw_0': 'Una mujer habla en el estudio de Onda Cero; lleva incrustado el subtítulo «por toda España».',
  'pBiuq5zhn6E': 'Portada diseñada del vídeo: un directivo en Onda Cero con el texto «Vimos que el compliance lo tocaba todo».',
};
const win = p => p.replace(/\//g, '\\');

// ---------- extracción ----------
function extraer(fichero) {
  const h = fs.readFileSync(fichero, 'utf8');
  const scripts = [...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
  for (const js of scripts) {
    const cut = js.search(/\nconst esc2?\s*=/);
    if (cut < 0) continue;
    const data = js.slice(0, cut).replace(/^\s*\{/, '');
    const names = [...data.matchAll(/^(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=/gm)].map(m => m[1]);
    const ctx = {}; vm.createContext(ctx);
    vm.runInContext(data + '\n;globalThis.__o={' + names.map(n => n + ':typeof ' + n + '!=="undefined"?' + n + ':undefined').join(',') + '}', ctx);
    for (const n of names) { const v = ctx.__o[n]; if (Array.isArray(v) && v.length && v[0] && v[0].id && v[0].b) return JSON.parse(JSON.stringify(v)); }
  }
  throw new Error('Sin entradas en ' + fichero);
}
function borrador(fichero) {
  const h = fs.readFileSync(fichero, 'utf8');
  const m = h.match(/const DATA = (\{[\s\S]*?\});\s*\nconst E = DATA/);
  return m ? JSON.parse(m[1]).entries : [];
}

const LOTES = [
  { lote: 'Muestra', f: SP + '/blog-disenos-redactor-seo.html', fotos: FOTOS_BC },
  { lote: 'B2-B14', f: SP + '/blog-lote-B2-B14-final.html', fotos: FOTOS_BC },
  { lote: 'B15-C6', f: SP + '/blog-lote-B15-C6-final.html', fotos: FOTOS_BC },
  { lote: 'D', f: SP + '/blog-lote-D-seo.html', fotos: SP },
];
const fuentes = {};
for (const e of borrador(SP + '/blog-disenos-redactor-seo.html')) fuentes[e.id] = e.fuente || '';

// ---------- utilidades ----------
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const pad = n => String(n).padStart(2, '0');
const plano = s => String(s).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// HTML en línea permitido: strong, em y a con href (se quitan class, target y rel).
const enLinea = s => String(s)
  .replace(/<a\s[^>]*?href="([^"]*)"[^>]*>/g, '<a href="$1">')
  .replace(/<(\/?)(b)>/g, '<$1strong>');
const CATS = { 'Digitalizacion': 'Digitalización', 'Mediambiente': 'Medioambiente', 'Medio ambiente': 'Medioambiente', 'Tecnologica': 'Tecnología', 'Formacion': 'Formación' };
const categoria = c => String(c).split('+').map(x => x.trim()).filter(Boolean).map(x => CATS[x] || x).join(', ');

function fecha(txt, av) {
  const t = String(txt || '').trim();
  if (!t) { av.push('Sin fecha en el cuaderno: fecha queda null.'); return null; }
  const resto = t.replace(/^[^(\[]*/, '').trim();
  const base = t.replace(/[(\[].*$/, '').trim().toLowerCase();
  let m = base.match(/^(\d{1,2})\s+(?:de\s+)?([a-záéíóú]+)\s+(?:de\s+)?(\d{4})$/);
  if (m && MESES.includes(m[2])) {
    if (resto) av.push('Fecha con nota en el cuaderno: «' + t + '». Se carga ' + m[3] + '-' + pad(MESES.indexOf(m[2]) + 1) + '-' + pad(m[1]) + '.');
    return m[3] + '-' + pad(MESES.indexOf(m[2]) + 1) + '-' + pad(m[1]);
  }
  m = base.match(/^([a-záéíóú]+)\s+(?:de\s+)?(\d{4})$/);
  if (m && MESES.includes(m[1])) {
    av.push('Fecha aproximada: el cuaderno solo dice «' + t + '». Se carga el día 1 (' + m[2] + '-' + pad(MESES.indexOf(m[1]) + 1) + '-01).');
    return m[2] + '-' + pad(MESES.indexOf(m[1]) + 1) + '-01';
  }
  av.push('Fecha sin mes ni día: el cuaderno dice «' + t + '». fecha queda null.');
  return null;
}

const ytId = v => {
  const m = String(v).match(/(?:shorts\/|watch\?v=|youtu\.be\/|embed\/)([A-Za-z0-9_-]{6,})/);
  return m ? m[1] : (/^[A-Za-z0-9_-]{6,}$/.test(v) ? v : null);
};
const ytUrl = id => 'https://www.youtube.com/watch?v=' + id;

function tipoDe(e, lote) {
  if (e.modelo) return { A: 'noticia', B: 'video', C: 'articulo' }[e.modelo];
  if (lote === 'D') return 'noticia'; // en el lote D, «A» es «Noticia con análisis»
  return { N: 'noticia', V: 'video', A: 'articulo' }[e.tipo];
}

// ---------- tabla SEO del doc ----------
const seoDoc = {};
for (const l of fs.readFileSync(SEO_MD, 'utf8').split('\n')) {
  const c = l.split('|').map(x => x.trim());
  if (c.length > 7 && /^[BCD]\d+/.test(c[1])) {
    seoDoc[c[1]] = { kw: c[2], seo: c[3].replace(/\s*\(\d+ \+ 11 = \d+\)\s*$/, ''), slug: c[4].replace(/`/g, ''), link: c[5].replace(/`/g, ''), blog: c[6] };
  }
}

// ---------- conversión ----------
const entradas = [];
const globales = { faltaBloques: 0, verif: 0, ctaOmitidos: 0, h2Omitidos: 0 };
const BLOQUES = new Set(['p', 'h2', 'q', 'ul', 'ol', 'bridge', 'cta', 'resumen', 'verif', 'faq', 'falta']);

for (const L of LOTES) {
  for (const e of extraer(L.f)) {
    const av = [];
    const tipo = tipoDe(e, L.lote);
    if (!tipo) throw new Error('Tipo desconocido en ' + e.id);
    const articulo = tipo === 'articulo';
    const content = [], html = [], puntos = [];
    let cita = null;
    for (const b of e.b) {
      const k = Object.keys(b).filter(x => x !== 'seo' && x !== 'fill');
      if (k.length !== 1 || !BLOQUES.has(k[0])) throw new Error(e.id + ': bloque desconocido ' + JSON.stringify(b).slice(0, 80));
      const t = k[0], v = b[t];
      if (t === 'p' || t === 'bridge') { content.push(plano(v)); html.push('<p>' + enLinea(v) + '</p>'); }
      else if (t === 'h2') { html.push('<h2>' + esc(v) + '</h2>'); if (!articulo) globales.h2Omitidos++; }
      // (los subtítulos van en cuerpo_html en todos los tipos; en content no)
      else if (t === 'ul' || t === 'ol') { v.forEach(i => content.push(plano(i))); html.push('<' + t + '>' + v.map(i => '<li>' + enLinea(i) + '</li>').join('') + '</' + t + '>'); }
      else if (t === 'q') {
        if (cita === null) cita = plano(v);
        else { content.push(plano(v)); html.push('<blockquote>' + esc(v) + '</blockquote>'); av.push('Tiene más de una frase destacada: la primera va en cita; «' + plano(v) + '» queda en el texto (blockquote en cuerpo_html, párrafo en content).'); }
      }
      else if (t === 'resumen') {
        if (articulo) puntos.push(...v.map(plano));
        else { v.forEach(i => content.push(plano(i))); av.push('Lleva un resumen, pero no es artículo: sus puntos van como párrafos.'); }
      }
      else if (t === 'faq') {
        html.push('<h2>Preguntas frecuentes</h2>' + v.map(f => '<h3>' + esc(f[0]) + '</h3><p>' + enLinea(f[1]) + '</p>').join(''));
        v.forEach(f => { content.push(plano(f[0])); content.push(plano(f[1])); });
      }
      else if (t === 'cta') { globales.ctaOmitidos++; }
      else if (t === 'verif') { globales.verif++; av.push('Lleva una lista «qué debe comprobar el experto» (' + v.length + ' puntos) que no se publica y no se carga.'); }
      else if (t === 'falta') { globales.faltaBloques++; av.push('[FALTA] en el texto: ' + v + (b.fill ? '. Frase lista para rellenar: «' + b.fill + '». No se ha cargado.' : '. No se ha cargado.')); }
    }
    if (puntos.length > 6) av.push('El resumen tiene ' + puntos.length + ' puntos y el máximo es 6.');

    // fotos
    const slug = e.slug;
    const fotoLocal = { portada: null, galeria: [] };
    let imagen = null;
    const fotoTxt = String(e.foto || '').trim();
    const nombreFoto = (fotoTxt.match(/[\w.\/-]+\.jpg/) || [])[0];
    if (/^https?:\/\//.test(fotoTxt)) {
      const idYt = (fotoTxt.match(/\/vi\/([A-Za-z0-9_-]+)\//) || [])[1];
      const abs = OUT + '/_yt/' + idYt + '.jpg';
      if (idYt && fs.existsSync(abs)) {
        fotoLocal.portada = win(abs);
        imagen = '/blog/' + slug + '/portada.jpg';
        av.push('Portada: miniatura de YouTube del vídeo ' + idYt + ' (maxresdefault, 1280 x 720), descargada en carga-blog\\_yt\\. ' + (YT_NOTAS[idYt] || ''));
      } else av.push('Sin foto local: la portada del cuaderno es la miniatura de YouTube (' + fotoTxt + ') y no está descargada; imagen queda null.');
    }
    else if (!nombreFoto) av.push('Sin foto: el cuaderno dice «' + fotoTxt + '». imagen queda null.');
    else {
      const abs = path.posix.join(L.fotos, nombreFoto);
      if (!fs.existsSync(abs)) throw new Error(e.id + ': no existe ' + abs);
      fotoLocal.portada = win(abs);
      imagen = '/blog/' + slug + '/portada.jpg';
      if (/\(/.test(fotoTxt)) av.push('Nota de la foto en el cuaderno: «' + fotoTxt + '».');
    }
    const galeria = [];
    const altDe = nombre => {
      const f = (e.fotos || []).find(x => x[0] === path.posix.basename(nombre));
      if (!f) return null;
      return f[2].replace(/^Galería(, primera)?\.\s*/, '').replace(/;\s*(vertical|horizontal)[^.]*\.?$/, '').replace(/\.$/, '').trim() || null;
    };
    let galSrc = [];
    if (e.gal) galSrc = e.gal.map(g => g[0]);
    if (e.extra) {
      galSrc.push(...(String(e.extra).match(/[\w.-]+\.jpg/g) || []));
      if (/\[FALTA/.test(e.extra)) av.push('La foto extra está pendiente de confirmar: «' + e.extra + '». Se ha puesto en la galería.');
    }
    galSrc.forEach((g, i) => {
      const abs = path.posix.join(L.fotos, g);
      if (!fs.existsSync(abs)) throw new Error(e.id + ': no existe ' + abs);
      fotoLocal.galeria.push(win(abs));
      const alt = altDe(g);
      galeria.push({ src: '/blog/' + slug + '/galeria-' + (i + 1) + '.jpg', alt });
    });
    if (galeria.some(g => !g.alt)) av.push('Galería sin texto alternativo en el cuaderno (alt queda null): falta describir ' + galeria.filter(g => !g.alt).length + ' foto(s).');
    if (e.fotos) {
      const enGal = new Set(galSrc.map(g => path.posix.basename(g)));
      const sueltas = e.fotos.filter(f => /^Galería/.test(f[2]) && !enGal.has(f[0])).map(f => f[0]);
      if (sueltas.length) av.push('La lista de fotos del cuaderno marca como galería ' + sueltas.join(', ') + ', pero la galería elegida no las lleva. Se respeta la galería del cuaderno.');
    }

    // vídeo
    let video_url = null;
    const vids = [];
    if (typeof e.video === 'string') vids.push([ytId(e.video), '']);
    else if (e.video && e.video.id) vids.push([e.video.id, e.video.t || '']);
    if (e.videos) e.videos.forEach(v => vids.push([v[0], v[2] + (v[3] ? ' (' + v[3] + ')' : '')]));
    if (vids.length) {
      if (!vids[0][0]) throw new Error(e.id + ': vídeo sin id');
      video_url = ytUrl(vids[0][0]);
      if (vids.length > 1) av.push('Tiene ' + vids.length + ' vídeos y la base de datos guarda uno: va el primero (' + vids[0][0] + '). Quedan fuera: ' + vids.slice(1).map(v => v[0] + ' «' + v[1] + '»').join('; ') + '.');
    }
    if (tipo === 'video' && !video_url) av.push('Es tipo video y no tiene vídeo.');

    // publicación original
    let url_original = null;
    const citaLinkedIn = e.b.some(b => /publicación|artículo de Antonio Tirado|su artículo en LinkedIn/.test(String(b.p || '')) && /LinkedIn/.test(String(b.p || '')));
    if (citaLinkedIn) {
      const urls = (fuentes[e.id] || '').match(/https:\/\/www\.linkedin\.com\/(?:feed\/update|pulse)\/[^\s)]+/g) || [];
      if (urls.length) {
        url_original = urls[0].replace(/\/$/, '/');
        av.push('url_original (' + url_original + ') sale de la ficha de fuentes del borrador de la muestra; el cuaderno final no trae el enlace.');
      } else av.push('El texto cita la publicación de LinkedIn pero no hay enlace exacto en los cuadernos: url_original queda null.');
    }
    if (e.fuente && !/linkedin/.test(e.fuente)) av.push('Fuente citada (no es LinkedIn, url_original queda null): ' + e.fuente + '.');

    if (e.aviso) av.push('Aviso del cuaderno: ' + e.aviso);
    if (e.link && e.link[2]) av.push('Enlace interno pendiente de confirmar: ' + e.link[2]);
    if (tipo === 'noticia' && e.tipo === 'A' && L.lote === 'D') av.push('El cuaderno la llama «Noticia con análisis»; se carga como tipo noticia.');

    const entradilla = plano(e.lead);
    const pie = e.pie ? plano(e.pie) : null;
    const reg = {
      id: e.id, lote: L.lote,
      title: plano(e.h1), slug,
      fecha: fecha(e.fecha, av),
      categoria: categoria(e.cat),
      tipo,
      imagen,
      pie_foto: imagen ? pie : null,
      entradilla,
      content: articulo ? null : content,
      cuerpo_html: html.join('\n'),
      video_url,
      galeria: galeria.length ? galeria : null,
      evento: null,
      puntos_clave: articulo && puntos.length ? puntos : null,
      cita, cita_autor: null,
      url_original,
      foto_local: fotoLocal,
      seo: { titulo_seo: e.seo || null, meta_descripcion: e.meta || null, palabra_clave: e.kw || null },
      enlaces: {
        interno: e.link ? { ruta: e.link[0], texto: e.link[1], nota: e.link[2] || null } : null,
        entre_entradas: e.seox && e.seox.blog ? { id: e.seox.blog[0], slug: e.seox.blog[3], anchor: e.seox.blog[1], donde: e.seox.blog[2] } : null,
      },
      avisos: av,
    };
    if (!imagen && pie) av.push('Tiene pie de foto pero no foto: pie_foto queda null («' + pie + '»).');
    if (!reg.enlaces.entre_entradas && e.seox && e.seox.blogNota) av.push('Sin enlace a otra entrada: ' + e.seox.blogNota);
    if (cita === null && !articulo) { /* sin frase destacada: normal */ }

    // límites (avisos; la comprobación final la hace carga-blog-verif.js)
    if (entradilla.length > 400) av.push('entradilla pasa de 400 caracteres (' + entradilla.length + ').');
    if (reg.pie_foto && reg.pie_foto.length > 300) av.push('pie_foto pasa de 300 caracteres (' + reg.pie_foto.length + ').');
    if (cita && cita.length > 400) av.push('cita pasa de 400 caracteres (' + cita.length + ').');
    if (reg.seo.meta_descripcion && reg.seo.meta_descripcion.length > 155) av.push('La meta descripción pasa de 155 caracteres (' + reg.seo.meta_descripcion.length + ').');
    if (reg.seo.titulo_seo && (reg.seo.titulo_seo + ' | NormaPro').length > 60) av.push('El título SEO con « | NormaPro» pasa de 60 caracteres.');

    // [FALTA] que queden en lo que se carga
    const cargado = JSON.stringify([reg.title, reg.entradilla, reg.pie_foto, reg.content, reg.cuerpo_html, reg.cita, reg.puntos_clave, reg.galeria]);
    const faltas = cargado.match(/\[FALTA[^\]]*\]/g) || [];
    faltas.forEach(f => av.push('Queda un ' + f + ' en el texto que se carga.'));

    // discrepancias con la tabla SEO del 05/12 (manda el cuaderno)
    const d = seoDoc[e.id];
    if (d) {
      const dif = [];
      if (d.kw !== e.kw) dif.push('palabra clave «' + d.kw + '»');
      if (d.seo !== e.seo) dif.push('título SEO «' + d.seo + '»');
      if (d.slug !== e.slug) dif.push('slug «' + d.slug + '»');
      if (e.link && d.link !== e.link[0]) dif.push('enlace interno «' + d.link + '»');
      const be = e.seox && e.seox.blog ? e.seox.blog[0] : '-';
      if (d.blog !== be) dif.push('entre entradas «' + d.blog + '»');
      if (dif.length) av.push('La tabla SEO del 05/12 dice otra cosa (manda el cuaderno): ' + dif.join(', ') + '.');
    }
    entradas.push(reg);
  }
}

// enlaces entre entradas que apuntan a slugs que no están en el paquete
const slugs = new Set(entradas.map(e => e.slug));
for (const e of entradas) {
  const ee = e.enlaces.entre_entradas;
  if (ee && !slugs.has(ee.slug)) e.avisos.push('El enlace a otra entrada apunta a /actualidad/' + ee.slug + ' (' + ee.id + '), que no está en este paquete.');
}

entradas.sort((a, b) => (a.fecha || '9999') < (b.fecha || '9999') ? -1 : (a.fecha || '9999') > (b.fecha || '9999') ? 1 : a.id.localeCompare(b.id, 'es', { numeric: true }));

// ---------- escritura ----------
for (const x of ['entradas.json', 'resumen.md', 'fotos']) fs.rmSync(OUT + '/' + x, { recursive: true, force: true });
fs.mkdirSync(OUT + '/fotos', { recursive: true });
for (const e of entradas) {
  const dir = OUT + '/fotos/' + e.slug;
  const lista = [];
  if (e.foto_local.portada) lista.push([e.foto_local.portada, 'portada.jpg']);
  e.foto_local.galeria.forEach((p, i) => lista.push([p, 'galeria-' + (i + 1) + '.jpg']));
  if (!lista.length) continue;
  fs.mkdirSync(dir, { recursive: true });
  for (const [src, nom] of lista) fs.copyFileSync(src, dir + '/' + nom);
}
fs.writeFileSync(OUT + '/entradas.json', JSON.stringify(entradas, null, 2) + '\n', 'utf8');

// ---------- resumen.md ----------
const porLote = {};
entradas.forEach(e => { porLote[e.lote] = (porLote[e.lote] || 0) + 1; });
const nFotos = e => (e.foto_local.portada ? 1 : 0) + e.foto_local.galeria.length;
const cel = s => String(s).replace(/\|/g, '/').replace(/\n/g, ' ');
let md = '# Paquete de carga del blog de NormaPro\n\n';
md += 'Preparado el 6 de diciembre de 2026 a partir de los cuadernos finales. No se ha publicado ni cargado nada.\n\n';
md += '## Cuántas entradas hay\n\n';
md += '**' + entradas.length + ' entradas** en `entradas.json`, ordenadas por fecha (las que no tienen fecha van al final).\n\n';
md += '| Lote | Entradas |\n|---|---|\n' + Object.entries(porLote).map(([k, v]) => '| ' + k + ' | ' + v + ' |').join('\n') + '\n\n';
const tipos = {}; entradas.forEach(e => { tipos[e.tipo] = (tipos[e.tipo] || 0) + 1; });
md += 'Por tipo: ' + Object.entries(tipos).map(([k, v]) => v + ' ' + k).join(', ') + '.\n\n';
md += '## Tabla\n\n| Id | Fecha | Tipo | Título | Fotos | Avisos |\n|---|---|---|---|---|---|\n';
for (const e of entradas) md += '| ' + e.id + ' | ' + (e.fecha || 'sin fecha') + ' | ' + e.tipo + ' | ' + cel(e.title) + ' | ' + nFotos(e) + ' | ' + e.avisos.length + ' |\n';
md += '\n## Cómo se ha montado cada campo\n\n';
md += [
  '- **title**: el titular (h1) del cuaderno. **slug**, **categoria**: los del cuaderno. Las categorías se escriben como las filtra la web: «Medioambiente» (con o), «Digitalización», «Tecnología», «Formación»; si hay dos, van separadas por coma.',
  '- **tipo**: modelo A = noticia, B = video, C = artículo. En el lote D, «Noticia con análisis» se carga como noticia.',
  '- **cuerpo_html** (todas las entradas): el texto con formato que pinta la web: subtítulos (h2), listas, negritas, enlaces internos (a con href, sin clases) y preguntas frecuentes al final (h2 + h3 + p). Si hay una segunda frase destacada va como blockquote. Sin estilos. **No entran** el botón final «Solicita asesoramiento personalizado» (' + globales.ctaOmitidos + ' en total), la frase que va en cita, los huecos [FALTA] de bloque ni las listas internas de comprobación.',
  '- **content** (noticias y vídeos, de respaldo): los mismos párrafos en texto plano, sin subtítulos ni enlaces. Cada punto de una lista es un párrafo y cada pregunta frecuente, dos (pregunta y respuesta). En los artículos queda null.',
  '- **cita**: la primera frase destacada de cada entrada (se quita del texto para que no salga dos veces). **cita_autor** queda null en todas: ningún cuaderno dice quién la firma.',
  '- **puntos_clave**: el bloque «En resumen» de los artículos.',
  '- **evento**: null en todas. Los cuadernos finales no tienen ficha de evento con fecha, lugar y organizador por separado.',
  '- **url_original**: solo en las entradas que citan la publicación de LinkedIn y cuyo enlace exacto aparece en la ficha de fuentes del borrador de la muestra.',
  '- **video_url**: el primer vídeo de la entrada, en formato youtube.com/watch?v=. Si había más, se anota.',
  '- **imagen** y **galeria.src**: ruta pública propuesta `/blog/<slug>/portada.jpg` y `/blog/<slug>/galeria-N.jpg`. Las copias están en `fotos/<slug>/` con esos nombres; `foto_local` dice de qué fichero sale cada una. Solo la portada lleva pie. El alt de la galería sale de la descripción del cuaderno (lote D); si no la hay, queda null.',
  '- **seo** y **enlaces**: campos para el registro; todavía no existen en la base de datos.',
].join('\n') + '\n\n';
md += '## Avisos\n\n';
const sinFoto = entradas.filter(e => !e.imagen).map(e => e.id);
const aprox = entradas.filter(e => e.avisos.some(a => /^Fecha aproximada/.test(a))).map(e => e.id);
const sinFecha = entradas.filter(e => !e.fecha).map(e => e.id);
const conFalta = entradas.filter(e => e.avisos.some(a => /\[FALTA/.test(a))).map(e => e.id);
md += '- Entradas sin foto de portada (' + sinFoto.length + '): ' + (sinFoto.join(', ') || 'ninguna') + '.\n';
md += '- Fechas aproximadas, cargadas con el día 1 (' + aprox.length + '): ' + (aprox.join(', ') || 'ninguna') + '.\n';
md += '- Entradas sin fecha (' + sinFecha.length + '): ' + (sinFecha.join(', ') || 'ninguna') + '.\n';
md += '- Entradas con algún [FALTA] (' + conFalta.length + '): ' + (conFalta.join(', ') || 'ninguna') + '.\n';
md += '- Campos que superan los límites de la base de datos: ' + (entradas.some(e => e.avisos.some(a => /pasa de (400|300)/.test(a))) ? 'ver la lista por entrada.' : 'ninguno.') + '\n\n';
md += '### Por entrada\n\n';
for (const e of entradas) {
  if (!e.avisos.length) continue;
  md += '**' + e.id + '** · ' + e.title + '\n\n' + e.avisos.map(a => '- ' + a).join('\n') + '\n\n';
}
fs.writeFileSync(OUT + '/resumen.md', md, 'utf8');
console.log('Entradas:', entradas.length, JSON.stringify(porLote), JSON.stringify(tipos));
console.log('Sin foto:', sinFoto.join(','), '| aprox:', aprox.join(','), '| sin fecha:', sinFecha.join(','), '| FALTA:', conFalta.join(','));
