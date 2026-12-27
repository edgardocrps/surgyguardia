'use strict';
/* Días de hospitalización, postoperatorio y antibiótico; signos vitales y balance hídrico (el mismo de SurgyDocs C).
   Cada registro es una fila de "estudios" con valores._r, así se comparte con el equipo sin cambiar la base de datos.
   ests() las oculta: no son estudios ni pendientes. */
const REG = { sv:'SIGNOS VITALES', bh:'BALANCE HÍDRICO', fe:'FECHAS', ab:'ANTIBIÓTICO' };
const esReg = e => !!(e.valores && e.valores._r);
const tReg = e => +new Date(e.hora || e.listo_at || e.created_at);
const regs = (pid, r) => DB.de('estudios', pid).filter(e => esReg(e) && e.valores._r === r).sort((a, b) => tReg(a) - tReg(b));
function guardarReg(p, r, v, hora, id){
  const valores = { _r:r, ...v }, x = { valores, hora:hora || null };
  if (id && DB.get('estudios', id)) return DB.update('estudios', id, x);
  return crear('estudios', p, { tipo:'otro', descripcion:REG[r], estado:'listo', resultado:null, listo_por:S.me.id, listo_at:new Date().toISOString(), ...x });
}
/* "1.500" son mil quinientos; "1,5" es uno y medio. NaN si no se entiende, null si está vacío */
function numR(t){ t = String(t == null ? '' : t).trim(); if (!t) return null; if (/^\d{1,3}([.,]\d{3})+$/.test(t)) return +t.replace(/[.,]/g, ''); return /^\d+([.,]\d+)?$/.test(t) ? +t.replace(',', '.') : NaN; }
const decR = t => { t = String(t == null ? '' : t).trim(); return !t ? null : /^-?\d+([.,]\d+)?$/.test(t) ? +t.replace(',', '.') : NaN; };
const coma = x => String(x).replace('.', ',');
const inpR = (id, n, u, v, x = '') => `<label class="cr" for="${id}"><span>${n}${u ? ` <small>${u}</small>` : ''}</span><input class="i" id="${id}" inputmode="decimal" autocomplete="off" value="${esc(v == null ? '' : coma(v))}" ${x}></label>`;

