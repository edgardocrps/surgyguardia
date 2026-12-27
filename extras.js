'use strict';
/* Buscador, turno quirúrgico, resumen del mes, respaldo de fotos y avisos de pendientes */

/* ---------------- buscar en todas las guardias del grupo ---------------- */
const persClave = p => p.cedula ? 'C' + p.cedula.replace(/\D/g, '') : p.nombre === 'Sin identificar' ? p.id : RC.clave(p.nombre);
function buscar(t){
  const q = norm(t).trim().split(/\s+/).filter(Boolean); if (!q.length || q.join('').length < 2) return null;
  const gs = new Map(guardiasGrupo().map(g => [g.id, g])), m = new Map();
  for (const p of DB.m.pacientes){ const g = gs.get(p.guardia_id); if (!g) continue; const x = norm([p.nombre, p.cedula, p.diagnostico, p.cirugia].filter(Boolean).join(' ')); if (!q.every(w => x.includes(w))) continue; const k = persClave(p); if (!m.has(k)) m.set(k, []); m.get(k).push([p, g]); }
  return [...m.values()].map(l => l.sort((a, b) => a[1].fecha < b[1].fecha ? 1 : -1)).sort((a, b) => a[0][1].fecha < b[0][1].fecha ? 1 : -1);
}
function resBuscar(){
  const l = buscar(S.bq || ''); if (!l) return `<div class="vacio">${ic('lupa')}<b>Busca en todas las guardias</b>Escribe el nombre, la cédula, el diagnóstico o la cirugía.</div>`;
  if (!l.length) return `<div class="vacio">${ic('lupa')}<b>Sin resultados</b>No hay pacientes con esos datos en las guardias de tu grupo.</div>`;
  return `<p class="gris" style="margin:12px 0">${pl(l.length, 'paciente')}${l.length > 40 ? '. Se muestran los primeros 40' : ''}</p>` + l.slice(0, 40).map(v => { const p = v[0][0]; return `<section class="panel p hall"><h2><span>${esc(p.nombre)}<small>${esc([quien(p).toLowerCase(), p.cedula && 'cédula ' + p.cedula].filter(Boolean).join(', '))}</small></span></h2>${v.map(([x, g]) => `<button class="fila" data-a="paciente" data-id="${x.id}"><span>${cap(tituloG(g.fecha))}/${g.fecha.slice(0, 4)}<small>${esc(dxCorto(x) || 'Sin diagnóstico')}</small><small>${esc(x.estado === 'activo' ? cap(areaDe(x.area).n) : cap(situacion(x)))}</small></span>${ic('der')}</button>`).join('')}</section>`; }).join('');
}
const vBuscar = () => `<input class="i" id="bq" type="search" data-bq autocomplete="off" enterkeyhint="search" placeholder="Nombre, cédula, diagnóstico o cirugía" aria-label="Buscar paciente" value="${esc(S.bq || '')}"><div id="bres">${resBuscar()}</div>`;

