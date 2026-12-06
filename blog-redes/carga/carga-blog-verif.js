// Comprueba carga-blog\entradas.json contra los límites del modelo de Actualidad (app/lib/actualidadModelos.ts).
// Uso: node carga-blog-verif.js [ruta de entradas.json]
const fs = require('fs');
const path = require('path');

const fichero = process.argv[2] || path.join(__dirname, 'carga-blog', 'entradas.json');
const raiz = path.dirname(fichero);
const E = JSON.parse(fs.readFileSync(fichero, 'utf8'));
const errores = [];
const err = (id, m) => errores.push(id + ': ' + m);

const YOUTUBE = /^https:\/\/(www\.)?(youtube\.com\/(watch\?v=|embed\/)|youtu\.be\/)[A-Za-z0-9_-]{6,}/;
const TIPOS = ['noticia', 'video', 'articulo'];
const MAX = { entradilla: 400, pie_foto: 300, url_original: 500, video_url: 500, cita: 400, cita_autor: 150, cuerpo_html: 200000 };
const ETIQUETAS = new Set(['p', 'h2', 'h3', 'h4', 'ul', 'ol', 'li', 'strong', 'b', 'em', 'i', 'u', 'a', 'br', 'blockquote']);
const esHttps = v => { try { return new URL(v).protocol === 'https:'; } catch { return false; } };

if (!Array.isArray(E) || !E.length) err('-', 'entradas.json no es una lista con entradas');
const slugs = new Map(), ids = new Set();
let fechaPrevia = '';