/* ---------------- días ---------------- */
/* en una guardia pasada, o si ya egresó, los días quedan contados hasta ese momento */
function momento(p){
  const g = DB.get('guardias', p.guardia_id), l = [Date.now()];
  if (g){ const s = aFecha(g.fecha); s.setDate(s.getDate() + 1); s.setMinutes(minG(g.fecha)); l.push(+s); }
  if (p.egreso_at && !enCama(p)) l.push(+new Date(p.egreso_at));
  return new Date(Math.min(...l));
}
const fechasReg = p => regs(p.id, 'fe').reduce((o, e) => Object.assign(o, e.valores), {});
/* del paciente que llegó de otra guardia sólo se sabe cuándo se recibió, no cuándo ingresó: hay que anotarlo */
const ingDe = p => p.origen === 'nuevo' ? paraInput(p.ingreso) : fechasReg(p).ing || '';
const cxPropia = p => !!p.operado_at && !(p.estado === 'activo' && p.origen === 'nuevo');
const cxDe = p => cxPropia(p) ? paraInput(p.operado_at) : fechasReg(p).cx || '';
const pareceOperado = p => /\bPOST\s*-?\s*OPERATORIO|\bPOSTQUIR/.test(p.diagnostico || '') || !!p.cirugia && p.origen === 'recibido';
/* { h: horas completas (si se sabe la hora), d: días de calendario } */
function lapso(ini, ref){
  if (!ini) return null; const h = ini.length > 10 ? Math.floor((ref - new Date(ini)) / 36e5) : null, d = Math.round((aFecha(isoLocal(ref)) - aFecha(ini.slice(0, 10))) / 864e5);
  return d < 0 || h != null && h < 0 ? null : { h, d };
}
const ordinal = n => n + ([11, 12].includes(n % 100) ? 'VO' : ['MO','ER','DO','ER','TO','TO','TO','MO','VO','NO'][n % 10]);
const horasT = h => h === 0 ? 'MENOS DE 1 HORA' : h === 1 ? '1 HORA' : `${h} HORAS`;
const diasT = d => `${d} ${d === 1 ? 'DÍA' : 'DÍAS'}`;
const hospT = p => { const x = lapso(ingDe(p), momento(p)); return !x ? '' : x.h != null && x.h < 24 ? horasT(x.h) : diasT(x.d); };
const poT = p => { const x = lapso(cxDe(p), momento(p)); return !x ? '' : x.h != null && x.h < 24 ? horasT(x.h) : x.d === 0 ? 'INMEDIATO' : `${ordinal(x.d)} DÍA`; };
/* igual que en SurgyDocs C: el día de la primera dosis es el 1ER día, con la misma cuenta que los días de hospitalización */
function abT(p, v){ const m = momento(p), fin = v.fin && v.fin < isoLocal(m) ? v.fin : ''; if (fin || v.fin){ const x = lapso(v.ini, aFecha(v.fin)); return x ? `${diasT(Math.max(1, x.d))}, SUSPENDIDO` : ''; } const x = lapso(v.ini, m); return x ? `${ordinal(Math.max(1, x.d))} DÍA` : ''; }
const diasCorto = p => { const h = lapso(ingDe(p), momento(p)), o = poT(p); return [h && h.d >= 1 && !(h.h != null && h.h < 24) ? `${diasT(h.d)} DE HOSPITALIZACIÓN` : '', o && (o === 'INMEDIATO' ? 'POSTOPERATORIO INMEDIATO' : `${o} DE POSTOPERATORIO`)].filter(Boolean).map(x => x.toLowerCase()).join(', '); };
const verF = f => f ? fmtF(f.slice(0, 10)) + (f.length > 10 ? ` ${fmtHora(f)}` : '') : '';
function pnDias(p){
  const i = ingDe(p), c = cxDe(p), ab = regs(p.id, 'ab'), fila = (n, val, sub, a) => `<button class="fila dr" ${a}><span>${n}${sub ? `<small>${esc(sub)}</small>` : ''}</span><b class="${val ? '' : 'pon'}">${esc(val ? cap(val) : 'Anotar fecha')}</b></button>`;
  return `<section class="panel p dias"><h2>${ic('reloj')}<span>Días</span><button class="mini" data-a="abNuevo">${ic('mas')}Antibiótico</button></h2>
    ${fila('Hospitalización', hospT(p), i && `Desde ${verF(i)}`, 'data-a="fechas"')}${c || pareceOperado(p) ? fila('Postoperatorio', poT(p), c && `Cirugía ${verF(c)}`, 'data-a="fechas"') : ''}
    ${ab.map(e => fila(esc(cap(e.valores.n)), abT(p, e.valores), `Desde ${fmtF(e.valores.ini)}${e.valores.fin ? `, hasta ${fmtF(e.valores.fin)}` : ''}`, `data-a="abEditar" data-id="${e.id}"`)).join('')}</section>`;
}
function hojaFechas(){
  const p = P(), f = (id, n, v) => `<span class="f">${n}</span><div class="dos" style="margin-top:0"><input class="i" type="date" id="${id}" max="${hoyISO()}" value="${v.slice(0, 10)}" aria-label="${n}: fecha"><input class="i" type="time" id="${id}h" value="${v.slice(11, 16)}" aria-label="${n}: hora"></div>`;
  hoja(`<h3>Fechas de ${esc(p.nombre)}</h3>${f('fe-i', 'Ingreso al hospital', ingDe(p))}${f('fe-c', 'Cirugía (vacío si no se ha operado)', cxDe(p))}<p class="chico gris" style="margin-top:10px">Si no sabes la hora, déjala vacía. Los días se cuentan solos.</p><button class="btn am" data-a="guardarFechas">Guardar</button>`);
}
function guardarFechas(){
  const p = P(), lee = id => valor(id) ? valor(id) + (valor(id + 'h') ? 'T' + valor(id + 'h') : '') : '', i = lee('fe-i'), c = lee('fe-c'), i0 = ingDe(p), c0 = cxDe(p);
  for (const [x, n] of [[i, 'del ingreso'], [c, 'de la cirugía']]) if (x && new Date(x.length > 10 ? x : x + 'T00:00') > new Date()) throw new ErrApp(`La fecha ${n} todavía no llega`);
  if (i && c && c.slice(0, 10) < i.slice(0, 10)) throw new ErrApp('La cirugía no puede ser antes del ingreso');
  if (p.origen === 'nuevo' && !i || p.estado === 'operado' && !c) throw new ErrApp('Esa fecha no puede quedar vacía');
  const v = { ...fechasReg(p) }, hizo = []; let reg = false;
  if (i !== i0){ hizo.push(`ingreso ${verF(i) || 'sin fecha'}`); if (p.origen === 'nuevo') DB.update('pacientes', p.id, { ingreso:new Date(i.length > 10 ? i : `${i}T${i0.slice(11, 16)}`).toISOString() }); else { v.ing = i; reg = true; } }
  if (c !== c0){ hizo.push(`cirugía ${verF(c) || 'sin fecha'}`); if (cxPropia(p)) DB.update('pacientes', p.id, { operado_at:c ? new Date(c.length > 10 ? c : `${c}T${c0.slice(11, 16)}`).toISOString() : null }); else { v.cx = c; reg = true; } }
  if (reg){ const l = regs(p.id, 'fe'), u = l[l.length - 1]; delete v._r; guardarReg(p, 'fe', v, null, u && u.id); }
  if (hizo.length) log(p, 'anotó fechas: ' + lista(hizo)); cerrarHoja(); repintar();
}
const ANTIBIOTICOS = ['CEFTRIAXONA','METRONIDAZOL','CIPROFLOXACINA','PIPERACILINA/TAZOBACTAM','AMPICILINA/SULBACTAM','MEROPENEM','VANCOMICINA'];
function hojaAb(id){
  const e = id && DB.get('estudios', id), v = e ? e.valores : { n:'', ini:hoyISO(), fin:'' }; S.rg = id || null;
  hoja(`<h3>${e ? esc(cap(v.n)) : 'Antibiótico'}</h3><label class="f" for="ab-n">Antibiótico</label>${e ? '' : `<div class="chips normal" style="margin-bottom:8px">${ANTIBIOTICOS.map(x => `<button class="chip" data-a="abElegir" data-d="${x}">${cap(x)}</button>`).join('')}</div>`}<input class="i" id="ab-n" autocomplete="off" placeholder="Otro" value="${esc(v.n)}">
    <label class="f" for="ab-i">Fecha de la primera dosis</label><input class="i" type="date" id="ab-i" max="${hoyISO()}" value="${v.ini}">${e ? `<label class="f" for="ab-f">Suspendido el (vacío si continúa)</label><input class="i" type="date" id="ab-f" max="${hoyISO()}" value="${v.fin || ''}">` : ''}
    <button class="btn am" data-a="guardarAb">Guardar</button>${e ? `<button class="btn pel" data-a="borrarReg" data-id="${id}">${ic('borrar')}Quitar</button>` : ''}`);
}
function guardarAb(){
  const p = P(), n = U(valor('ab-n')), ini = valor('ab-i'), fin = valor('ab-f'), id = S.rg; if (!n) throw new ErrApp('Elige o escribe el antibiótico'); if (!ini) throw new ErrApp('Anota la fecha de la primera dosis');
  if (ini > hoyISO() || fin > hoyISO()) throw new ErrApp('Esa fecha todavía no llega'); if (fin && fin < ini) throw new ErrApp('No se puede suspender antes de la primera dosis');
  if (!id && regs(p.id, 'ab').some(e => e.valores.n === n && !e.valores.fin)) throw new ErrApp(`${cap(n)} ya está anotado`);
  guardarReg(p, 'ab', { n, ini, fin }, null, id); log(p, `${id ? 'corrigió' : 'anotó'} antibiótico: ${n} desde ${fmtF(ini)}${fin ? `, suspendido ${fmtF(fin)}` : ''}`); cerrarHoja(); repintar();
}