/* ---------------- turno quirúrgico ---------------- */
/* El orden va dentro del plan como "TURNO Nº 2" (planDe lo oculta): así lo ve todo el equipo */
const nTurno = p => { const x = (Array.isArray(p.plan) ? p.plan : []).find(y => RE_TURNO.test(y)); return x ? +x.match(/\d+/)[0] : 999; };
const enTurno = () => pacs().filter(p => p.estado === 'activo' && planDe(p).includes(TURNO)).sort((a, b) => nTurno(a) - nTurno(b) || orden(a, b));
const PREOP = [['CONSENTIMIENTO INFORMADO','Consentimiento', 'otro', 1], ['AYUNO','Ayuno', 'otro', 1], ['VALORACIÓN POR CARDIOLOGÍA','Valoración cardiovascular', 'val'], ['VALORACIÓN POR ANESTESIOLOGÍA','Anestesiología', 'val'], ['SANGRE CRUZADA','Sangre cruzada', 'otro']];
const PREOP_SOLO = ['CONSENTIMIENTO INFORMADO','AYUNO','SANGRE CRUZADA'];   // no son plan médico: no van al reporte
function preop(p){
  const l = ests(p.id), lab = l.filter(e => e.tipo === 'lab'), lp = lab.filter(e => e.estado === 'pendiente');
  return [{ n:'Laboratorios', e:lp.length || !lab.length ? 'pendiente' : 'listo', det:lp.length ? lista(lp.map(e => oracion(e.descripcion, false))) : '' }, { n:'Historia', e:p.historia_lista ? 'listo' : 'pendiente' }]
    .concat(PREOP.map(([d, n, tipo, fijo]) => { const x = l.filter(e => e.descripcion === d).pop(); return { d, n, tipo, fijo, x, e:x ? x.estado : fijo ? 'pendiente' : '' }; }));
}
const faltaTurno = p => preop(p).filter(x => x.e === 'pendiente').map(x => x.n.toLowerCase() + (x.det ? `: ${x.det}` : ''));
function ponerOrden(l){ l.forEach((p, i) => { if (nTurno(p) !== i + 1) DB.update('pacientes', p.id, { plan:planDe(p).concat(`TURNO Nº ${i + 1}`) }); }); }
function vTurno(){
  const l = enTurno(); if (!l.length) return `<div class="vacio">${ic('tijera')}<b>Nadie espera turno</b>Agrega a los pacientes que van a quirófano y ponlos en orden.</div><button class="btn am" data-a="tuAgregar">${ic('mas')}Agregar paciente</button>`;
  return l.map((p, i) => { const f = faltaTurno(p); return `<section class="panel p tur" ${sen(p.area)}><div class="tc"><b class="tn">${i + 1}</b><button class="cu" data-a="paciente" data-id="${p.id}"><b>${esc(p.nombre)}</b><small>${esc([p.edad != null ? p.edad + ' años' : '', cap(lugar(p))].filter(Boolean).join(', '))}</small><span class="dx">${esc(dxCorto(p) || 'SIN DIAGNÓSTICO')}</span></button>
      <span class="fl"><button data-a="tuMover" data-id="${p.id}" data-d="-1" ${i ? '' : 'disabled'} aria-label="Subir a ${esc(p.nombre)}">${ic('sube')}</button><button data-a="tuMover" data-id="${p.id}" data-d="1" ${i < l.length - 1 ? '' : 'disabled'} aria-label="Bajar a ${esc(p.nombre)}">${ic('baja')}</button></span></div>
      <p class="${f.length ? 'falta' : 'listo'}">${f.length ? `Falta: ${esc(f.join('; '))}` : 'Listo para quirófano'}</p>
      <div class="chips normal">${preop(p).map(x => x.d ? `<button class="chip ${x.e}" data-a="tuPre" data-id="${p.id}" data-d="${esc(x.d)}">${x.e === 'listo' ? ic('ok') : ''}${x.n}</button>` : `<button class="chip ${x.e}" data-a="paciente" data-id="${p.id}">${x.e === 'listo' ? ic('ok') : ''}${x.n}</button>`).join('')}</div>
      <button class="btn sua" data-a="tuOperar" data-id="${p.id}">Ya se operó</button></section>`; }).join('') + `<button class="btn am" data-a="tuEnviar">${ic('compartir')}Enviar lista</button><button class="btn sua" data-a="tuAgregar">${ic('mas')}Agregar paciente</button>`;
}
const textoTurno = () => `*TURNO QUIRÚRGICO, CIRUGÍA GENERAL*\n${tituloG(G().fecha)}\n\n` + enTurno().map((p, i) => { const f = faltaTurno(p); return `*${i + 1}. ${R.quien(p)}*\n${cap(lugar(p))}\n${oracion(dxCorto(p) || 'SIN DIAGNÓSTICO')}\n${f.length ? 'Falta: ' + f.join('; ') : 'Listo para quirófano'}`; }).join('\n\n');

