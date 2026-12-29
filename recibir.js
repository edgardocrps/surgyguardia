'use strict';
/* Recibir la guardia: se pega el reporte del grupo que entrega, la app lo lee en el teléfono y crea los pacientes.
   Después cada uno se verifica en su cama. "Verificado" es una línea del historial, así se sabe quién y cuándo */
const RC = {
  clave:t => norm(t).replace(/[^A-Z0-9]/g, ''),
  SEC:{ OBSERVACIONHOMBRES:'obsh', OBSERVACIONDEHOMBRES:'obsh', OBSHOMBRES:'obsh', OBSERVACIONMUJERES:'obsm', OBSERVACIONDEMUJERES:'obsm', OBSMUJERES:'obsm', AISLAMIENTO:'aislamiento', SALADESHOCK:'shock', SHOCK:'shock',
    PABELLON1:'pab1', PABELLONI:'pab1', PABELLON2:'pab2', PABELLONII:'pab2', SALADETRATAMIENTO:'tratamiento', TRATAMIENTO:'tratamiento', UCE:'uce', OBSERVACIONQUIRURGICA:'obsq', OBSQUIRURGICA:'obsq', RECUPERACION:'recuperacion', UCI:'uci',
    QUIROFANO:'quirofano', SALADEPARTO:'parto', SALADEPARTOS:'parto', '5TOPISO':'piso5', QUINTOPISO:'piso5', PISO5:'piso5', '5PISO':'piso5', '6TOPISO':'piso6', SEXTOPISO:'piso6', PISO6:'piso6', '6PISO':'piso6', '3ERPISO':'piso3', TERCERPISO:'piso3', PISO3:'piso3', '3PISO':'piso3', '3ERPISOGINECOLOGIA':'piso3', '4TOPISO':'piso4', CUARTOPISO:'piso4', PISO4:'piso4', '4PISO':'piso4', '4TOPISOPEDIATRIA':'piso4', '5TOPISOCIRUGIA':'piso5', '6TOPISOMEDICINAINTERNA':'piso6', PSIQUIATRIA:'psiq', TRIAJE:'triaje',
    PACIENTESOPERADOS:'operado', OPERADOS:'operado', CURASFORANEAS:'cura', CURAFORANEA:'cura', INTERCONSULTAS:'-Interconsulta anterior', INTERCONSULTA:'-Interconsulta anterior',
    CONTRAOPINION:'-Contra opinión', CONTRAOPINIONMEDICA:'-Contra opinión', FUGADOS:'-Fugado', FALLECIDOS:'-Fallecido', ALTAMEDICA:'-Alta médica', ALTASMEDICAS:'-Alta médica', ALTAS:'-Alta médica', TRASLADADOS:'-Trasladado', TRASLADOS:'-Trasladado',
    GRUPODEGUARDIA:'cab', GRUPODEGUARDIAENTREGA:'cab', GRUPODEGUARDIARECIBE:'recibe', REPORTEREALIZADOPOR:'cab' },
  PLAN:{ ATB:'ANTIBIOTICOTERAPIA', ANTIBIOTICO:'ANTIBIOTICOTERAPIA', ANTIBIOTICOS:'ANTIBIOTICOTERAPIA', VIGILANCIA:'VIGILANCIA MÉDICA', LABORATORIO:'LABORATORIOS' },
  /* título de sección: la línea entera, con o sin dos puntos, y a veces "0" o "sin pacientes" detrás */
  titulo(l){
    const m = l.match(/^([^:]+?)\s*(?::\s*(\d+|sin\s.*|no hay.*|ningun.*|-+)?)?$/i); if (!m) return null;
    const s = RC.SEC[RC.clave(m[1])]; if (s) return { s, n:m[1] };
    return /:/.test(l) && !/^\d+\s*[.)]/.test(l) && !/^(diag|plan|nota|idx|dx|antec|total|fecha|hora|adjunto|r\d)/i.test(l) && l === l.toUpperCase() && /[A-Z]{3}/.test(norm(l)) ? { s:'?', n:m[1] } : null;
  },
  cabeza(t){
    let x = t.replace(/^\d+\s*[.)-]*\s*/, '').trim(), edad = null, serv = '';
    x = x.replace(/\(([^)]*)\)?\s*\.?\s*$/, (m, a) => { serv = a.trim(); return ''; }).trim();
    x = x.replace(/[,;-]?\s*(?:de\s+)?(\d{1,3})\s*(a[nñ]os?|meses|mes|d[ií]as)(?:\s+de\s+edad)?\b\s*[.,;:]?/i, (m, a, u) => { edad = /^a/i.test(u) ? +a : 0; return ' '; });
    return { nombre:U(x.replace(/[\s.,;:]+$/, '')), edad:edad != null && edad <= 130 ? edad : null, serv:U(serv) };
  },
  plan(t){
    const nota = (t.match(/(?:^|[,.;]\s*)(paciente\s+(?:que|quien|se)\b.*)$/i) || [])[1] || '', l = (nota ? t.slice(0, t.length - nota.length) : t).split(/[,;]+/).map(x => U(x.replace(/[\s.]+$/, ''))).filter(Boolean);
    return { nota, l:[...new Set(l.map(x => PLANES.find(p => norm(p) === norm(x)) || RC.PLAN[RC.clave(x)] || x))] };
  },
  cirugia(dx){
    const m = (dx[0] || '').match(/^POST\s*-?\s*OPERATORIO\s+(?:(?:INMEDIATO|MEDIATO|TARD[IÍ]O)\s+)?DE\s+(.+)$/); if (!m) return '';
    return m[1].split(/\s+POR\s+(?!T[EÉ]CNICA|V[IÍ]A|LAPARO|ABORDAJE)/)[0];
  },
  leer(txt){
    const L = String(txt).replace(/[\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufeff]/g, '').replace(/[\u00a0\t]/g, ' ').split(/\r?\n/).map(x => x.replace(/\*/g, '').trim().replace(/^_+|_+$/g, '').trim());
    const r = { ps:[], fuera:[], raras:[], grupo:[], total:null }; let sec = null, p = null, modo = '';
    const sig = i => { for (let k = i + 1; k < L.length; k++) if (L[k]) return L[k]; return ''; };
    L.forEach((l, i) => {
      if (!l) return; const t = RC.titulo(l); if (t){ sec = t; p = null; modo = ''; return; }
      const tot = l.match(/^total de pacientes\s*:\s*(\d+)/i); if (tot){ r.total = +tot[1]; sec = null; return; } if (/^total\b/i.test(l)){ sec = null; return; }
      if (!sec || sec.s === 'cab') return;
      if (sec.s === 'recibe'){ r.grupo.push(l); return; }
      const corta = sec.s === 'cura' || sec.s === '-Interconsulta anterior', num = /^\d+\s*[.)-]/.test(l), rot = l.match(/^(diagn[oó]sticos?|idx|dx|plan|nota)\s*[:.]?\s*(.*)$/i), antesVacio = i === 0 || !L[i - 1];
      if (!rot && (/^(diagn|idx\b|dx\b)/i.test(sig(i)) || num && /\d\s*a[nñ]os?\b[\s.,()\wáéíóúñ]*$/i.test(l) && (antesVacio || !p || corta) || num && corta && modo !== 'dx')){
        const c = RC.cabeza(l); p = { ...c, dx:[], plan:'', notas:[], sec:sec.s, secN:sec.n }; modo = ''; (sec.s[0] === '-' ? r.fuera : r.ps).push(p); return;
      }
      if (!p){ r.raras.push(l); return; }
      if (rot && (/[:.]/.test(l.slice(rot[1].length, rot[1].length + 2)) || !rot[2])){ modo = /^d|^i/i.test(rot[1]) ? 'dx' : /^p/i.test(rot[1]) ? 'plan' : 'nota'; if (!rot[2]) { if (modo === 'nota') p.notas.push(''); return; } if (modo === 'dx') p.dx.push(rot[2]); else if (modo === 'plan') p.plan = rot[2]; else p.notas.push(rot[2]); return; }
      if (modo === 'plan') p.plan += (/[,;]$/.test(p.plan) || !p.plan ? ' ' : /^[a-záéíóú]/.test(l) ? ' ' : ', ') + l; else if (modo === 'nota') p.notas.push((p.notas.pop() + ' ' + l).trim()); else p.dx.push(l);
    });
    /* el operado que también sale en una sala sigue aquí: se toma de su sala */
    const enSala = new Set(r.ps.filter(q => q.sec !== 'operado').map(q => RC.clave(q.nombre))); r.ps = r.ps.filter(q => q.sec !== 'operado' || !q.nombre || !enSala.has(RC.clave(q.nombre)));
    r.ps = r.ps.filter(q => q.sec !== 'operado').concat(r.ps.filter(q => q.sec === 'operado'));
    const ya = new Set(pacs().concat(especiales()).map(x => RC.clave(x.nombre)));
    r.ps.forEach(q => {
      const sub = q.dx.some(x => /^\d+\.\d/.test(x)); q.dx = q.dx.map(x => sub ? x.replace(/^(\d+)\s*[.)-]\s*(?=\D)/, '$1. ').replace(/^(\d+(?:\.\d+)+)[.)]?\s*/, '$1. ') : x.replace(/^\d+\s*[.)-]\s*/, '')).map(x => U(x.replace(/[\s.]+$/, ''))).filter(Boolean);
      const pn = RC.plan(q.plan); q.plan = pn.l; if (pn.nota) q.notas.push(pn.nota); q.notas = q.notas.map(x => U(x.replace(/[\s*.]+$/, ''))).filter(Boolean);
      q.op = q.sec === 'operado'; q.area = q.op || q.sec === '?' ? '' : q.sec; q.sexo = q.sec === 'obsh' ? 'M' : q.sec === 'obsm' ? 'F' : '';
      q.ya = !!q.nombre && ya.has(RC.clave(q.nombre)); q.on = !q.ya && !q.op; if (!q.nombre) q.nombre = 'Sin identificar';
    });
    return r;
  },
  guardar(){
    const c = S.rc, l = c.r.ps.filter(q => q.on), sin = l.find(q => !q.area);
    if (!l.length) throw new ErrApp('Marca al menos un paciente'); if (sin){ const e = $(`[data-rcn="${c.r.ps.indexOf(sin)}"]`); if (e) e.scrollIntoView({ block:'center' }); throw new ErrApp(`Elige en qué sala está ${sin.nombre}`); }
    l.forEach(q => {
      const esp = ESPECIALES.some(z => z.id === q.area), p = DB.insert('pacientes', { guardia_id:S.guardia, nombre:q.nombre, edad:q.edad, sexo:q.sexo || null, cedula:null, telefono:null, antecedentes:null, diagnostico:q.dx.join('\n') || null, area:q.area, cama:esp ? q.serv || null : null, prioridad:q.area === 'shock' ? 'critico' : 'estable', trauma:false,
        origen:'recibido', ingreso:new Date().toISOString(), historia_lista:false, plan:q.plan, estado:'activo', cirugia:RC.cirugia(q.dx) || null });   // operado de la guardia anterior: aquí es un paciente que se mantiene, no una cirugía de esta guardia
      log(p, `cargó del reporte a ${p.nombre}${p.diagnostico ? ' con ' + dxCorto(p) + ',' : ''} en ${lugar(p)}`); q.notas.forEach(t => crear('notas', p, { texto:'NOTA: ' + t }));
    });
    if (c.grupo && c.r.grupo.length) DB.update('guardias', S.guardia, { grupo_guardia:c.r.grupo.join('\n') });
    S.rc = null; S.pila = []; tab('salas'); toast(`${pl(l.length, 'paciente')} en la guardia`);
  },
};
const delReporte = p => DB.de('actividad', p.id).some(a => /^cargó del reporte/i.test(a.accion));
/* los que llegaron del reporte o de otra carpeta y nadie ha visto todavía en su cama */
function verif(){
  const pide = new Set(), ok = new Map(); for (const a of DB.m.actividad) if (a.guardia_id === S.guardia){ if (/^(cargó del reporte|trajo a )/i.test(a.accion)) pide.add(a.paciente_id); else if (/^verificó en cama/i.test(a.accion)) ok.set(a.paciente_id, a); }
  const l = activos().filter(p => pide.has(p.id)); return { falta:l.filter(p => !ok.has(p.id)), ya:l.filter(p => ok.has(p.id)), ok };
}
const cargarBtn = am => `<button class="btn ${am ? 'am' : 'sua'}" data-a="recibir">${ic('archivo')}Cargar reporte recibido</button>`;
function avisoVerif(){ const v = verif(); return v.falta.length ? `<button class="btn am rpt" data-a="verificar">${ic('ok')}<span>${v.falta.length} por verificar en cama<small>${v.ya.length} de ${v.ya.length + v.falta.length} verificados</small></span>${ic('der')}</button>` : ''; }