/* ---------------- signos vitales ---------------- */
/* clave, nombre, unidad, mínimo y máximo que se aceptan (sólo para atajar errores al escribir) */
const SV = [['FC','FC','LPM',10,300], ['FR','FR','RPM',2,99], ['SAT','SATO2','%',20,100], ['GLI','GLICEMIA','MG/DL',5,1500], ['PVC','PVC','CMH2O',-10,50]];
const taT = v => v.TAS ? `${v.TAS}/${v.TAD}` : '';
const svLista = v => [v.TAS && ['TA', taT(v), 'MMHG']].concat(SV.map(([k, n, u]) => v[k] != null && v[k] !== '' && [n, coma(v[k]), u])).filter(Boolean);
const svTxt = v => svLista(v).map(([n, x, u]) => `${n}: ${x}${u === '%' ? '%' : ' ' + u}`).join('; ');
const esDiabetico = p => /DIAB[EÉ]T|\bDM\s*(I{1,2}|[12]|TIPO)?\b/.test(`${p.diagnostico || ''} ${p.antecedentes || ''}`);
function pnSignos(p){
  const l = regs(p.id, 'sv').reverse(), u = l[0], v = u && u.valores, mas = l.slice(1), ver = vista().sv ? mas : mas.slice(0, 5), col = [['TA','TA']].concat(SV.map(([k, n]) => [k, n === 'GLICEMIA' ? 'GLIC' : n])).filter(([k]) => ver.some(e => k === 'TA' ? e.valores.TAS : e.valores[k] != null));
  return `<section class="panel p"><h2>${ic('pulso')}<span>Signos vitales</span><button class="mini" data-a="svNuevo">${ic('mas')}Agregar</button></h2>${u ? `<button class="ult" data-a="svEditar" data-id="${u.id}"><span class="vals">${svLista(v).map(([n, x, un]) => `<span><small>${n}</small><b>${x}</b><small>${un.replace('CMH2O', 'cmH2O').replace('MMHG', 'mmHg').replace('MG/DL', 'mg/dl').replace('LPM', 'lpm').replace('RPM', 'rpm')}</small></span>`).join('')}</span><small>${fmtFH(u.hora)}, ${aut(u.listo_por)}</small></button>` : '<p class="gris">Nada anotado.</p>'}
    ${mas.length ? `<div class="tsv"><table><tr><th>Anteriores</th>${col.map(([, n]) => `<th>${n}</th>`).join('')}</tr>${ver.map(e => `<tr data-a="svEditar" data-id="${e.id}"><td><button>${fmtFH(e.hora)}</button></td>${col.map(([k]) => `<td>${k === 'TA' ? taT(e.valores) : e.valores[k] == null ? '' : coma(e.valores[k])}</td>`).join('')}</tr>`).join('')}</table></div>${mas.length > 5 ? `<button class="mini" data-a="svTodos">${vista().sv ? 'Ver menos' : `Ver los ${mas.length} anteriores`}</button>` : ''}` : ''}</section>`;
}
function hojaSv(id){
  const p = P(), e = id && DB.get('estudios', id), v = e ? e.valores : {}, l = regs(p.id, 'sv'), u = l.length ? l[l.length - 1].valores : {}, dm = e ? v.GLI != null : esDiabetico(p) || u.GLI != null, vc = e ? v.PVC != null : u.PVC != null; S.rg = id || null;
  hoja(`<h3>Signos vitales</h3><p class="gris">${esc(p.nombre)}</p><span class="f">Tensión arterial <small class="min">mmHg</small></span><div class="tax"><input class="i" id="sv-TAS" inputmode="numeric" autocomplete="off" placeholder="120" aria-label="Sistólica" value="${v.TAS || ''}"><b>/</b><input class="i" id="sv-TAD" inputmode="numeric" autocomplete="off" placeholder="80" aria-label="Diastólica" value="${v.TAD || ''}"></div>
    <div class="g2">${inpR('sv-FC', 'Frecuencia cardíaca', 'lpm', v.FC)}${inpR('sv-FR', 'Frecuencia respiratoria', 'rpm', v.FR)}${inpR('sv-SAT', 'Saturación', '%', v.SAT)}</div>
    <label class="casilla"><input type="checkbox" data-ver="sv-dm" ${dm ? 'checked' : ''}><span>Es diabético</span></label><div id="sv-dm" ${dm ? '' : 'hidden'}>${inpR('sv-GLI', 'Glicemia capilar', 'mg/dl', v.GLI)}</div>
    <label class="casilla"><input type="checkbox" data-ver="sv-vc" ${vc ? 'checked' : ''}><span>Tiene vía central</span></label><div id="sv-vc" ${vc ? '' : 'hidden'}>${inpR('sv-PVC', 'Presión venosa central', 'cmH2O', v.PVC)}</div>
    <label class="f" for="sv-h">Hora en que se tomaron</label><input class="i" type="datetime-local" id="sv-h" value="${paraInput(e ? e.hora : Date.now())}"><button class="btn am" data-a="guardarSv">Guardar</button>${e ? `<button class="btn pel" data-a="borrarReg" data-id="${id}">${ic('borrar')}Quitar</button>` : ''}`);
}
const horaReg = id => { const h = new Date(valor(id)); if (isNaN(h)) throw new ErrApp('Anota la hora'); if (h - Date.now() > 6e4) throw new ErrApp('Esa hora todavía no llega'); return h.toISOString(); };
function guardarSv(){
  const p = P(), v = {}, s = decR(valor('sv-TAS')), d = decR(valor('sv-TAD'));
  if (s != null || d != null){ if (s == null || d == null) throw new ErrApp('Completa la tensión: sistólica y diastólica'); if (!(s >= 20 && s <= 320 && d >= 0 && d < s)) throw new ErrApp('Revisa la tensión arterial'); v.TAS = s; v.TAD = d; }
  for (const [k, n,, a, b] of SV){ const caja = { GLI:'sv-dm', PVC:'sv-vc' }[k]; if (caja && $('#' + caja).hidden) continue; const x = decR(valor('sv-' + k)); if (x == null) continue; if (!(x >= a && x <= b)) throw new ErrApp(`Revisa ${n}: ${valor('sv-' + k)}`); v[k] = x; }
  if (!Object.keys(v).length) throw new ErrApp('Anota al menos un signo'); const h = horaReg('sv-h'), id = S.rg;
  guardarReg(p, 'sv', v, h, id); log(p, `${id ? 'corrigió' : 'anotó'} signos vitales: ${svTxt(v)}`); cerrarHoja(); repintar();
}

