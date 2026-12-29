'use strict';
/* Reporte de la emergencia: el texto que se envía 2 o 3 veces por guardia, armado con lo que ya está anotado */

/* Los datos se guardan en mayúsculas; aquí pasan a oración sin dañar siglas, números romanos ni nombres propios */
const R_SIGLAS = new Set('DHE IRB ATB HTA DM EAP TVP TEP ACV IAM ERC ITU LOE VIH HIV VDRL TCE TAC TC RMN RX UCI UCE ORL CPRE HB PCR PT PTT TP TPT TGO TGP GGT BHCG VSG NYHA EPOC ICC ASA FAST VO EV EHS IIIA IIIB IIIC IVA IVB IVC IVD PAF SARS COVID AP PA II III IV VI VII VIII IX'.split(' '));
const R_PROPIOS = new Set('WAGNER NYHUS CHEVREL TOKIO ATLANTA PAGET BASSINI GARENGEOT STEVENSON LICHTENSTEIN FOURNIER HARTMANN DOPPLER GLASGOW HINCHEY FORREST BALTHAZAR CROHN CHILD PUGH FOLEY KILLIP MALLORY WEISS OGILVIE RICHTER SPIEGEL PENROSE GRAHAM MCVAY SHOULDICE BOGOTÁ BOGOTA'.split(' '));
const R_MIXTOS = { RX:'Rx', ANGIOTC:'AngioTC', SARS:'SARS' };
const oracion = (t, mayus = true) => {
  const x = String(t || '').trim().replace(/[A-ZÁÉÍÓÚÜÑ0-9]+/g, w => R_MIXTOS[w] || (R_SIGLAS.has(w) || /^[IVBC]$/.test(w) ? w : R_PROPIOS.has(w) ? w[0] + w.slice(1).toLowerCase() : /^\d+(TO|DO|ER|RO|VO|MO|NO|TA|DA|RA)$/.test(w) ? w.toLowerCase() : /\d/.test(w) && /[A-Z]/.test(w) ? w : w.toLowerCase()));
  return mayus ? x.replace(/^(\d[\d.)]*[.)\s]\s*)?([^\s\d])/, (m, a, b) => (a || '') + b.toUpperCase()) : x;
};
/* Un diagnóstico por línea. Lo anotado antes con los botones iba unido con " + " */
const dxLineas = p => {
  const t = String(p.diagnostico || '').trim(); if (!t) return [];
  if (!t.includes('\n') && t.includes(' + ')){ const l = t.split(' + '); if (l.some(x => DIAGNOSTICOS.includes(x.trim()) || DX_ANTES.includes(x.trim()))) return l.map(x => x.trim()); }
  return t.split('\n').map(x => x.trim()).filter(Boolean);
};
const dxCorto = p => lista(dxLineas(p).map(x => x.replace(/^\d+(\.\d+)*[.)]?\s+/, ''))).replace(/ CON:, /g, ' CON ');
const conNumero = /^\d+([.)]|(\.\d+)+[.)]?\s)/;
const numerar = l => { let n = 0; return l.map(x => { const m = conNumero.test(x) && parseInt(x, 10); if (m){ n = m; return x; } return `${++n}. ${x}`; }); };
const esNotaRep = n => /^NOTA: /.test(n.texto);
const notasRep = p => DB.de('notas', p.id).filter(esNotaRep).sort((a, b) => a.created_at < b.created_at ? -1 : 1).map(n => n.texto.slice(6).replace(/\n\(DRA?\. [^\n]*\)$/gm, '').replace(/\s*\n\s*/g, '. '));

