/* SurgyGuardia · núcleo: utilidades, sesión, copia local sincronizada, fotos y aviso instantáneo */
const LS = {
  get(k, d){ try{ const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); }catch(e){ return d; } },
  set(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} },
  del(k){ try{ localStorage.removeItem(k); }catch(e){} },
};
const DEMO = !(CONFIG.URL && CONFIG.KEY) || /[?&]demo\b/.test(location.search);

const $ = s => document.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
const U = s => String(s == null ? '' : s).trim().replace(/[ \t]+/g, ' ').toUpperCase();
const norm = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase();
const clon = o => JSON.parse(JSON.stringify(o));
const p2 = n => String(n).padStart(2, '0');
function uuid(){
  if (crypto.randomUUID) return crypto.randomUUID();
  const b = crypto.getRandomValues(new Uint8Array(16)); b[6] = b[6] & 15 | 64; b[8] = b[8] & 63 | 128;
  const h = [...b].map(x => x.toString(16).padStart(2, '0')).join('');
  return `${h.slice(0,8)}-${h.slice(8,12)}-${h.slice(12,16)}-${h.slice(16,20)}-${h.slice(20)}`;
}
const isoLocal = d => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
const hoyISO = () => isoLocal(new Date());
const fmtF = iso => { if (!iso) return ''; const [y, m, d] = String(iso).slice(0, 10).split('-'); return `${d}/${m}/${y}`; };
function fmtHora(ts){ const d = new Date(ts); const h = d.getHours(); return `${h % 12 || 12}:${p2(d.getMinutes())} ${h < 12 ? 'AM' : 'PM'}`; }
function fmtFH(ts){ if (!ts) return ''; const d = new Date(ts); return `${p2(d.getDate())}/${p2(d.getMonth() + 1)} ${fmtHora(ts)}`; }
const paraInput = ts => { const d = new Date(ts); return `${isoLocal(d)}T${p2(d.getHours())}:${p2(d.getMinutes())}`; };

class ErrApp extends Error { constructor(m, code, status){ super(m); this.code = code; this.status = status; } }

/* ---------------- sesión y peticiones ---------------- */
function trAuth(j){
  const m = String((j && (j.msg || j.error_description || j.message || j.error)) || '');
  if (/invalid login/i.test(m)) return 'Correo o contraseña incorrectos';
  if (/already registered|already exists/i.test(m)) return 'Ese correo ya está registrado: usa "Ingresar"';
  if (/not confirmed/i.test(m)) return 'Debes confirmar tu correo (revisa tu bandeja de entrada)';
  if (/rate limit|too many/i.test(m)) return 'Demasiados intentos, espera unos minutos';
  if (/email/i.test(m) && /invalid/i.test(m)) return 'Correo no válido';
  if (/password/i.test(m)) return 'La contraseña debe tener al menos 8 caracteres';
  return m ? m.toUpperCase() : 'NO SE PUDO INICIAR SESIÓN';
}
const SB = {
  url: String(CONFIG.URL || '').replace(/\/+$/, ''), key: CONFIG.KEY, sess: LS.get('sg_sess', null), refreshing: null,
  setSess(d){
    this.sess = d && d.access_token ? {
      access_token:d.access_token, refresh_token:d.refresh_token,
      expires_at:d.expires_at || Math.floor(Date.now() / 1000) + (d.expires_in || 3600),
      user_id:(d.user && d.user.id) || (this.sess && this.sess.user_id) } : null;
    if (this.sess) LS.set('sg_sess', this.sess); else LS.del('sg_sess');
  },
  async auth(path, body){
    let r; try{ r = await fetch(this.url + '/auth/v1/' + path, { method:'POST', headers:{ apikey:this.key, 'Content-Type':'application/json' }, body:JSON.stringify(body) }); }
    catch(e){ throw new ErrApp('Sin conexión a internet', 'net'); }
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new ErrApp(trAuth(j), r.status >= 500 ? 'net' : 'authfail', r.status);
    return j;
  },
  refresh(){
    if (!this.refreshing) this.refreshing = (async () => {
      try{ this.setSess(await this.auth('token?grant_type=refresh_token', { refresh_token:this.sess && this.sess.refresh_token })); }
      catch(e){ if (e.code === 'net' || e.status === 429) throw new ErrApp(e.message, 'net'); this.setSess(null); throw new ErrApp('Tu sesión venció, ingresa de nuevo', 'auth'); }
      finally{ this.refreshing = null; }
    })();
    return this.refreshing;
  },
  async token(){
    if (!this.sess) throw new ErrApp('Sesión cerrada', 'auth');
    if (Date.now() / 1000 > this.sess.expires_at - 60) await this.refresh();
    return this.sess.access_token;
  },
  async raw(path, o = {}, retry = true){
    const h = Object.assign({ apikey:this.key, Authorization:'Bearer ' + await this.token() }, o.headers || {});
    let r; try{ r = await fetch(this.url + path, { method:o.method || 'GET', headers:h, body:o.body }); }
    catch(e){ throw new ErrApp('Sin conexión a internet', 'net'); }
    if (r.status === 401 && retry){ await this.refresh(); return this.raw(path, o, false); }
    if (!r.ok){
      let j = null; try{ j = await r.json(); }catch(e){}
      const sinPermiso = (j && j.code === '42501') || r.status === 403;
      throw new ErrApp(sinPermiso ? 'Sin permiso en este grupo' : String((j && (j.message || j.error)) || 'Error ' + r.status), j && j.code, r.status);
    }
    return r;
  },
  async req(path, o){ const t = await (await this.raw(path, o)).text(); try{ return t ? JSON.parse(t) : null; }catch(e){ return null; } },
};