/* ---------------- resumen del mes ---------------- */
function datosMes(ym){
  const gs = new Map(guardiasGrupo().filter(g => g.fecha.startsWith(ym)).map(g => [g.id, g])), ps = DB.m.pacientes.filter(p => gs.has(p.guardia_id)), mios = ps.filter(p => !esEsp(p)), ing = mios.filter(p => p.origen === 'nuevo'), vistos = new Set();
  const op = mios.filter(p => p.estado === 'operado').filter(p => { const k = persClave(p) + '|' + (p.operado_at || p.id); return vistos.has(k) ? false : vistos.add(k); }).sort((a, b) => (a.operado_at || a.created_at) < (b.operado_at || b.created_at) ? -1 : 1);
  const top = l => { const m = new Map(); l.filter(Boolean).forEach(x => m.set(x, (m.get(x) || 0) + 1)); return [...m].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1)); }, ap = k => mios.filter(p => apDe(p) === k).length;
  const unicos = k => new Set(ps.filter(p => p.area === k && !interVieja(p)).map(persClave)).size;
  return { guardias:gs.size, ing, op, cir:top(op.map(p => U(p.cirugia) || 'SIN ANOTAR')), dx:top(ing.map(p => (dxLineas(p)[0] || '').replace(/^\d+[.)]\s*/, ''))),
    filas:[['Ingresos', ing.length], ['Mujeres', ing.filter(p => p.sexo === 'F').length, 1], ['Hombres', ing.filter(p => p.sexo === 'M').length, 1], ['Operados', op.length], ['Altas médicas', ap('alta')], ['Contra opinión', ap('contraopinion')], ['Fugados', ap('fugado')], ['Fallecidos', ap('fallecido')], ['Trasladados', ap('otro')], ['Interconsultas', unicos('inter')], ['Curas foráneas', unicos('cura')]] };
}
const mesTxt = ym => `${MESES[+ym.slice(5) - 1]} ${ym.slice(0, 4)}`;
const otroMes = (ym, d) => { const x = new Date(+ym.slice(0, 4), +ym.slice(5) - 1 + d, 1); return `${x.getFullYear()}-${p2(x.getMonth() + 1)}`; };
function vMes(){
  const ym = S.mes || (S.mes = fechaGuardia().slice(0, 7)), d = datosMes(ym), t = (h, l) => l.length ? `<h2 class="h">${h}</h2><section class="panel p tabla">${l.map(([n, c]) => `<p><span>${esc(cap(n))}</span><b>${c}</b></p>`).join('')}</section>` : '';
  return `<div class="mesn"><button data-a="mesIr" data-d="-1" aria-label="Mes anterior">${ic('atras')}</button><b>${cap(mesTxt(ym))}</b><button data-a="mesIr" data-d="1" aria-label="Mes siguiente" ${ym >= fechaGuardia().slice(0, 7) ? 'disabled' : ''}>${ic('der')}</button></div>
    ${d.guardias ? `<p class="gris" style="text-align:center">${pl(d.guardias, 'guardia')}</p><section class="panel p tabla">${d.filas.map(([n, c, sub]) => `<p class="${sub ? 'hijo' : ''}"><span>${n}</span><b>${c}</b></p>`).join('')}</section>${t('Cirugías', d.cir)}${t('Diagnósticos de ingreso', d.dx.slice(0, 15))}
    <button class="btn am" data-a="mesEnviar">${ic('compartir')}Enviar resumen</button>${d.op.length ? `<button class="btn sua" data-a="mesCir">${ic('copiar')}Copiar lista de cirugías con pacientes</button>` : ''}` : `<div class="vacio">${ic('carpeta')}<b>Sin guardias este mes</b></div>`}`;
}
function textoMes(){ const ym = S.mes, d = datosMes(ym), t = (h, l) => l.length ? `\n\n*${h}*\n${l.map(([n, c]) => `${oracion(n)}: ${c}`).join('\n')}` : ''; return `*RESUMEN DE ${mesTxt(ym)}, CIRUGÍA GENERAL*\n${pl(d.guardias, 'guardia')}\n\n${d.filas.map(([n, c]) => `${n}: ${c}`).join('\n')}${t('CIRUGÍAS', d.cir)}${t('DIAGNÓSTICOS DE INGRESO', d.dx.slice(0, 15))}`; }
const textoCir = () => `*CIRUGÍAS DE ${mesTxt(S.mes)}*\n\n` + datosMes(S.mes).op.map((p, i) => `${i + 1}. ${fmtF(isoLocal(new Date(p.operado_at || p.created_at)))}, ${R.quien(p)}${p.cedula ? `, cédula ${p.cedula}` : ''}\n${oracion(p.cirugia || 'SIN ANOTAR')}${dxCorto(p) && !/^POST\s*-?\s*OP/.test(dxCorto(p)) ? ` por ${oracion(dxCorto(p), false)}` : ''}`).join('\n\n');