/* ---------------- balance hídrico: mismos renglones y cuentas que SurgyDocs C (Balance.kt) ---------------- */
const BAL_IN = [['oral','VÍA ORAL'], ['parenteral','SOLUCIONES PARENTERALES'], ['meds','MEDICAMENTOS Y DILUCIONES'], ['sangre','HEMODERIVADOS'], ['nutricion','NUTRICIÓN (NPT / ENTERAL)'], ['otros_in','OTROS INGRESOS']];
const BAL_OUT = [['diuresis','VOLUMEN URINARIO (ORINA)'], ['evac','EVACUACIONES LÍQUIDAS'], ['vomitos','VÓMITOS / SONDA NG'], ['drenajes','DRENAJES'], ['otros_out','OTROS EGRESOS']];
const milesT = x => { const n = Math.round(x); return (n < 0 ? '-' : '') + String(Math.abs(n)).replace(/\B(?=(\d{3})+$)/g, '.'); };
const decT = (x, d) => coma((Math.round(x * 10 ** d + 1e-9) / 10 ** d).toFixed(d).replace(/\.?0+$/, ''));
const balTot = v => { const s = l => l.reduce((n, [k]) => n + (v[k] || 0), 0), i = s(BAL_IN), o = s(BAL_OUT); return { i, o, b:i - o }; };
const signoB = b => `${b > 0 ? '+' : ''}${milesT(b)} CC`;
function balLineas(v){
  const { i, o, b } = balTot(v), l = [`INGRESOS: ${milesT(i)} CC`, `ELIMINADOS: ${milesT(o)} CC`, `BALANCE HÍDRICO: ${signoB(b)}`];
  if (v.diuresis == null) return l.concat('VOLUMEN URINARIO: ESCRIBE LA ORINA DEL PERÍODO PARA CALCULAR LA DIURESIS HORARIA Y EL GASTO URINARIO');
  const dh = v.diuresis / v.horas; return l.concat(`VOLUMEN URINARIO: ${milesT(v.diuresis)} CC`, `DIURESIS HORARIA (DH): ${decT(dh, 1)} CC/HORA`, v.peso ? `GASTO URINARIO (GU): ${decT(dh / v.peso, 2)} CC/HORA/KG` : 'GASTO URINARIO (GU): ESCRIBE EL PESO');
}
const balVer = v => `<dl class="bal">${balLineas(v).map(x => { const [a, b] = x.split(': '), t = cap(a).replace('(dh)', '(DH)').replace('(gu)', '(GU)'); return `<dt>${esc(t)}</dt><dd class="${/^ESCRIBE/.test(b) ? 'esc' : ''}">${esc(/^ESCRIBE/.test(b) ? (/ORINA/.test(b) ? 'Falta la orina' : 'Falta el peso') : b.replace('CC/HORA/KG', 'cc/hora/kg').replace('CC/HORA', 'cc/hora').replace('CC', 'cc'))}</dd>`; }).join('')}</dl>`;
const balTxt = (p, e) => [`*BALANCE HÍDRICO DE ${e.valores.horas ? coma(e.valores.horas) : 24} HORAS*`, `${p.nombre}${p.edad != null ? `, ${p.edad} AÑOS` : ''}`, `HASTA: ${fmtFH(e.hora)}`, ...balLineas(e.valores).filter(x => !/: ESCRIBE/.test(x))].join('\n');
function pnBalance(p){
  const l = regs(p.id, 'bh').reverse(), u = l[0], per = e => `${coma(e.valores.horas)} horas, hasta ${fmtFH(e.hora)}`;
  return `<section class="panel p"><h2>${ic('gota')}<span>Balance hídrico</span><button class="mini" data-a="bhNuevo">${ic('mas')}Agregar</button></h2>${u ? `<button class="ult" data-a="bhEditar" data-id="${u.id}">${balVer(u.valores)}<small>${per(u)}, ${aut(u.listo_por)}</small></button><button class="btn sua" data-a="bhCopiar" data-id="${u.id}">${ic('copiar')}Copiar balance</button>${l.slice(1, vista().bh ? 99 : 5).map(e => `<button class="fila dr" data-a="bhEditar" data-id="${e.id}"><span>${fmtFH(e.hora)}<small>${coma(e.valores.horas)} horas</small></span><b>${signoB(balTot(e.valores).b).toLowerCase()}</b></button>`).join('')}${l.length > 5 ? `<button class="mini" data-a="bhTodos">${vista().bh ? 'Ver menos' : `Ver los ${l.length}`}</button>` : ''}` : '<p class="gris">Nada anotado.</p>'}</section>`;
}
function hojaBh(id){
  const p = P(), e = id && DB.get('estudios', id), l = regs(p.id, 'bh'), u = l.length ? l[l.length - 1].valores : {}, v = e ? e.valores : { horas:24, peso:u.peso }; S.rg = id || null;
  const g = q => `<div class="g2">${q.map(([k, n]) => inpR('bh-' + k, cap(n).replace('npt', 'NPT').replace('sonda ng', 'sonda NG'), 'ml', v[k], 'data-bh')).join('')}</div>`;
  hoja(`<h3>Balance hídrico</h3><p class="gris">${esc(p.nombre)}</p><span class="f">Horas del balance</span><div class="chips normal" style="margin-bottom:8px">${[6, 8, 12, 24].map(h => `<button class="chip ${+v.horas === h ? 'on' : ''}" data-a="bhHoras" data-h="${h}">${h} h</button>`).join('')}</div><div class="g2">${inpR('bh-horas', 'Horas', '', v.horas, 'data-bh')}${inpR('bh-peso', 'Peso', 'kg', v.peso, 'data-bh')}</div>
    <h2 class="h">Ingresos</h2>${g(BAL_IN)}<h2 class="h">Eliminados</h2>${g(BAL_OUT)}<h2 class="h">Resultado</h2><div class="panel p" id="bh-r"></div>
    <label class="f" for="bh-h">Hasta qué hora</label><input class="i" type="datetime-local" id="bh-h" value="${paraInput(e ? e.hora : Date.now())}"><button class="btn am" data-a="guardarBh">Guardar</button>${e ? `<button class="btn pel" data-a="borrarReg" data-id="${id}">${ic('borrar')}Quitar</button>` : ''}`); verBh();
}
function leerBh(){
  const v = {}, mal = []; for (const [k, n] of BAL_IN.concat(BAL_OUT)){ const x = numR(valor('bh-' + k)); if (x == null) continue; if (isNaN(x)) mal.push(cap(n)); else v[k] = x; }
  const h = decR(valor('bh-horas')), kg = decR(valor('bh-peso')); if (h != null && !(h > 0 && h <= 168)) mal.push('Horas'); if (kg != null && !(kg >= 0.3 && kg <= 400)) mal.push('Peso'); v.horas = h > 0 ? h : 24; if (kg > 0) v.peso = kg; return { v, mal };
}
function verBh(){ const c = $('#bh-r'); if (!c) return; const { v, mal } = leerBh(); c.innerHTML = mal.length ? `<p class="falta">Revisa: ${esc(lista(mal))}</p>` : balVer(v); document.querySelectorAll('[data-a=bhHoras]').forEach(b => b.classList.toggle('on', +b.dataset.h === v.horas)); }
function guardarBh(){
  const p = P(), { v, mal } = leerBh(), id = S.rg; if (mal.length) throw new ErrApp(`Revisa: ${lista(mal)}`); if (!BAL_IN.concat(BAL_OUT).some(([k]) => v[k] != null)) throw new ErrApp('Anota al menos una cantidad');
  const h = horaReg('bh-h'); guardarReg(p, 'bh', v, h, id); log(p, `${id ? 'corrigió' : 'anotó'} balance hídrico de ${coma(v.horas)} horas: ${signoB(balTot(v).b)}`); cerrarHoja(); repintar();
}