/* ---------------- almacén del teléfono ---------------- */
const IDB = {
  p:null,
  open(){
    if (!this.p) this.p = new Promise((res, rej) => {
      const r = indexedDB.open('surgyguardia', 1);
      r.onupgradeneeded = () => { r.result.createObjectStore('kv'); r.result.createObjectStore('blobs'); };
      r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
    });
    return this.p;
  },
  async tx(s, modo, fn){ const d = await this.open(); return new Promise((res, rej) => { const t = d.transaction(s, modo); const q = fn(t.objectStore(s)); t.oncomplete = () => res(q && q.result); t.onerror = t.onabort = () => rej(t.error); }); },
  get(s, k){ return this.tx(s, 'readonly', o => o.get(k)); },
  keys(s){ return this.tx(s, 'readonly', o => o.getAllKeys()); },
  set(s, k, v){ return this.tx(s, 'readwrite', o => o.put(v, k)); },
  del(s, k){ return this.tx(s, 'readwrite', o => o.delete(k)); },
  clear(s){ return this.tx(s, 'readwrite', o => o.clear()); },
};

/* ---------------- datos: todo se lee de la copia local; los cambios se aplican aquí y se envían en cola ---------------- */
const GENERALES = ['perfiles','grupos','miembros','guardias'];          // pocas filas: se bajan completas
const DE_GUARDIA = ['pacientes','estudios','fotos','notas','actividad'];  // se bajan por carpeta de guardia
const TABLAS = GENERALES.concat(DE_GUARDIA);
const HIJAS = ['estudios','fotos','notas','actividad'];
const AUTOR = { guardias:'created_by', pacientes:'created_by', estudios:'created_by', fotos:'autor_id', notas:'autor_id', actividad:'autor_id' };
const vacio = () => Object.fromEntries(TABLAS.map(t => [t, []]));
const DB = {
  m:vacio(), q:[], lastPull:0, lastFull:0, abierta:null, estado:'ok', yo:null, alCambiar(){}, alEstado(){}, alRechazo(){},
  key(){ return DEMO ? 'm:demo' : 'm:' + (SB.sess && SB.sess.user_id || ''); },
  async load(){ try{ const v = await IDB.get('kv', this.key()); if (v && v.m){ this.m = Object.assign(vacio(), v.m); this.q = v.q || []; this.lastPull = v.lastPull || 0; this.lastFull = v.lastFull || 0; } }catch(e){} },
  persist(){ clearTimeout(this.pt); this.pt = setTimeout(() => this.guardarYa(), 150); },
  guardarYa(){ clearTimeout(this.pt); return IDB.set('kv', this.key(), { m:this.m, q:this.q, lastPull:this.lastPull, lastFull:this.lastFull }).catch(() => {}); },
  async borrarTodo(){ clearTimeout(this.pt); const k = this.key(); this.m = vacio(); this.q = []; this.lastPull = this.lastFull = 0; try{ await IDB.del('kv', k); await IDB.clear('blobs'); }catch(e){} },
  setEstado(e){ this.estado = e; this.alEstado(); },
  encolar(op){
    if (DEMO){ this.persist(); return; }
    this.q.push(op); this.persist(); this.alEstado(); setTimeout(() => this.flush().catch(() => {}), 30);
  },
  get(t, id){ return this.m[t].find(x => x.id === id); },
  de(t, pid){ return this.m[t].filter(x => x.paciente_id === pid); },
  insert(t, rows){
    const now = new Date().toISOString();
    const out = [].concat(rows).map((r, i) => {
      const x = Object.assign({ id:uuid(), created_at:new Date(Date.now() + i).toISOString() }, r);
      if (AUTOR[t] && !x[AUTOR[t]]) x[AUTOR[t]] = this.yo;
      if (t === 'pacientes'){ x.updated_at = now; x.updated_by = this.yo; }
      this.m[t].push(x); return x;
    });
    this.encolar({ op:'insert', t, rows:clon(out) });
    return Array.isArray(rows) ? out : out[0];
  },
  update(t, id, patch){
    const r = this.get(t, id); if (!r) throw new ErrApp('Ese registro ya no existe');
    Object.assign(r, patch);
    if (t === 'pacientes'){ r.updated_at = new Date().toISOString(); r.updated_by = this.yo; }
    this.encolar({ op:'update', t, id, patch:clon(patch) });
    return r;
  },
  remove(t, id){
    this.m[t] = this.m[t].filter(x => x.id !== id);
    if (t === 'pacientes') HIJAS.forEach(k => { this.m[k] = this.m[k].filter(x => x.paciente_id !== id); });
    if (t === 'guardias') DE_GUARDIA.forEach(k => { this.m[k] = this.m[k].filter(x => x.guardia_id !== id); });
    if (t === 'estudios') this.m.fotos.forEach(f => { if (f.estudio_id === id) f.estudio_id = null; });
    this.encolar({ op:'delete', t, id });
  },
  async upload(ruta, blob){ await IDB.set('blobs', ruta, blob); this.encolar({ op:'upload', ruta }); },
  /* Una placa traída a otra guardia comparte archivo: sólo se borra cuando ya nadie la usa */
  removeFiles(rutas){
    rutas = [...new Set(rutas)].filter(r => !this.m.fotos.some(f => f.ruta === r)); if (!rutas.length) return; rutas.forEach(r => IDB.del('blobs', r).catch(() => {})); this.encolar({ op:'rmfiles', rutas });
  },
  /* Foto original: del teléfono si ya está; si no, se baja una vez y queda guardada */
  bajando:{},
  blob(ruta){
    if (!this.bajando[ruta]) this.bajando[ruta] = (async () => {
      const b = await IDB.get('blobs', ruta).catch(() => null); if (b) return b;
      if (DEMO) throw new ErrApp('Foto no disponible');
      const x = await (await SB.raw('/storage/v1/object/authenticated/fotos/' + ruta)).blob();
      await IDB.set('blobs', ruta, x).catch(() => {});
      return x;
    })().finally(() => { delete this.bajando[ruta]; });
    return this.bajando[ruta];
  },

  async enviar(op){
    const J = { 'Content-Type':'application/json' };
    // "columns" + "missing=default": el servidor rechaza un lote cuyas filas no traigan los mismos campos
    if (op.op === 'insert') return SB.req(`/rest/v1/${op.t}?on_conflict=id&columns=${[...new Set(op.rows.flatMap(Object.keys))]}`, { method:'POST', headers:{ ...J, Prefer:'resolution=ignore-duplicates,return=minimal,missing=default' }, body:JSON.stringify(op.rows) });
    if (op.op === 'update') return SB.req(`/rest/v1/${op.t}?id=eq.${op.id}`, { method:'PATCH', headers:{ ...J, Prefer:'return=minimal' }, body:JSON.stringify(op.patch) });
    if (op.op === 'delete') return SB.req(`/rest/v1/${op.t}?id=eq.${op.id}`, { method:'DELETE' });
    if (op.op === 'rmfiles') return SB.req('/storage/v1/object/fotos', { method:'DELETE', headers:J, body:JSON.stringify({ prefixes:op.rutas }) });
    if (op.op === 'upload'){
      const b = await IDB.get('blobs', op.ruta).catch(() => null); if (!b) return;
      try{ await SB.raw('/storage/v1/object/fotos/' + op.ruta, { method:'POST', headers:{ 'Content-Type':b.type || 'image/jpeg', 'x-upsert':'false' }, body:b }); }
      catch(e){ if (!(e.status === 409 || /exists|duplicate/i.test(e.message))) throw e; }
    }
  },
  flush(){
    if (DEMO || !SB.sess) return Promise.resolve();
    if (!this.flushing) this.flushing = (async () => {
      while (this.q.length){
        const op = this.q[0];
        try{ await this.enviar(op); }
        catch(e){
          if (e.code === 'auth') throw e;
          if (e.code === 'net' || !e.status || e.status >= 500 || e.status === 429){ this.setEstado('offline'); return; }
          this.alRechazo(e);
        }
        this.q.shift(); this.persist(); this.alEstado();
      }
      if (this.estado === 'offline') this.setEstado('ok');
    })().finally(() => { this.flushing = null; this.alEstado(); });
    return this.flushing;
  },
  /* Las guardias recientes (y la que esté abierta) se refrescan siempre; las viejas, cada 12 horas o al abrirlas */
  async pull(){
    const todo = async (t, filtro = '') => { let rows = []; for (;;){ const r = await SB.req(`/rest/v1/${t}?select=*&order=id.asc&limit=1000&offset=${rows.length}${filtro}`) || []; rows = rows.concat(r); if (r.length < 1000) return rows; } };
    const out = {};
    await Promise.all(GENERALES.map(async t => { out[t] = await todo(t); }));
    const completo = Date.now() - this.lastFull > 12 * 3600e3;
    const lim = isoLocal(new Date(Date.now() - 3 * 864e5));
    const ids = new Set(out.guardias.map(g => g.id));
    const vivas = new Set(out.guardias.filter(g => completo || g.fecha >= lim || g.id === this.abierta).map(g => g.id));
    // ids por tandas para no pasarse del largo de la dirección
    const lista = [...vivas], tandas = []; for (let i = 0; i < lista.length; i += 60) tandas.push(lista.slice(i, i + 60));
    await Promise.all(DE_GUARDIA.map(async t => {
      let rows = []; for (const x of tandas) rows = rows.concat(await todo(t, `&guardia_id=in.(${x.join(',')})`));
      out[t] = this.m[t].filter(r => ids.has(r.guardia_id) && !vivas.has(r.guardia_id)).concat(rows);
    }));
    if (this.q.length) return false;          // hubo cambios mientras bajaba: se trae en la próxima
    const orden = o => JSON.stringify(TABLAS.map(t => [...o[t]].sort((a, b) => a.id < b.id ? -1 : 1)));
    const cambio = orden(out) !== orden(this.m);
    this.m = out; this.lastPull = Date.now(); if (completo) this.lastFull = Date.now(); this.persist();
    if (cambio) this.alCambiar();
    return true;
  },
  sync(){
    if (DEMO) return Promise.resolve(true);
    if (this.syncing){ this.otra = true; return this.syncing; }
    this.syncing = (async () => {
      let ok = false;
      do {
        this.otra = false;
        await this.flush(); if (this.q.length) return false;
        try{ ok = await this.pull(); this.setEstado('ok'); }
        catch(e){ if (e.code === 'auth') throw e; this.setEstado('offline'); return false; }
      } while (this.otra || this.q.length);
      this.precargar();
      return ok;
    })().finally(() => { this.syncing = null; });
    return this.syncing;
  },
  /* Baja de una vez las fotos de la guardia reciente (abren al instante, aun sin señal) y suelta las de guardias viejas */
  async precargar(){
    if (this.precargando) return; this.precargando = true;
    try{
      const lim = isoLocal(new Date(Date.now() - 2 * 864e5));
      const act = new Set(this.m.guardias.filter(g => g.fecha >= lim || g.id === this.abierta).map(g => g.id));
      const quiero = new Set(this.m.fotos.filter(f => act.has(f.guardia_id)).map(f => f.ruta));
      const enCola = new Set(this.q.filter(o => o.op === 'upload').map(o => o.ruta));
      const tengo = new Set(await IDB.keys('blobs'));
      for (const r of tengo) if (!quiero.has(r) && !enCola.has(r)) await IDB.del('blobs', r);
      for (const r of quiero) if (!tengo.has(r)) await this.blob(r).catch(() => {});
    }catch(e){} finally{ this.precargando = false; }
  },
};