/* ---------------- respaldo y limpieza de fotos ---------------- */
const DIAS_FOTOS = 7;   // las de guardias más recientes no se pueden borrar desde aquí
const fotosG = gid => DB.m.fotos.filter(f => f.guardia_id === gid);
function vRespaldo(){
  const l = guardiasGrupo().filter(g => DB.m.pacientes.some(p => p.guardia_id === g.id)), lim = isoLocal(new Date(Date.now() - DIAS_FOTOS * 864e5)), adm = soyAdmin(), tot = l.reduce((n, g) => n + fotosG(g.id).length, 0);
  return `<p class="gris">${pl(tot, 'foto')} en ${pl(l.length, 'guardia')}. Descargar guarda la guardia completa en un archivo que se abre sin internet: datos, historial y fotos. Contiene datos de pacientes, guárdalo en un lugar seguro.</p>
    ${l.map(g => { const n = fotosG(g.id).length, d = LS.get('sg_desc:' + g.id), viejo = g.fecha < lim; return `<section class="panel p resp"><h2><span>${cap(tituloG(g.fecha))}/${g.fecha.slice(0, 4)}<small>${pl(DB.m.pacientes.filter(p => p.guardia_id === g.id).length, 'paciente')}, ${n ? pl(n, 'foto') : 'sin fotos'}${d ? `. Descargada el ${fmtFH(d)}` : ''}</small></span></h2><div class="dos"><button class="btn sua" data-a="respBajar" data-id="${g.id}">${ic('archivo')}Descargar</button>${n && adm && viejo ? `<button class="btn pel" data-a="respBorrar" data-id="${g.id}">${ic('borrar')}Borrar fotos</button>` : ''}</div></section>`; }).join('') || `<div class="vacio">${ic('carpeta')}<b>Nada que respaldar</b></div>`}
    <p class="chico gris" style="margin-top:14px">${adm ? `Sólo se pueden borrar las fotos de guardias con más de ${DIAS_FOTOS} días. Los datos del paciente se conservan.` : 'Sólo el administrador del grupo puede borrar fotos.'}</p>`;
}
async function archivoGuardia(gid, avance){
  const g = DB.get('guardias', gid), ps = DB.m.pacientes.filter(p => p.guardia_id === gid).sort((a, b) => a.created_at < b.created_at ? -1 : 1), tot = fotosG(gid).length, partes = []; let n = 0, mal = 0;
  partes.push(`<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${esc(cap(tituloG(g.fecha)))}</title><style>body{font:15px/1.5 system-ui,sans-serif;max-width:820px;margin:auto;padding:20px;color:#141B2D}h1{font-size:26px}h2{margin:36px 0 6px;border-top:2px solid #141B2D;padding-top:14px}pre{font:inherit;white-space:pre-wrap;margin:0}img{max-width:100%;margin:10px 0;border-radius:8px}ul{color:#5A6680;font-size:13px;padding-left:18px}</style><h1>${esc(cap(tituloG(g.fecha)))} ${g.fecha.slice(0, 4)}</h1><p>${esc(cap(rangoG(g.fecha)))}. ${pl(ps.length, 'paciente')}.</p>`);
  for (const p of ps){
    partes.push(`<h2>${esc(p.nombre)}</h2><p>${esc(cap([quien(p), p.cedula && 'CÉDULA ' + p.cedula, p.telefono && 'TELÉFONO ' + p.telefono, lugar(p), situacion(p)].filter(Boolean).join(', ')))}</p><pre>${esc(resumenPac(p).split('\n').slice(1).join('\n').replace(/\*/g, ''))}\n\n${esc(controlTodo(p))}</pre>`);
    for (const f of fotosDe(p.id)){
      if (avance) avance(++n, tot);
      try{ const x = await ROT.de(f, p); partes.push(`<img alt="${esc(f.estudio)}" src="data:image/jpeg;base64,${await a64(x.blob)}">`); }catch(e){ mal++; partes.push(`<p>No se pudo incluir la foto: ${esc(f.estudio)}</p>`); }
    }
    partes.push(`<ul>${DB.de('actividad', p.id).sort((a, b) => a.created_at < b.created_at ? -1 : 1).map(a => `<li>${fmtFH(a.created_at)}, ${esc(nombreDe(a.autor_id))}: ${esc(a.accion)}</li>`).join('')}</ul>`);
  }
  return { file:new File(partes, `Guardia_${g.fecha}.html`, { type:'text/html' }), mal, tot };
}
async function guardarArchivo(file){
  if (window.Android){
    Android.archivoNuevo(file.name, file.type); const T = 600000;   // múltiplo de 3: las partes en base64 se pueden pegar
    for (let i = 0; i < file.size; i += T) Android.archivoParte(await a64(file.slice(i, i + T)));
    return Android.archivoGuardar();
  }
  if (/iPhone|iPad/.test(navigator.userAgent) && navigator.canShare && navigator.canShare({ files:[file] })) return navigator.share({ files:[file] });
  const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = file.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
}