function vRecibir(){
  const c = S.rc || (S.rc = { txt:'', r:null, grupo:true });
  if (!c.r) return `<p class="gris" style="margin-bottom:12px">Copia en WhatsApp el reporte del grupo que entrega y pégalo aquí. Vas a revisar lo que se leyó antes de guardarlo.</p>
    <textarea class="i rep txt" style="margin-top:0" id="rc-t" data-rc="txt" aria-label="Reporte recibido" placeholder="Pega aquí el reporte completo">${esc(c.txt)}</textarea>
    <button class="btn am" data-a="rcLeer">Leer reporte</button><button class="btn sua" data-a="rcPegar">${ic('copiar')}Pegar lo copiado</button>`;
  const r = c.r, on = r.ps.filter(q => q.on).length, ops = r.ps.filter(q => q.op).length, salas = r.ps.filter(q => !['inter','cura','operado'].includes(q.sec)).length, grupos = [...new Set(r.ps.map(q => q.sec === '?' ? '?' + q.secN : q.sec))];
  const fila = q => { const n = r.ps.indexOf(q), esp = ['inter','cura'].includes(q.sec), f = [q.edad == null && !esp ? 'edad' : '', !esp && !q.dx.length ? 'diagnóstico' : '', esp && !q.serv ? 'servicio' : ''].filter(Boolean);
    return `<section class="panel p rc ${q.on ? '' : 'no'}" data-rcn="${n}"><label class="casilla"><input type="checkbox" data-rcon="${n}" ${q.on ? 'checked' : ''}><span>${esc(q.nombre)}<small>${esc([q.edad != null ? q.edad + ' años' : '', cap(q.serv)].filter(Boolean).join(', '))}</small></span></label>
      ${q.ya ? '<p class="falta">Ya hay un paciente con ese nombre en esta guardia</p>' : ''}${q.dx.length ? `<p class="dx">${esc(q.dx.join('\n'))}</p>` : ''}${q.plan.length ? `<p class="chico">Plan: ${esc(lista(q.plan.map(cap)))}</p>` : ''}${q.notas.map(x => `<p class="chico">Nota: ${esc(cap(x))}</p>`).join('')}${f.length ? `<p class="falta">No trae ${esc(lista(f))}</p>` : ''}
      ${q.on ? `<div class="chips normal">${[['M','Masculino'],['F','Femenino']].map(([k, t]) => `<button class="chip ${q.sexo === k ? 'on' : ''}" data-a="rcSexo" data-n="${n}" data-k="${k}">${t}</button>`).join('')}</div>${q.op || q.sec === '?' ? `<select class="i" data-rcarea="${n}" aria-label="Sala de ${esc(q.nombre)}"><option value="">¿En qué sala está?</option>${AREAS.map(a => `<option value="${a.id}" ${q.area === a.id ? 'selected' : ''}>${cap(a.n)}</option>`).join('')}</select>` : ''}` : ''}</section>`; };
  return `<section class="resu"><b>${on}</b><span>${on === 1 ? 'paciente' : 'pacientes'} para agregar</span><p>${r.total != null && r.total !== salas && r.total !== salas + ops ? `El reporte dice ${r.total} en total y en las salas leí ${salas}. Compáralo antes de guardar.` : 'Compara con el reporte. Lo que falte lo completas al verificar en cama.'}</p></section>
    ${r.raras.length ? `<section class="panel p" style="margin-top:14px"><h2>${ic('alerta')}<span>No entendí estas líneas</span></h2>${r.raras.map(x => `<p>${esc(x)}</p>`).join('')}</section>` : ''}
    ${grupos.map(g => { const l = r.ps.filter(q => (q.sec === '?' ? '?' + q.secN : q.sec) === g), z = g[0] === '?' || g === 'operado' ? null : areaDe(g); return `<h2 class="h">${g === 'operado' ? 'Operados: marca sólo a los que siguen en la emergencia' : z ? z.varios || cap(z.n) : esc(cap(g.slice(1)))}</h2>${l.map(fila).join('')}`; }).join('')}
    ${r.fuera.length ? `<h2 class="h">No se agregan</h2><section class="panel p">${r.fuera.map(q => `<p>${esc(q.nombre || 'Sin identificar')}<small class="gris" style="display:block">${esc(q.sec.slice(1))}</small></p>`).join('')}</section>` : ''}
    ${r.grupo.some(x => /:\s*\S/.test(x)) ? `<label class="casilla"><input type="checkbox" data-rcgrupo ${c.grupo ? 'checked' : ''}><span>Poner el grupo que recibe como el de esta guardia</span></label>` : ''}
    <button class="btn am" data-a="rcGuardar" ${on ? '' : 'disabled'}>Agregar ${pl(on, 'paciente')}</button><button class="btn sua" data-a="rcVolver">Corregir el texto</button>`;
}
function vVerificar(){
  const v = verif(), t = v.falta.length + v.ya.length, falta = p => [p.cama ? '' : 'cama', p.sexo ? '' : 'sexo', p.edad == null ? 'edad' : '', p.diagnostico ? '' : 'diagnóstico'].filter(Boolean);
  if (!t) return `<div class="vacio">${ic('ok')}<b>Nada por verificar</b>Aquí salen los pacientes que cargas del reporte o traes de otra guardia.</div>`;
  const f = (p, ok) => `<button class="pac" ${sen(p.area)} data-a="verPac" data-id="${p.id}"><span class="lug">${p.cama ? `<small>${/^\d+$/.test(p.cama) ? 'Cama' : ''}</small><b>${esc(p.cama)}</b>` : ic(areaDe(p.area).ic)}</span><span class="cu"><b class="nom">${esc(p.nombre)}</b><span class="gris">${esc(quien(p).toLowerCase())}</span><span class="dx">${esc(dxCorto(p) || 'SIN DIAGNÓSTICO')}</span>${ok ? `<small>${aut(ok.autor_id)}, ${fmtFH(ok.created_at)}</small>` : falta(p).length ? `<span class="falta">Falta: ${lista(falta(p))}</span>` : ''}</span></button>`;
  return `<div class="avance"><i style="width:${Math.round(v.ya.length / t * 100)}%"></i></div>${v.falta.length ? porSala(v.falta, p => f(p)) : `<div class="vacio">${ic('ok')}<b>Todos verificados</b>La guardia coincide con lo que hay en las camas.</div>`}${v.ya.length ? `<h2 class="h">Verificados</h2>${v.ya.map(p => f(p, v.ok.get(p.id))).join('')}` : ''}`;
}
function hojaVerif(){
  const c = S.vf, p = DB.get('pacientes', c.id), ch = (k, op) => `<div class="chips normal">${op.map(([v, t]) => `<button class="chip ${c[k] === v ? 'on' : ''}" data-a="vfSet" data-k="${k}" data-v="${v}">${t}</button>`).join('')}</div>`;
  hoja(`<h3>${esc(p.nombre)}</h3><p class="dx" style="margin-top:6px">${esc(p.diagnostico || 'SIN DIAGNÓSTICO')}</p>${planDe(p).length ? `<p class="chico gris">Plan: ${esc(lista(planDe(p).map(cap)))}</p>` : ''}
    <label class="f" for="vf-a">Sala</label><select class="i" id="vf-a" data-vf="area">${AREAS.map(a => `<option value="${a.id}" ${c.area === a.id ? 'selected' : ''}>${cap(a.n)}</option>`).join('')}</select>
    <div class="dos"><div><label class="f" for="vf-c">Cama</label><input class="i" id="vf-c" data-vf="cama" value="${esc(c.cama)}"></div><div><label class="f" for="vf-e">Edad</label><input class="i" id="vf-e" data-vf="edad" inputmode="numeric" maxlength="3" value="${esc(c.edad)}"></div></div>
    <span class="f">Sexo</span>${ch('sexo', [['M','Masculino'],['F','Femenino']])}<span class="f">Estado</span>${ch('prioridad', Object.entries(PRIORIDADES).map(([k, n]) => [k, cap(n)]))}
    <button class="btn am" data-a="vfOk">${ic('ok')}Verificado en cama</button><div class="dos" style="margin-top:12px"><button class="btn sua" data-a="vfFicha">Abrir ficha</button><button class="btn pel" data-a="vfNo">Ya no está</button></div>`);
}
const A_RECIBIR = {
  recibir:() => { if (!S.guardia) throw new ErrApp('Abre primero la guardia'); S.rc = null; ir('recibir'); },
  rcLeer:() => { const c = S.rc, r = RC.leer(c.txt); if (!r.ps.length) throw new ErrApp(c.txt.trim() ? 'No encontré pacientes en ese texto' : 'Pega primero el reporte'); c.r = r; pintar(); scrollTo(0, 0); },
  async rcPegar(){ let t = ''; try{ t = await navigator.clipboard.readText(); }catch(e){} if (!t) throw new ErrApp('Mantén presionado el cuadro y toca Pegar'); S.rc.txt = t; pintar(); },
  rcSexo:e => { const q = S.rc.r.ps[e.dataset.n], k = e.dataset.k; q.sexo = q.sexo === k ? '' : k; repForm(); }, rcGuardar:() => RC.guardar(), rcVolver:() => { S.rc.r = null; pintar(); scrollTo(0, 0); },
  verificar:() => ir('verificar'),
  verPac:e => { const p = DB.get('pacientes', e.dataset.id); S.vf = { id:p.id, area:p.area, cama:p.cama || '', edad:p.edad == null ? '' : p.edad, sexo:p.sexo || '', prioridad:p.prioridad }; hojaVerif(); },
  vfSet:e => { S.vf[e.dataset.k] = e.dataset.v; hojaVerif(); }, vfFicha:() => { const id = S.vf.id; cerrarHoja(); ir('paciente', { pid:id }); }, vfNo:() => { const id = S.vf.id; cerrarHoja(); ir('paciente', { pid:id }); A.situacion(); },
  vfOk:() => {
    const c = S.vf, p = DB.get('pacientes', c.id), t = String(c.edad).trim(), edad = t === '' ? null : parseInt(t, 10); if (edad != null && !(edad >= 0 && edad <= 130)) throw new ErrApp('Revisa la edad');
    const x = { area:c.area, cama:U(c.cama) || null, edad, sexo:c.sexo || null, prioridad:c.prioridad }, N = { edad:'edad', sexo:'sexo', prioridad:'estado' }, de = lugar(p), k = Object.keys(x).filter(y => (p[y] == null ? null : p[y]) !== x[y]);
    if (k.length) DB.update('pacientes', p.id, Object.fromEntries(k.map(y => [y, x[y]]))); const d = k.filter(y => N[y]).map(y => N[y]);
    log(p, `verificó en cama a ${p.nombre}: ${lugar(p)}${k.includes('area') ? ` (estaba anotado en ${de})` : ''}${d.length ? `. Completó ${lista(d)}` : ''}`); cerrarHoja(); repintar(); toast(`${p.nombre}: verificado`);
  },
};
document.addEventListener('input', e => { const d = e.target.dataset; if (d.rc) S.rc.txt = e.target.value; if (d.vf) S.vf[d.vf] = e.target.value; });
document.addEventListener('change', e => { const t = e.target, d = t.dataset; if ('rcon' in d){ S.rc.r.ps[d.rcon].on = t.checked; repForm(); } if ('rcarea' in d) S.rc.r.ps[d.rcarea].area = t.value; if ('rcgrupo' in d) S.rc.grupo = t.checked; });