const R = {
  ANIO:{ R1:'Residente de 1er año de Cirugía General', R2:'Residente de 2do año de Cirugía General', R3:'Residente de 3er año de Cirugía General', R4:'Residente de 4to año de Cirugía General', ADJUNTO:'Adjunto de Cirugía General' },
  /* mismo orden del reporte del servicio */
  ORDEN:['obsh','obsm','aislamiento','shock','pab1','pab2','tratamiento','uce','obsq','recuperacion','uci','quirofano','parto','piso3','piso4','piso5','piso6','psiq','triaje'],
  /* dos reportes: el de la entrega (en la mañana, con los dos grupos) y el de la tarde o noche (un solo grupo) */
  TIPOS:{ entrega:'Entrega de guardia', tarde:'Tarde o noche' },
  tipo:() => S.rep && S.rep.tipo || (h => h >= 5 && h < 12 ? 'entrega' : 'tarde')(new Date().getHours()),
  equipoMio(){
    const o = ['ADJUNTO','R4','R3','R2','R1'], l = DB.m.miembros.filter(m => m.grupo_id === S.grupo && m.estado === 'activo').map(m => DB.get('perfiles', m.perfil_id)).filter(p => p && p.nombre);
    const x = o.flatMap(a => l.filter(p => p.anio === a).sort((p, q) => p.nombre < q.nombre ? -1 : 1).map(p => `${a === 'ADJUNTO' ? 'Adjunto' : a}: ${persona(p.nombre)}`));
    return (x.some(y => /^Adj/.test(y)) ? [] : ['Adjunto: ']).concat(x).join('\n');
  },
  /* Los grupos van en la carpeta de la guardia: los ve y los corrige todo el equipo.
     El de guardia, si no se ha escrito, sale de la guardia anterior; el que recibe cambia cada día y empieza vacío */
  CAMPO:{ ent:'grupo_guardia', rec:'grupo_recibe' }, VACIO:'Adjunto: \nR4: \nR3: \nR2: \nR1: ', espera:{},
  grupos(){
    const g = G(), b = R.espera, de = k => b[k] && b[k].g === g.id ? b[k].v : g[R.CAMPO[k]];
    const ant = DB.m.guardias.filter(x => x.grupo_id === g.grupo_id && x.fecha < g.fecha && x.grupo_guardia).sort((x, y) => x.fecha < y.fecha ? 1 : -1)[0];
    return { ent:de('ent') || (ant ? ant.grupo_guardia : LS.get('sg_rep:' + S.grupo, {}).ent) || R.equipoMio(), rec:de('rec') || R.VACIO };
  },
  escribir(k, v){ const b = R.espera[k]; if (b && b.g !== S.guardia) R.soltar(k); clearTimeout((R.espera[k] || {}).t); R.espera[k] = { g:S.guardia, v, t:setTimeout(() => R.soltar(k), 1500) }; },
  soltar(k){ const b = R.espera[k]; if (!b) return; clearTimeout(b.t); delete R.espera[k]; const g = DB.get('guardias', b.g), c = R.CAMPO[k], v = b.v.trim() || null; if (g && (g[c] || null) !== v) DB.update('guardias', g.id, { [c]:v }); },
  prefs(){ return { vacias:true, altas:false, hora:false, ...LS.get('sg_rep:' + S.grupo, {}) }; },
  guardar(x){ LS.set('sg_rep:' + S.grupo, { ...LS.get('sg_rep:' + S.grupo, {}), ...x }); },
  diag(p){
    let l = dxLineas(p);
    if (p.estado === 'operado' && !/^(\d+[.)]\s*)?(POSTOP|POST OP|PO )/.test(l[0] || '')){
      const horas = (Date.now() - new Date(p.operado_at)) / 36e5, base = `POSTOPERATORIO ${horas >= 0 && horas <= 24 ? 'INMEDIATO ' : ''}DE ${p.cirugia || 'CIRUGÍA SIN ANOTAR'}`;
      const e = dxRenglones(p.diagnostico), poli = e[0] && /^(HECHO VIOLENTO|POLITRAUMA)/.test(e[0].t);   // el politraumatizado conserva su lista completa debajo
      l = dxTexto(poli || !e[0] ? [{ t:base, n:0 }, ...e] : [{ t:`${base} POR ${dxSolo(e[0].t)}`, n:0 }, ...e.slice(1)]).split('\n');
    }
    else if (Date.now() - new Date(p.operado_at || p.ingreso) > 864e5) l = l.map((x, i) => i ? x : x.replace(/OPERATORIO INMEDIATO /, 'OPERATORIO '));
    return numerar(l).map(x => oracion(x));
  },
  plan(p){
    const pe = pends(p.id), l = planDe(p).map(x => oracion(x, false)), pon = x => { if (!l.includes(x)) l.push(x); };
    if (pe.some(e => e.tipo === 'lab')) pon('laboratorios');
    pe.filter(e => e.tipo !== 'lab' && !PREOP_SOLO.includes(e.descripcion)).forEach(e => pon(oracion(e.descripcion, false)));
    return lista(l);
  },
  quien:p => `${persona(p.nombre)}${p.edad != null ? ` ${p.edad} años` : ''}`,
  pac(p, n, conPlan){
    const d = R.diag(p), pn = conPlan ? R.plan(p) : '';
    return [`*${n}. ${R.quien(p)}*`, 'Diagnóstico:', ...(d.length ? d : ['1. ']), pn && `Plan: ${pn}`, ...notasRep(p).map(x => `*Nota:* ${oracion(x.replace(/\*/g, ''), false)}`)].filter(Boolean).join('\n');
  },
  texto(){
    const o = { ...R.prefs(), ...R.grupos() }, dos = R.tipo() === 'entrega', ps = pacs().slice().sort(orden), en = ps.filter(enCama), ap = k => ps.filter(p => apDe(p) === k), limpia = t => String(t || '').split('\n').map(x => x.trim()).filter(x => x && !/:$/.test(x)).join('\n');
    const sec = (t, l, plan) => l.length || o.vacias ? `*${t}:*${l.length ? '\n\n' + l.map((p, i) => R.pac(p, i + 1, plan)).join('\n\n') : ''}` : '';
    let n = 0; const salas = R.ORDEN.map(areaDe).map(z => { const l = en.filter(p => p.area === z.id); return l.length || (o.vacias && !['triaje','piso3','piso4','psiq'].includes(z.id)) ? `*${z.n.replace('OBSERVACIÓN DE ', 'OBSERVACIÓN ').replace(/( PISO), .*/, '$1')}:*${l.length ? '\n\n' + l.map(p => R.pac(p, ++n, true)).join('\n\n') : ''}` : ''; });
    const corta = (t, k) => { const l = especiales(k); return l.length || o.vacias ? `*${t}:*${l.length ? '\n' + l.map((p, i) => `${i + 1}. ${R.quien(p)}${p.cama ? ` (${oracion(p.cama)})` : ''}`).join('\n') : ''}` : ''; };
    const ahora = new Date();
    return ['*HOSPITAL UNIVERSITARIO DR. ALFREDO VAN GRIEKEN*\n' + `*FECHA:* ${fmtF(isoLocal(ahora))}${o.hora ? `\n*HORA:* ${fmtHora(ahora)}` : ''}`,
      `*REPORTE REALIZADO POR:*\n${S.me.nombre}${R.ANIO[S.me.anio] ? '\n' + R.ANIO[S.me.anio] : ''}`,
      `*GRUPO DE GUARDIA${dos ? ' ENTREGA' : ''}*\n${limpia(o.ent)}`.trim(), dos && `*GRUPO DE GUARDIA RECIBE*\n${limpia(o.rec)}`.trim(),
      `*TOTAL DE PACIENTES:* ${en.length}\n*TOTAL DE MUJERES:* ${en.filter(p => p.sexo === 'F').length}\n*TOTAL DE HOMBRES:* ${en.filter(p => p.sexo === 'M').length}`,
      sec('CONTRA OPINIÓN', ap('contraopinion')), sec('FUGADOS', ap('fugado')), sec('FALLECIDOS', ap('fallecido')), o.altas && sec('ALTA MÉDICA', ap('alta')),
      o.altas && ap('otro').length && `*TRASLADADOS:*\n\n${ap('otro').map((p, i) => `${R.pac(p, i + 1)}\nDestino: ${oracion(p.destino || '')}`).join('\n\n')}`,
      sec('PACIENTES OPERADOS', ap('operado')), ...salas, corta('CURAS FORÁNEAS', 'cura'), corta('INTERCONSULTAS', 'inter')].filter(Boolean).join('\n\n') + '\n';
  },
  /* así se ve en WhatsApp: *texto* sale en negrita */
  vista:t => esc(t).replace(/\*([^*\n]+)\*/g, '<b>$1</b>'),
  /* lo que dejaría huecos en el reporte */
  faltan(){
    return pacs().map(p => [p, [p.sexo ? '' : 'sexo', p.edad == null ? 'edad' : '', p.diagnostico ? '' : 'diagnóstico', p.estado === 'activo' && !R.plan(p) ? 'plan' : '', p.estado === 'operado' && !p.cirugia ? 'cirugía' : ''].filter(Boolean)]).filter(([, l]) => l.length)
      .concat(especiales().map(p => [p, [p.cama ? '' : 'servicio'].filter(Boolean)]).filter(([, l]) => l.length));
  },
};
function vReporte(){
  const o = { ...R.prefs(), ...R.grupos() }, f = R.faltan(), r = S.rep || (S.rep = {}), t = r.editado ? r.txt : (r.txt = R.texto()), sw = (k, n) => `<button class="chip ${o[k] ? 'on' : ''}" data-a="repOp" data-k="${k}" aria-pressed="${!!o[k]}">${n}</button>`;
  const tipo = R.tipo(), dos = tipo === 'entrega', sinRec = dos && !/:\s*\S/.test(o.rec);
  return `<div class="seg rt" role="group" aria-label="Tipo de reporte">${Object.entries(R.TIPOS).map(([k, n]) => `<button class="${tipo === k ? 'on' : ''}" data-a="repTipo" data-k="${k}" aria-pressed="${tipo === k}">${n}</button>`).join('')}</div>
    ${f.length ? `<section class="panel p"><h2>${ic('alerta')}<span>Falta para el reporte</span></h2>${f.map(([p, l]) => `<button class="fila" data-a="paciente" data-id="${p.id}"><span>${esc(p.nombre)}<small style="display:block;font-weight:400">${esc(cap(lista(l)))}</small></span>${ic('der')}</button>`).join('')}</section>` : ''}
    <details class="panel p eq" ${r.eq || sinRec ? 'open' : ''}><summary>${ic('gente')}<span>${dos ? 'Grupos de guardia' : 'Grupo de guardia'}</span></summary>
      <label class="f" for="rp-e">${dos ? 'Entrega' : 'De guardia'}</label><textarea class="i rep" id="rp-e" data-rep="ent" rows="6">${esc(o.ent)}</textarea>${o.ent !== R.equipoMio() ? '<button class="mini" data-a="repMio">Llenar con mi grupo</button>' : ''}
      ${dos ? `<label class="f" for="rp-r">Recibe</label><textarea class="i rep" id="rp-r" data-rep="rec" rows="7">${esc(o.rec)}</textarea>` : ''}<p class="chico gris" style="margin-top:8px">Los ve y los puede corregir todo tu equipo.</p></details>
    <button class="btn am" data-a="repEnviar">${ic('compartir')}Enviar reporte</button><div class="dos" style="margin-top:12px"><button class="btn sua" data-a="repCopiar">${ic('copiar')}Copiar</button><button class="btn sua" data-a="repArmar">Armar otra vez</button></div>
    <h2 class="h">Texto del reporte</h2><div class="chips normal">${sw('vacias', 'Áreas vacías')}${sw('altas', 'Altas y traslados')}${sw('hora', 'Hora')}</div>
    ${r.ed ? `<textarea class="i rep txt" id="rp-t" data-rep="txt" aria-label="Texto del reporte">${esc(t)}</textarea>` : `<div class="papel" id="rp-v">${R.vista(t)}</div>`}
    <button class="btn sua" data-a="repEd">${r.ed ? 'Ver cómo queda' : `${ic('editar')}Corregir el texto`}</button>
    <p class="chico gris" style="margin-top:8px">${r.editado ? 'Lo cambiaste a mano. Los datos nuevos no entran hasta que lo armes otra vez.' : r.ed ? 'Lo que está entre asteriscos sale en negrita en WhatsApp.' : 'Así se verá en WhatsApp.'}</p>`;
}