/* ---------------- aviso instantáneo (Supabase Realtime, sin librerías) ---------------- */
const RT = {
  ws:null, ref:0, espera:2000,
  abrir(){
    if (DEMO || this.ws || !SB.sess) return;
    this.quiero = true;
    (async () => {
      const tok = await SB.token();
      const ws = this.ws = new WebSocket(SB.url.replace(/^http/, 'ws') + '/realtime/v1/websocket?vsn=1.0.0&apikey=' + encodeURIComponent(SB.key));
      const env = (event, payload, topic = 'realtime:guardia') => { if (ws.readyState === 1) ws.send(JSON.stringify({ topic, event, payload, ref:String(++this.ref) })); };
      ws.onopen = () => {
        env('phx_join', { config:{ broadcast:{ self:false }, presence:{ key:'' }, postgres_changes:[{ event:'*', schema:'public' }] }, access_token:tok });
        this.latido = setInterval(async () => {
          env('heartbeat', {}, 'phoenix');
          try{ const t = await SB.token(); if (t !== this.tok){ this.tok = t; env('access_token', { access_token:t }); } }catch(e){}
        }, 25000);
        this.tok = tok;
      };
      ws.onmessage = e => {
        let m; try{ m = JSON.parse(e.data); }catch(x){ return; }
        if (m.event === 'system' && m.payload && m.payload.status === 'ok'){ this.vivo = true; this.espera = 2000; }
        if (m.event === 'postgres_changes'){ clearTimeout(this.t); this.t = setTimeout(() => DB.sync().catch(() => {}), 400); }
      };
      ws.onclose = () => { clearInterval(this.latido); this.vivo = false; if (this.ws === ws) this.ws = null; if (this.quiero){ setTimeout(() => this.abrir(), this.espera); this.espera = Math.min(60000, this.espera * 2); } };
      ws.onerror = () => { try{ ws.close(); }catch(e){} };
    })().catch(() => { this.ws = null; if (this.quiero && SB.sess) setTimeout(() => this.abrir(), 15000); });
  },
  cerrar(){ this.quiero = false; if (this.ws) try{ this.ws.close(); }catch(e){} this.ws = null; },
};