/* lo que se agrega al resumen del paciente (entrega y SurgyDocs): días, tratamiento y lo último de las 24 horas */
function lineasControl(p){
  if (esEsp(p)) return []; const h = hospT(p), o = poT(p), ab = regs(p.id, 'ab').filter(e => !e.valores.fin), m = +momento(p), ult = r => regs(p.id, r).filter(e => m - tReg(e) < 864e5).pop(), s = ult('sv'), b = ult('bh');
  return [h && `${h} DE EVOLUCIÓN INTRAHOSPITALARIA`, o && (o === 'INMEDIATO' ? 'POSTOPERATORIO INMEDIATO' : `${o} DE POSTOPERATORIO`), ab.length && `ANTIBIÓTICOS: ${ab.map(e => `${e.valores.n} (${abT(p, e.valores)})`).join(' + ')}`, s && `SIGNOS VITALES (${fmtFH(s.hora)}): ${svTxt(s.valores)}`,
    b && `BALANCE HÍDRICO (${coma(b.valores.horas)} HORAS): ${signoB(balTot(b.valores).b)}${b.valores.diuresis != null ? `; DH: ${decT(b.valores.diuresis / b.valores.horas, 1)} CC/HORA${b.valores.peso ? `; GU: ${decT(b.valores.diuresis / b.valores.horas / b.valores.peso, 2)} CC/HORA/KG` : ''}` : ''}`].filter(Boolean);
}
/* todo lo anotado, para el respaldo de la guardia */
const controlTodo = p => regs(p.id, 'sv').map(e => `SIGNOS VITALES, ${fmtFH(e.hora)}: ${svTxt(e.valores)}`).concat(regs(p.id, 'bh').map(e => `${balTxt(p, e).replace(/\*/g, '').split('\n').filter((_, i) => i !== 1).join(', ')}`), regs(p.id, 'ab').map(e => `ANTIBIÓTICO: ${e.valores.n}, DESDE ${fmtF(e.valores.ini)}${e.valores.fin ? `, HASTA ${fmtF(e.valores.fin)}` : ''}`)).join('\n');