/* ---------------- avisos de pendientes con hora ---------------- */
const AV = {
  nativo:() => !!(window.Android && Android.avisos), on:() => LS.get('sg_avisos', true), ult:null, visto:Date.now(),
  lista(){
    if (!S.me || !S.grupo) return []; const lim = isoLocal(new Date(Date.now() - 2 * 864e5)), gs = new Set(DB.m.guardias.filter(g => g.grupo_id === S.grupo && g.fecha >= lim).map(g => g.id));
    return DB.m.estudios.filter(e => e.estado === 'pendiente' && e.hora && gs.has(e.guardia_id)).map(e => [e, DB.get('pacientes', e.paciente_id)]).filter(([, p]) => p && enCama(p)).map(([e, p]) => ({ id:e.id, pid:p.id, at:+new Date(e.hora), t:cap(e.descripcion), x:`${persona(p.nombre)}, ${cap(lugar(p))}` }));
  },
  poner(){ clearTimeout(AV.tm); AV.tm = setTimeout(AV.ya, 600); },
  ya(){ clearTimeout(AV.tm); if (!AV.nativo()) return; const j = JSON.stringify(AV.on() ? AV.lista().filter(a => a.at > Date.now()).sort((a, b) => a.at - b.at).slice(0, 60) : []); if (j !== AV.ult){ AV.ult = j; Android.avisos(j); } },
  /* con la app abierta avisa aquí mismo (es lo único posible en iPhone) */
  revisar(){ const n = Date.now(), l = AV.on() && !AV.nativo() ? AV.lista().filter(a => a.at > AV.visto && a.at <= n) : []; AV.visto = n; if (!l.length) return; toast(`Toca ahora: ${l.map(a => `${a.t}, ${a.x}`).join('. ')}`, 12000); try{ navigator.vibrate && navigator.vibrate([200, 100, 200]); }catch(e){} repintar(); },
};
{ const p0 = DB.persist; DB.persist = function(){ p0.call(this); if (S.me) AV.poner(); }; }
setInterval(() => { if (S.me) AV.revisar(); }, 15000);
/* se tocó un aviso: abre ese paciente */
window.__abrirAviso = () => {
  if (!S.me || !AV.nativo()) return; const pid = Android.avisoAbrir(), p = pid && DB.get('pacientes', pid); if (!p) return;
  if (vista().v === 'form') return toast(`Pendiente de ${p.nombre}. Guarda este paciente y búscalo en Pendientes.`, 6000);
  cerrarHoja(); if (S.guardia !== p.guardia_id) abrirCarpeta(p.guardia_id); if (vista().pid !== p.id) ir('paciente', { pid:p.id });
};
const vAvisos = () => `<h2 class="h">Avisos de pendientes</h2><section class="panel p"><label class="casilla"><input type="checkbox" data-avon ${AV.on() ? 'checked' : ''}><span>Avisar a la hora de cada pendiente</span></label><p class="chico gris">${AV.nativo() ? 'Suena aunque la app esté cerrada, para los pendientes que tienen hora.' : window.Android ? 'Para que suene con la app cerrada instala el APK nuevo.' : 'En este dispositivo sólo avisa con la app abierta.'}</p>${AV.nativo() ? '<button class="btn sua" data-a="avProbar">Probar en 10 segundos</button>' : ''}</section>`;