/* ---------------- fotos: reducir al subir y rotular al ver / compartir ---------------- */
function cargarImg(blob){
  const url = URL.createObjectURL(blob);
  return new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new ErrApp('No se pudo leer la foto')); i.src = url; }).finally(() => setTimeout(() => URL.revokeObjectURL(url), 5000));
}
const aJpeg = (c, q) => new Promise((res, rej) => c.toBlob(b => b ? res(b) : rej(new ErrApp('No se pudo preparar la foto')), 'image/jpeg', q));
async function reducir(file, max = 2200, q = 0.86){
  const img = await cargarImg(file); const k = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
  const c = document.createElement('canvas'); c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
  return aJpeg(c, q);
}
const rotuloDe = (f, p) => [`${p.nombre}${p.edad != null ? `, ${p.edad} AÑOS` : ''}`, `${f.estudio}  ·  ${fmtF(f.fecha)}`];
/* El rótulo va en una franja añadida DEBAJO de la placa: forma parte de la imagen y no tapa nada */
async function rotular(blob, lineas){
  const img = await cargarImg(blob); const w = Math.max(900, img.naturalWidth), h = Math.round(img.naturalHeight * w / img.naturalWidth);
  const lado = Math.min(w, h * 1.2), f1 = Math.round(lado * 0.05), f2 = Math.round(lado * 0.038), pad = Math.round(lado * 0.028);
  const c = document.createElement('canvas'), g = c.getContext('2d'), dos = [''];
  g.font = `700 ${f2}px "Roboto Condensed","Arial Narrow",Arial,sans-serif`;   // una hoja con muchos laboratorios ocupa varios renglones en vez de achicar la letra
  lineas[1].split(' ').forEach(x => { const u = dos.length - 1, t = dos[u] ? dos[u] + ' ' + x : x; if (dos[u] && g.measureText(t).width > w - pad * 2) dos.push(x); else dos[u] = t; });
  c.width = w; c.height = h + pad * 2 + f1 + Math.round(f2 * (1 + (dos.length - 1) * 1.25)) + Math.round(pad * 0.7);
  g.fillStyle = '#000'; g.fillRect(0, 0, w, c.height); g.drawImage(img, 0, 0, w, h);
  g.fillStyle = '#F4C20D'; g.fillRect(0, h, w, Math.max(3, Math.round(lado * 0.005)));
  const linea = (t, px, y, color) => {
    let s = px; const fuente = () => { g.font = `700 ${s}px "Roboto Condensed","Arial Narrow",Arial,sans-serif`; }; fuente();
    while (g.measureText(t).width > w - pad * 2 && s > 14){ s -= 2; fuente(); }
    g.fillStyle = color; g.textBaseline = 'top'; g.fillText(t, pad, y);
  };
  linea(lineas[0], f1, h + pad, '#fff'); dos.forEach((t, i) => linea(t, f2, h + pad + f1 + Math.round(pad * 0.7 + i * f2 * 1.25), '#F4C20D'));
  return aJpeg(c, 0.9);
}
const ROT = {
  c:new Map(),
  clave(f, p){ return f.id + '|' + rotuloDe(f, p).join('|'); },
  listo(f, p){ const x = this.c.get(this.clave(f, p)); return x && x.url; },
  async de(f, p){
    const k = this.clave(f, p); let x = this.c.get(k);
    if (!x){
      x = {}; this.c.set(k, x);
      x.pr = (async () => { x.blob = await rotular(await DB.blob(f.ruta), rotuloDe(f, p)); x.url = URL.createObjectURL(x.blob); return x; })();
      x.pr.catch(() => this.c.delete(k));
      if (this.c.size > 60){ const [k0, v0] = this.c.entries().next().value; if (v0.url) URL.revokeObjectURL(v0.url); this.c.delete(k0); }
    }
    return x.pr;
  },
};