const A_CONTROL = {
  fechas:hojaFechas, guardarFechas, abNuevo:() => hojaAb(), abEditar:e => hojaAb(e.dataset.id), abElegir:e => { $('#ab-n').value = e.dataset.d; document.querySelectorAll('[data-a=abElegir]').forEach(b => b.classList.toggle('on', b === e)); }, guardarAb,
  svNuevo:() => hojaSv(), svEditar:e => hojaSv(e.dataset.id), guardarSv, svTodos:() => { vista().sv = !vista().sv; repintar(); },
  bhNuevo:() => hojaBh(), bhEditar:e => hojaBh(e.dataset.id), guardarBh, bhTodos:() => { vista().bh = !vista().bh; repintar(); }, bhHoras:e => { $('#bh-horas').value = e.dataset.h; verBh(); }, bhCopiar:e => copiar(balTxt(P(), DB.get('estudios', e.dataset.id)), 'Balance copiado'),
  async borrarReg(e){ const x = DB.get('estudios', e.dataset.id), p = P(), n = x.valores._r === 'ab' ? x.valores.n : x.descripcion; if (!await preguntar(`¿Quitar <b>${esc(n)}</b>${x.hora ? ` del ${fmtFH(x.hora)}` : ''}?`, 'Quitar', true)) return; DB.remove('estudios', x.id); log(p, `quitó ${n}${x.hora ? ` del ${fmtFH(x.hora)}` : ''}`); cerrarHoja(); repintar(); },
};
document.addEventListener('input', e => { if ('bh' in e.target.dataset) verBh(); });
document.addEventListener('change', e => { const k = e.target.dataset.ver; if (k){ const c = $('#' + k); c.hidden = !e.target.checked; if (e.target.checked) c.querySelector('input').focus(); } });