/* ---------------- interconsultas y curas foráneas: pacientes de otro servicio, con la foto de la hoja ---------------- */
function vEsp(v){
  const l = especiales(v.k), z = areaDe(v.k), por = l.filter(p => !p.historia_lista), ya = l.filter(p => p.historia_lista);
  return `<button class="btn am" style="margin:0 0 14px" data-a="nuevoEsp" data-k="${v.k}">${ic('camMas')}${z.nuevo}</button>${por.map(tarjetaEsp).join('')}${ya.length ? `<h2 class="h">${z.hechas}</h2>${ya.map(tarjetaEsp).join('')}` : ''}${l.length ? '' : `<div class="vacio">${ic(z.ic)}<b>${z.nada}</b>${z.ayuda}</div>`}`;
}
function tarjetaEsp(p){
  const f = fotosDe(p.id), z = areaDe(p.area), r = p.historia_lista;
  return `<section class="pac esp" ${sen(p.area)}><button class="hojita" data-a="${f.length ? 'verFoto' : 'hojaEsp'}" data-id="${f.length ? f[0].id : p.id}" aria-label="${f.length ? 'Ver la hoja' : 'Subir foto de la hoja'} de ${esc(p.nombre)}">${f.length ? imgFoto(f[0], p) : `<span>${ic('camMas')}Subir hoja</span>`}</button>
    <button class="cu" data-a="paciente" data-id="${p.id}"><b class="nom">${esc(p.nombre)}</b><span class="gris">${esc([quien(p).toLowerCase(), cap(p.cama)].filter(Boolean).join(', ') || 'sin edad')}</span>${p.diagnostico ? `<span class="dx">${esc(dxCorto(p))}</span>` : ''}<small>Recibida: ${aut(p.created_by)}, ${fmtFH(p.created_at)}</small></button>
    <div class="resp-e ${r ? 'si' : ''}"><span><b>${r ? ic('ok') + z.si : z.no}</b>${r ? `<small>${aut(p.historia_por)}, ${fmtFH(p.historia_at)}</small>` : ''}</span>${r ? '' : `<button data-a="historia" data-id="${p.id}">${z.marcar}</button>`}</div></section>`;
}
function vFormEsp(f){
  const z = areaDe(f.area), ch = (k, op) => `<div class="chips normal">${op.map(([v, t]) => `<button class="chip ${f[k] === v ? 'on' : ''}" data-a="setF" data-k="${k}" data-v="${esc(v)}">${esc(t)}</button>`).join('')}</div>`;
  return `${f.id ? '' : `<div class="dos" style="margin-top:0"><button class="btn am" data-a="hojaCam">${ic('camMas')}Foto de la hoja</button><button class="btn sua" data-a="hojaGal">${ic('galeria')}Galería</button></div>${f.hojas && f.hojas.length ? `<div class="hojas">${f.hojas.map((h, n) => `<span><img src="${h.url}" alt="Hoja ${n + 1}"><button data-a="hojaQuitar" data-n="${n}" aria-label="Quitar hoja ${n + 1}">${ic('x')}</button></span>`).join('')}</div>` : ''}`}
    <label class="f" for="f-n">Nombre y apellido</label><input class="i" id="f-n" data-f="nombre" autocomplete="off" value="${esc(f.nombre)}">
    <div class="tres" style="align-items:end"><div><label class="f" for="f-e">Edad</label><input class="i" id="f-e" data-f="edad" inputmode="numeric" maxlength="3" value="${esc(f.edad)}"></div><div>${ch('sexo', [['M','Masculino'],['F','Femenino']])}</div></div>
    <label class="f" for="f-c">${z.pide}</label>${ch('cama', SERVICIOS.map(x => [x, cap(x)]))}<input class="i" id="f-c" style="margin-top:8px" data-f="cama" autocomplete="off" placeholder="Otro servicio" value="${esc(f.cama)}">
    <label class="f" for="f-d">${z.motivo}</label><textarea class="i" id="f-d" data-f="diagnostico">${esc(f.diagnostico)}</textarea>
    <button class="btn am" data-a="guardar">Guardar</button>`;
}
async function guardarHojas(p, hojas){
  if (!hojas || !hojas.length) return; const est = areaDe(p.area).n;
  for (const h of hojas){ const ruta = `${S.grupo}/${p.id}/${uuid()}.jpg`; await DB.upload(ruta, h.blob); crear('fotos', p, { estudio_id:null, ruta, estudio:est, fecha:hoyISO() }); URL.revokeObjectURL(h.url); }
  log(p, `subió ${pl(hojas.length, 'foto')}: ${est}`);
}