const A_EXTRAS = {
  buscar:() => { S.bq = ''; ir('buscar'); $('#bq').focus(); },
  turno:() => ir('turno'), tuEnviar:() => compartirTexto(textoTurno()),
  tuMover:e => { const l = enTurno(), i = l.findIndex(p => p.id === e.dataset.id), j = i + +e.dataset.d; if (i < 0 || j < 0 || j >= l.length) return; const [p] = l.splice(i, 1); l.splice(j, 0, p); ponerOrden(l); log(p, `lo puso de Nº ${j + 1} en el turno quirúrgico`); repintar(); },
  tuPre:e => {
    const p = DB.get('pacientes', e.dataset.id), x = preop(p).find(y => y.d === e.dataset.d), listo = { estado:'listo', listo_por:S.me.id, listo_at:new Date().toISOString() };
    if (!x.x){ crear('estudios', p, { tipo:x.tipo, descripcion:x.d, estado:'pendiente', ...(x.fijo ? listo : {}) }); log(p, (x.fijo ? 'marcó listo: ' : 'dejó pendiente: ') + x.d); }
    else if (x.e === 'pendiente'){ DB.update('estudios', x.x.id, listo); log(p, 'marcó listo: ' + x.d); }
    else if (x.fijo){ DB.update('estudios', x.x.id, { estado:'pendiente', listo_por:null, listo_at:null }); log(p, 'volvió a pendiente: ' + x.d); }
    else if (x.x.resultado || DB.m.fotos.some(f => f.estudio_id === x.x.id)) throw new ErrApp('Tiene resultado o foto: cámbialo en la ficha');
    else { DB.remove('estudios', x.x.id); log(p, 'quitó: ' + x.d); }
    repintar();
  },
  tuOperar:e => { ir('paciente', { pid:e.dataset.id }); hojaOperado(); },
  tuAgregar:() => { const l = activos().filter(p => p.estado === 'activo' && !planDe(p).includes(TURNO)); hoja(`<h3>Agregar al turno</h3>${l.map(p => `<button class="op" data-a="tuPoner" data-id="${p.id}"><span>${esc(p.nombre)}<small>${esc(dxCorto(p) || 'Sin diagnóstico')}</small></span>Agregar</button>`).join('') || '<div class="vacio"><b>No hay más pacientes</b></div>'}`); },
  tuPoner:e => { const p = DB.get('pacientes', e.dataset.id), l = enTurno(); DB.update('pacientes', p.id, { plan:planDe(p).concat(TURNO) }); ponerOrden(l.concat(p)); log(p, 'plan: ' + lista(planDe(p))); cerrarHoja(); repintar(); toast(`${p.nombre}: en turno`); },
  mes:() => { S.mes = null; ir('mes'); }, mesIr:e => { S.mes = otroMes(S.mes, +e.dataset.d); repintar(); }, mesEnviar:() => compartirTexto(textoMes()), mesCir:() => copiar(textoCir(), 'Lista de cirugías copiada'),
  respaldo:() => ir('respaldo'),
  async respBajar(e){
    if (window.Android && !Android.archivoNuevo) throw new ErrApp('Para descargar instala el APK nuevo');
    const id = e.dataset.id, r = await archivoGuardia(id, (n, t) => toast(`Preparando foto ${n} de ${t}`, 20000));
    if (r.mal) toast(`${pl(r.mal, 'foto')} no se pudieron bajar. Revisa la conexión y descárgala otra vez.`, 7000); else toast('Archivo listo');
    await guardarArchivo(r.file); if (!r.mal && !window.Android) descargada(id); else if (!r.mal) S.porDescargar = id; repintar();
  },
  async respBorrar(e){
    const g = DB.get('guardias', e.dataset.id), d = LS.get('sg_desc:' + g.id), n = fotosG(g.id).length; if (!soyAdmin()) throw new ErrApp('Sólo el administrador del grupo puede borrar fotos');
    if (!await preguntar(`${d ? '' : '<b>No has descargado esta guardia en este teléfono.</b> '}¿Borrar para siempre ${pl(n, 'foto')} de la guardia <b>${tituloG(g.fecha).toLowerCase()}</b>? Las pierde todo el grupo y no se pueden recuperar.`, 'Borrar fotos', true)) return;
    if (!DEMO){ toast('Revisando con el servidor…'); DB.lastFull = 0; await DB.sync(); if (DB.estado !== 'ok' || DB.q.length) throw new ErrApp('Necesitas internet para borrar fotos'); }
    const l = fotosG(g.id), por = new Map(); l.forEach(f => por.set(f.paciente_id, (por.get(f.paciente_id) || 0) + 1)); l.forEach(f => DB.remove('fotos', f.id)); DB.removeFiles(l.map(f => f.ruta));
    por.forEach((c, pid) => { const p = DB.get('pacientes', pid); if (p) log(p, `borró ${pl(c, 'foto')} al limpiar la guardia`); }); repintar(); toast(`${pl(l.length, 'foto borrada', 'fotos borradas')}`);
  },
  avProbar:() => { Android.avisoPrueba(); toast('Cierra la app y espera 10 segundos', 6000); },
};
const descargada = id => { LS.set('sg_desc:' + id, new Date().toISOString()); repintar(); };
window.__archivo = ok => { const id = S.porDescargar; S.porDescargar = null; if (ok && id) descargada(id); toast(ok ? 'Guardia descargada' : 'No se guardó el archivo'); };
document.addEventListener('input', e => { if ('bq' in e.target.dataset){ S.bq = e.target.value; $('#bres').innerHTML = resBuscar(); } });
document.addEventListener('change', e => { if ('avon' in e.target.dataset){ LS.set('sg_avisos', e.target.checked); AV.ya(); } });