for (const e of E) {
  const id = e.id || '(sin id)';
  if (ids.has(id)) err(id, 'id repetido'); ids.add(id);
  for (const c of ['title', 'slug', 'tipo', 'categoria']) if (!e[c] || typeof e[c] !== 'string') err(id, c + ' vacío');
  if (e.slug && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(e.slug)) err(id, 'slug con caracteres no válidos: ' + e.slug);
  if (slugs.has(e.slug)) err(id, 'slug repetido con ' + slugs.get(e.slug)); slugs.set(e.slug, id);
  if (!TIPOS.includes(e.tipo)) err(id, 'tipo no válido: ' + e.tipo);

  if (e.fecha !== null && !/^\d{4}-\d{2}-\d{2}$/.test(e.fecha)) err(id, 'fecha no es YYYY-MM-DD: ' + e.fecha);
  if (e.fecha && isNaN(new Date(e.fecha + 'T00:00:00Z'))) err(id, 'fecha imposible: ' + e.fecha);
  const f = e.fecha || '9999-99-99';
  if (f < fechaPrevia) err(id, 'no está ordenada por fecha'); fechaPrevia = f;

  for (const [c, m] of Object.entries(MAX)) {
    if (e[c] === null || e[c] === undefined) continue;
    if (typeof e[c] !== 'string') err(id, c + ' no es texto');
    else if (e[c].length > m) err(id, c + ' pasa de ' + m + ' caracteres (' + e[c].length + ')');
  }
  if (e.pie_foto && !e.imagen) err(id, 'pie_foto sin imagen');
  if (e.url_original !== null && !esHttps(e.url_original)) err(id, 'url_original no es https');
  if (e.video_url !== null && !YOUTUBE.test(e.video_url)) err(id, 'video_url no es de YouTube: ' + e.video_url);
  if (e.tipo === 'video' && !e.video_url) err(id, 'tipo video sin video_url');

  if (e.tipo === 'articulo') {
    if (e.content !== null) err(id, 'artículo con content');
  } else {
    if (!Array.isArray(e.content) || !e.content.length || e.content.some(p => typeof p !== 'string' || !p.trim())) err(id, 'content debe ser una lista de párrafos no vacíos');
    else if (e.content.some(p => /<[a-z\/][^>]*>/i.test(p))) err(id, 'content lleva etiquetas HTML');
    if (e.puntos_clave !== null) err(id, 'puntos_clave solo va en artículos');
  }
  if (!e.cuerpo_html || typeof e.cuerpo_html !== 'string') err(id, 'sin cuerpo_html');
  else if (e.cita && e.cuerpo_html.includes(e.cita)) err(id, 'la frase de cita se repite en cuerpo_html');
  if (e.cuerpo_html && /Solicita asesoramiento/.test(e.cuerpo_html)) err(id, 'cuerpo_html lleva el botón final');
  if (e.cuerpo_html) {
    for (const m of e.cuerpo_html.matchAll(/<\/?([a-zA-Z0-9]+)([^>]*)>/g)) {
      const tag = m[1].toLowerCase(), attrs = m[2].trim();
      if (!ETIQUETAS.has(tag)) err(id, 'etiqueta no permitida en cuerpo_html: <' + tag + '>');
      else if (tag === 'a' && !m[0].startsWith('</') && !/^href="[^"]+"$/.test(attrs)) err(id, 'enlace con atributos de más: ' + m[0]);
      else if (tag !== 'a' && attrs) err(id, 'atributos en <' + tag + '>');
    }
    if (/style=|<script|on\w+=/i.test(e.cuerpo_html)) err(id, 'cuerpo_html con estilos o scripts');
  }

  if (e.galeria !== null) {
    if (!Array.isArray(e.galeria) || !e.galeria.length) err(id, 'galeria debe ser lista o null');
    else {
      if (e.galeria.length > 12) err(id, 'galeria pasa de 12 fotos');
      e.galeria.forEach((g, i) => {
        if (!g || typeof g.src !== 'string' || !g.src.trim()) err(id, 'foto ' + (i + 1) + ' de galeria sin src');
        else if (g.src.length > 500) err(id, 'src de galeria pasa de 500 caracteres');
        if (g.alt !== null && typeof g.alt !== 'string') err(id, 'alt de galeria no es texto ni null');
      });
    }
  }
  if (e.evento !== null) {
    if (typeof e.evento !== 'object' || Array.isArray(e.evento)) err(id, 'evento no es objeto');
    else for (const c of ['fecha', 'lugar', 'organizador']) if (e.evento[c] && String(e.evento[c]).length > 300) err(id, 'evento.' + c + ' pasa de 300 caracteres');
  }
  if (e.puntos_clave !== null) {
    if (!Array.isArray(e.puntos_clave)) err(id, 'puntos_clave no es lista');
    else {
      if (e.puntos_clave.length > 6) err(id, 'puntos_clave pasa de 6');
      e.puntos_clave.forEach(p => { if (String(p).length > 300) err(id, 'un punto clave pasa de 300 caracteres'); });
    }
  }

  // fotos: rutas públicas, foto_local en disco y copia en fotos\<slug>\
  const fl = e.foto_local || {};
  const pares = [];
  if (e.imagen) {
    if (e.imagen !== '/blog/' + e.slug + '/portada.jpg') err(id, 'imagen no sigue /blog/<slug>/<nombre>.jpg');
    if (!fl.portada) err(id, 'imagen sin foto_local.portada'); else pares.push([e.imagen, fl.portada]);
  } else if (fl.portada) err(id, 'foto_local.portada sin imagen');
  const gal = e.galeria || [];
  if ((fl.galeria || []).length !== gal.length) err(id, 'foto_local.galeria no cuadra con galeria');
  gal.forEach((g, i) => {
    if (!new RegExp('^/blog/' + e.slug + '/[\\w.-]+\\.jpg$').test(g.src)) err(id, 'galeria.src no sigue /blog/<slug>/<nombre>.jpg: ' + g.src);
    if (fl.galeria && fl.galeria[i]) pares.push([g.src, fl.galeria[i]]);
  });
  for (const [pub, local] of pares) {
    if (!fs.existsSync(local)) { err(id, 'no existe la foto en disco: ' + local); continue; }
    const copia = path.join(raiz, 'fotos', e.slug, path.basename(pub));
    if (!fs.existsSync(copia)) err(id, 'falta la copia ' + copia);
    else if (fs.statSync(copia).size !== fs.statSync(local).size) err(id, 'la copia no es igual al original: ' + copia);
  }

  if (!e.seo || typeof e.seo !== 'object') err(id, 'falta seo');
  else for (const c of ['titulo_seo', 'meta_descripcion', 'palabra_clave']) if (!(c in e.seo)) err(id, 'seo sin ' + c);
  if (!e.enlaces || !('interno' in e.enlaces) || !('entre_entradas' in e.enlaces)) err(id, 'enlaces incompleto');
}

// carpetas de fotos que no corresponden a ninguna entrada
const dirFotos = path.join(raiz, 'fotos');
if (fs.existsSync(dirFotos)) for (const d of fs.readdirSync(dirFotos)) if (!slugs.has(d)) err('-', 'carpeta de fotos sin entrada: ' + d);

const nFotos = E.reduce((a, e) => a + (e.foto_local && e.foto_local.portada ? 1 : 0) + ((e.foto_local && e.foto_local.galeria) || []).length, 0);
if (errores.length) {
  console.log('FALLA: ' + errores.length + ' error(es)');
  errores.forEach(x => console.log(' - ' + x));
  process.exit(1);
}
console.log('OK: ' + E.length + ' entradas, ' + slugs.size + ' slugs distintos, ' + nFotos + ' fotos comprobadas en disco y copiadas.');
