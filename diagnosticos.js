'use strict';
/* Diagnósticos de ingreso con botones: las mismas opciones, textos y orden de SurgyDocs C (Esquema.kt, Generadores.listaDx).
   Los botones se leen siempre del texto del diagnóstico: no hay otra copia que se desincronice, y lo escrito a mano se respeta. */
const DX_INF = 'ABDOMEN AGUDO INFLAMATORIO QUIRÚRGICO: ', DX_AP = DX_INF + 'APENDICITIS AGUDA', DX_PE = DX_INF + 'PERITONITIS AGUDA PUNTO DE PARTIDA APENDICULAR';
const DX_OB = 'ABDOMEN AGUDO OBSTRUCTIVO QUIRÚRGICO: OBSTRUCCIÓN INTESTINAL ', DX_PIEL = 'INFECCIÓN DE PIEL Y PARTES BLANDAS: ', DX_EAP = 'ARTERIOPATÍA PERIFÉRICA OBSTRUCTIVA CRÓNICA DE MIEMBRO INFERIOR CON ';
const DX_COLICO = ['CÓLICO BILIAR','CÓLICO BILIAR SIMPLE','CÓLICO BILIAR PERSISTENTE','CÓLICO BILIAR SUBINTRANTE'];
/* listas de "puede elegir más de uno": [clave, opciones, lo que no hace falta repetir en el botón] */
const DX_LISTAS = {
  bil:[DX_COLICO.concat([DX_INF + 'COLECISTITIS AGUDA LITIÁSICA','SÍNDROME ICTÉRICO OBSTRUCTIVO: COLEDOCOLITIASIS','SÍNDROME ICTÉRICO OBSTRUCTIVO: COLEDOCOLITIASIS EN ESTUDIO','SÍNDROME ICTÉRICO OBSTRUCTIVO: COLANGITIS AGUDA','COLANGITIS AGUDA','PANCREATITIS AGUDA','ABDOMEN AGUDO INFLAMATORIO MÉDICO: PANCREATITIS AGUDA DE PROBABLE ORIGEN BILIAR']), ''],
  obs:[['POR BRIDAS Y ADHERENCIAS','POR TUMOR DE COLON DERECHO','POR TUMOR DE COLON IZQUIERDO','POR VÓLVULO DE SIGMOIDES','POR HERNIA COMPLICADA','POR ESTENOSIS INTESTINAL','DE ETIOLOGÍA EN ESTUDIO'].map(x => DX_OB + x), DX_OB],
  vas:[['GANGRENA SECA','GANGRENA HÚMEDA','ISQUEMIA CRÓNICA AMENAZANTE'].map(x => DX_EAP + x).concat('PIE DIABÉTICO'), ''],
  inf:[['CELULITIS','ABSCESO DE PARTES BLANDAS','ABSCESO CERVICAL PROFUNDO','ABSCESO PERIODONTAL DE PUNTO DE PARTIDA ODONTÓGENO','ABSCESO ESCROTAL'].map(x => DX_PIEL + x), DX_PIEL],
  ano:[['HEMORROIDES EXTERNAS TROMBOSADAS','ABSCESO PERIANAL','ABSCESO GLÚTEO DERECHO','ABSCESO GLÚTEO IZQUIERDO'], ''],
  mam:[['CÁNCER DE MAMA DERECHA','CÁNCER DE MAMA IZQUIERDA','MASA EN MAMA DERECHA A ESTUDIO','MASA EN MAMA IZQUIERDA A ESTUDIO','MASTITIS','ABSCESO MAMARIO','FIBROADENOMA','TUMOR FILODES','ENFERMEDAD DE PAGET DEL PEZÓN','POSTOPERATORIO DE MASTECTOMÍA'], ''],
};
const DX_TOKIO = ['GRADO I - LEVE','GRADO II - MODERADA','GRADO III - SEVERA'], DX_ATLANTA = ['LEVE','MODERADAMENTE GRAVE','GRAVE'], DX_WAGNER = ['0','I','II','III','IV','V'];
/* traumatismos del politraumatizado, siempre en este orden: salen 2.1, 2.2… */
const DX_TRAUMA = ['TRAUMATISMO CRANEOENCEFÁLICO','TRAUMATISMO TORACOABDOMINAL CERRADO','TRAUMATISMO TORÁCICO CERRADO','TRAUMATISMO ABDOMINAL CERRADO','TRAUMATISMO MUSCULOESQUELÉTICO','TRAUMATISMO FACIAL','TRAUMATISMO OCULAR','TRAUMATISMO NASAL','TRAUMATISMO TORÁCICO ABIERTO','TRAUMATISMO ABDOMINAL ABIERTO PENETRANTE','TRAUMATISMO ABDOMINAL ABIERTO NO PENETRANTE','TRAUMATISMO TORACOABDOMINAL ABIERTO','TRAUMATISMO PÉLVICO','TRAUMATISMO DE EXTREMIDADES'];
const DX_TCE = DX_TRAUMA[0], DX_COMP = DX_TRAUMA.slice(1, 5), DX_GRADO = ['LEVE','MODERADO','SEVERO'], DX_MEC = ['HERIDA POR ARMA BLANCA','HERIDA POR ARMA DE FUEGO'];
const DX_EJ = { 'TRAUMATISMO CRANEOENCEFÁLICO':'Fractura de piso de órbita', 'TRAUMATISMO TORÁCICO CERRADO':'Neumotórax derecho', 'TRAUMATISMO ABDOMINAL CERRADO':'Hemoperitoneo', 'TRAUMATISMO MUSCULOESQUELÉTICO':'Fractura de tercio medio de fémur derecho' };
const HER_TIPOS = ['HERNIA UMBILICAL','HERNIA INGUINAL','HERNIA CRURAL','EVENTRACIÓN ABDOMINAL'], HER_LADO = ['DERECHA','IZQUIERDA','BILATERAL'], HER_EST = ['NO COMPLICADA','DOLOROSA','ATASCADA','ESTRANGULADA'], HER_NYHUS = ['I','II','IIIA','IIIB','IIIC','IVA','IVB','IVC','IVD'];
const HER_LOC = ['M1','M2','M3','M4','M5','L1','L2','L3','L4'], HER_W = ['W1','W2','W3'], HER_R = ['R0','R1'];
const DM_CTL = ['COMPENSADA','DESCOMPENSADA EN HIPERGLICEMIA','DESCOMPENSADA EN HIPOGLICEMIA'];
/* [clave, nombre del botón] */
const DX_MODS = [['ap','Apendicitis'],['bil','Patología biliar'],['pol','Politraumatizado'],['obs','Obstrucción intestinal'],['ren','Cólico renoureteral'],['vas','Pie diabético / Arterial'],['her','Hernias'],['inf','Infecciones y abscesos'],['ano','Patología anal'],['mam','Mama'],['ant','Antecedentes']];
const DX_PAQ = { ap:'apen', pol:'trauma', bil:'bilis', obs:'obstr', ren:'reno', vas:'vascu' };

/* ---------- texto <-> renglones con nivel: 0 = 1., 1 = 2.1., 2 = 2.1.1. ("-X" y "--X" también sirven, como en SurgyDocs) ---------- */
const dxLimpio = t => U(t).replace(/[\s.,;]+$/, '');
function dxRenglones(t){
  return dxLineas({ diagnostico:t }).map(x => { const m = x.match(/^(\d+(?:\.\d+)*)[.)]?\s+(?=\S)/), g = x.match(/^-+/), n = g ? g[0].length : m && (/[.)]\s/.test(m[0]) || /\./.test(m[1])) ? m[1].split('.').length - 1 : 0;
    return { t:dxLimpio(g ? x.slice(g[0].length) : m && (/[.)]\s/.test(m[0]) || /\./.test(m[1])) ? x.slice(m[0].length) : x), n:Math.min(2, n) }; }).filter(x => x.t);
}
/* sólo se numera cuando hay subdiagnósticos; si no, el reporte pone los números */
function dxTexto(l){
  if (!l.some(x => x.n)) return l.map(x => x.t).join('\n'); let a = 0, b = 0, c = 0;
  return l.map(({ t, n }) => n > 1 && a && b ? `${a}.${b}.${++c}. ${t}` : n && a ? (c = 0, `${a}.${++b}. ${t}`) : (b = c = 0, `${++a}. ${t}`)).join('\n');
}

/* ---------- leer: del texto a los botones ---------- */
function dxLeer(txt){
  const s = { ap:'', bil:[], tokio:'', atlanta:'', pol:false, hv:false, tr:[], obs:[], ren:null, vas:[], lado:'', wag:'', her:null, inf:[], ano:[], mam:[], hta:false, dm:null, asma:false, alg:null, antes:[], otros:[] };
  let visto = false, enPol = false, tr = null;
  for (const { t, n } of dxRenglones(txt)){
    let m; const si = f => { f(); visto = true; enPol = false; tr = null; };
    if (n > 1 && tr){ tr.subs.push(t); continue; }
    if (n === 1 && enPol){ tr = dxLeerTr(t); s.tr.push(tr); continue; }
    if (!n){
      if (t === 'HECHO VIOLENTO' && !s.hv){ si(() => { s.hv = true; }); continue; }
      if (/^POLITRAUMA(TISMO|TIZADO|TIZADA)?$/.test(t) && !s.pol){ si(() => { s.pol = true; }); enPol = true; continue; }
      if (!s.ap && (t === DX_AP || t === 'APENDICITIS AGUDA')){ si(() => { s.ap = 'AP'; }); continue; }
      if (!s.ap && (t === DX_PE || t === DX_PE.slice(DX_INF.length))){ si(() => { s.ap = 'PE'; }); continue; }
      if ((m = t.match(/^CÓLICO RENOURETERAL(?: (DERECHO|IZQUIERDO))?$/)) && s.ren == null){ si(() => { s.ren = m[1] || ''; }); continue; }
      if (t === 'HIPERTENSIÓN ARTERIAL SISTÉMICA'){ si(() => { s.hta = true; }); continue; }
      if (t === 'ASMA BRONQUIAL'){ si(() => { s.asma = true; }); continue; }
      if (!s.dm && (m = t.match(/^DIABETES MELLITUS(?: (TIPO [12]))?(?: (COMPENSADA|DESCOMPENSADA EN HIPERGLICEMIA|DESCOMPENSADA EN HIPOGLICEMIA))?$/))){ si(() => { s.dm = { tipo:m[1] || '', ctl:m[2] || '' }; }); continue; }
      if (!s.alg && (m = t.match(/^ALERGIA A MEDICAMENTOS(?:: (.+))?$/))){ si(() => { s.alg = { g:m[1] || '' }; }); continue; }
      if (!s.her && (m = dxLeerHer(t))){ si(() => { s.her = m; }); continue; }
      if ((m = t.match(/^(?:INFECCIÓN DE PIEL Y PARTES BLANDAS: )?PIE DIABÉTICO(?: (DERECHO|IZQUIERDO|BILATERAL))?(?: GRADO (0|IV|V|I{1,3})[AB]? SEGÚN WAGNER MODIFICADO)?$/)) && !s.vas.includes('PIE DIABÉTICO')){ si(() => { s.vas.push('PIE DIABÉTICO'); s.lado = m[1] || ''; s.wag = m[2] || ''; }); continue; }
      let k = null, base = t; const g1 = t.match(/^(.*COLANGITIS AGUDA) (GRADO I{1,3} - (?:LEVE|MODERADA|SEVERA)) SEGÚN TOKIO$/), g2 = t.match(/^(.*PANCREATITIS AGUDA(?: DE PROBABLE ORIGEN BILIAR)?) (MODERADAMENTE GRAVE|LEVE|GRAVE) SEGÚN ATLANTA$/); if (g1) base = g1[1]; if (g2) base = g2[1];
      for (const x of Object.keys(DX_LISTAS)) if (DX_LISTAS[x][0].includes(base) && !s[x].includes(base)) k = x;
      if (k){ si(() => { s[k].push(base); if (g1) s.tokio = g1[2]; if (g2) s.atlanta = g2[2]; }); continue; }
    }
    enPol = false; tr = null; (visto ? s.otros : s.antes).push({ t, n });
  }
  if (s.hv && !s.pol){ s.hv = false; (visto ? s.otros : s.antes).unshift({ t:'HECHO VIOLENTO', n:0 }); }
  return s;
}
function dxLeerTr(t){
  const x = { t, g:'', c:false, subs:[], mec:'', prop:true }, k = DX_TRAUMA.slice().sort((a, b) => b.length - a.length).find(d => t === d || t.startsWith(d + ' ')); if (!k) return x;
  let r = t.slice(k.length).trim(); const y = { t:k, g:'', c:false, subs:[], mec:'', prop:false };
  if (k === DX_TCE) r = r.replace(/^(LEVE|MODERADO|SEVERO)\b\s*/, (m, g) => { y.g = g; return ''; });
  if (k === DX_TCE || DX_COMP.includes(k)) r = r.replace(/^(GENERALIZADO\s*)?NO COMPLICADO$/, '').replace(/^COMPLICADO( CON:?)?$/, () => { y.c = true; return ''; });
  if (/ABIERTO/.test(k)) r = r.replace(/^POR (HERIDA POR ARMA (?:BLANCA|DE FUEGO))$/, (m, a) => { y.mec = a; return ''; });
  return r ? x : y;
}
function dxLeerHer(t){
  const k = HER_TIPOS.find(d => t === d || t.startsWith(d + ' ')); if (!k) return null; const h = { tipo:k, lado:'', ny:'', loc:'', w:'', r:'', chev:'', est:'' }; let r = t.slice(k.length).trim();
  const fin = r.match(/(?:^|\s)(NO COMPLICADA|DOLOROSA|ATASCADA|ESTRANGULADA)$/); if (fin){ h.est = fin[1]; r = r.slice(0, fin.index).trim(); }
  if (k === HER_TIPOS[1] || k === HER_TIPOS[2]) r = r.replace(/^(DERECHA|IZQUIERDA|BILATERAL)\b\s*/, (m, a) => { h.lado = a; return ''; });
  if (k === HER_TIPOS[1]) r = r.replace(/^NYHUS (I{1,3}[ABC]?|IV[ABCD])$/, (m, a) => { h.ny = a; return ''; });
  if (k === HER_TIPOS[3]){ r = r.replace(/(?:^|\s)CHEVREL: (.+)$/, (m, a) => { h.chev = a; return ''; }); r = r.replace(/^DESCRIPCIÓN EHS(?: ([ML]\d))?(?: (W\d))?(?: (R\d))?$/, (m, a, b, c) => { h.loc = a || ''; h.w = b || ''; h.r = c || ''; return ''; }); }
  return r.trim() ? null : h;
}

/* ---------- armar: de los botones al texto, con las reglas de SurgyDocs C ---------- */
function dxArmar(s){
  const l = [...s.antes], pon = (t, n = 0) => l.push({ t, n }), orden = x => { const i = DX_TRAUMA.indexOf(x.t); return x.prop || i < 0 ? 99 : i; }, enOrden = k => DX_LISTAS[k][0].filter(x => s[k].includes(x));
  if (s.pol){
    if (s.hv) pon('HECHO VIOLENTO'); pon('POLITRAUMATISMO');
    [...s.tr].sort((a, b) => orden(a) - orden(b)).forEach(x => {
      let d = x.t; if (!x.prop){ if (x.t === DX_TCE) d += (x.g ? ' ' + x.g : '') + (x.c ? ' COMPLICADO' : ''); else if (DX_COMP.includes(x.t)) d += x.c ? ' COMPLICADO' : ' NO COMPLICADO'; else if (x.mec) d += ' POR ' + x.mec; if (x.c && x.subs.length) d += ' CON:'; }
      pon(d, 1); if (x.prop || x.c) x.subs.forEach(y => pon(y, 2));
    });
  }
  if (s.ap) pon(s.ap === 'PE' ? DX_PE : DX_AP);
  enOrden('bil').forEach(x => pon(x + (/COLANGITIS AGUDA/.test(x) && s.tokio ? ` ${s.tokio} SEGÚN TOKIO` : '') + (/PANCREATITIS AGUDA/.test(x) && s.atlanta ? ` ${s.atlanta} SEGÚN ATLANTA` : '')));
  enOrden('obs').forEach(x => pon(x));
  if (s.ren != null) pon('CÓLICO RENOURETERAL' + (s.ren ? ' ' + s.ren : ''));
  enOrden('vas').forEach(x => pon(x === 'PIE DIABÉTICO' ? x + (s.lado ? ' ' + s.lado : '') + (s.wag ? ` GRADO ${s.wag} SEGÚN WAGNER MODIFICADO` : '') : x));
  if (s.her){ const h = s.her, ehs = [h.loc, h.w, h.r].filter(Boolean).join(' '), ev = h.tipo === HER_TIPOS[3], in_ = h.tipo === HER_TIPOS[1]; pon([h.tipo, (in_ || h.tipo === HER_TIPOS[2]) && h.lado, in_ && h.ny && `NYHUS ${h.ny}`, ev && ehs && `DESCRIPCIÓN EHS ${ehs}`, ev && h.chev && `CHEVREL: ${h.chev}`, h.est].filter(Boolean).join(' ')); }
  ['inf','ano','mam'].forEach(k => enOrden(k).forEach(x => pon(x)));
  if (s.hta) pon('HIPERTENSIÓN ARTERIAL SISTÉMICA');
  if (s.dm) pon(['DIABETES MELLITUS', s.dm.tipo, s.dm.ctl].filter(Boolean).join(' '));
  if (s.asma) pon('ASMA BRONQUIAL');
  if (s.alg) pon('ALERGIA A MEDICAMENTOS' + (s.alg.g ? ': ' + s.alg.g : ''));
  let hayPadre = false; s.otros.forEach(x => { if (!x.n) hayPadre = true; pon(x.t, hayPadre ? x.n : 0); });
  return dxTexto(l);
}
const dxTiene = (s, k) => k === 'ap' ? !!s.ap : k === 'pol' ? s.pol : k === 'ren' ? s.ren != null : k === 'her' ? !!s.her : k === 'ant' ? s.hta || !!s.dm || s.asma || !!s.alg : s[k].length > 0;
function dxPrender(s, k, si){
  if (k === 'ap') s.ap = si ? 'AP' : ''; else if (k === 'pol'){ s.pol = s.hv = si; if (!si) s.tr = []; } else if (k === 'ren') s.ren = si ? '' : null;
  else if (k === 'her') s.her = si ? { tipo:HER_TIPOS[1], lado:'', ny:'', loc:'', w:'', r:'', chev:'', est:'' } : null; else if (k === 'ant'){ if (!si){ s.hta = s.asma = false; s.dm = s.alg = null; } } else if (!si){ s[k] = []; if (k === 'bil') s.tokio = s.atlanta = ''; if (k === 'vas') s.lado = s.wag = ''; }
}

/* ---------- pantalla ---------- */
const dxCh = (k, op, on, q = '') => `<div class="chips normal">${op.map(x => { const v = Array.isArray(x) ? x[0] : x, t = Array.isArray(x) ? x[1] : oracion(q && x.startsWith(q) ? x.slice(q.length) : x), o = Array.isArray(on) ? on.includes(v) : on === v; return `<button class="chip ${o ? 'on' : ''}" data-a="dxV" data-k="${k}" data-v="${esc(v)}" aria-pressed="${o}">${esc(t)}</button>`; }).join('')}</div>`;
const dxSN = (k, t, on) => `<div class="sn"><span>${t}</span><div>${[[0, 'No'], [1, 'Sí']].map(([v, n]) => `<button class="${!!on === !!v ? 'on' : ''}" data-a="dxV" data-k="${k}" data-v="${v}" aria-pressed="${!!on === !!v}" aria-label="${esc(t)}: ${n}">${n}</button>`).join('')}</div></div>`;
const dxTi = t => `<span class="f">${t}</span>`;
function dxOpciones(k, s){
  if (k === 'ap') return dxCh('ap', [['AP','Apendicitis aguda'], ['PE','Peritonitis aguda, punto de partida apendicular']], s.ap);
  if (k === 'ren') return dxTi('Lado') + dxCh('ren', ['DERECHO','IZQUIERDO'], s.ren);
  if (k === 'pol') return dxSN('hv', 'Hecho violento', s.hv) + dxTi('Traumatismos') + dxCh('tr', DX_TRAUMA, s.tr.filter(x => !x.prop).map(x => x.t), 'TRAUMATISMO ') + DX_TRAUMA.map(d => s.tr.find(x => !x.prop && x.t === d)).filter(Boolean).map(x => {
    const i = DX_TRAUMA.indexOf(x.t), tce = x.t === DX_TCE, comp = tce || DX_COMP.includes(x.t), ab = /ABIERTO/.test(x.t); if (!comp && !ab) return '';
    return `<div class="tra"><b>${oracion(x.t)}</b>${tce ? dxCh('g', DX_GRADO, x.g) : ''}${ab ? dxCh('mec:' + i, DX_MEC, x.mec) : ''}${comp ? dxSN('c:' + i, 'Complicado', x.c) : ''}${x.c ? `<label class="f" for="dx-s${i}">Complicado con (uno por línea)</label><textarea class="i" id="dx-s${i}" data-dxt="subs:${i}" placeholder="${DX_EJ[x.t] ? 'Ej: ' + DX_EJ[x.t] : ''}">${esc(x.subs.join('\n'))}</textarea>` : ''}</div>`; }).join('');
  if (k === 'her'){ const h = s.her, t = h.tipo, ev = t === HER_TIPOS[3]; return dxCh('her:tipo', HER_TIPOS, t) + (t === HER_TIPOS[1] || t === HER_TIPOS[2] ? dxTi('Lado') + dxCh('her:lado', HER_LADO, h.lado) : '') + dxTi('Estado') + dxCh('her:est', HER_EST, h.est) + (t === HER_TIPOS[1] ? dxTi('Nyhus (si está sustentado)') + dxCh('her:ny', HER_NYHUS.map(x => [x, x]), h.ny) : '')
    + (ev ? dxTi('Descripción EHS') + dxCh('her:loc', HER_LOC.map(x => [x, x]), h.loc) + '<div style="height:8px"></div>' + dxCh('her:w', HER_W.map(x => [x, x]), h.w) + '<div style="height:8px"></div>' + dxCh('her:r', HER_R.map(x => [x, x]), h.r) + `<label class="f" for="dx-ch">Chevrel</label><input class="i" id="dx-ch" data-dxt="chev" autocomplete="off" value="${esc(h.chev)}">` : ''); }
  if (k === 'ant') return dxSN('hta', 'Hipertensión arterial', s.hta) + dxSN('dm', 'Diabetes mellitus', s.dm) + (s.dm ? `<div class="tra">${dxCh('dm:tipo', ['TIPO 1','TIPO 2'], s.dm.tipo)}<div style="height:8px"></div>${dxCh('dm:ctl', DM_CTL, s.dm.ctl)}</div>` : '') + dxSN('asma', 'Asma bronquial', s.asma) + dxSN('alg', 'Alergia a medicamentos', s.alg) + (s.alg ? `<label class="f" for="dx-al">¿A cuál?</label><input class="i" id="dx-al" data-dxt="alg" autocomplete="off" placeholder="Ej: Penicilinas" value="${esc(s.alg.g)}">` : '');
  const [op, q] = DX_LISTAS[k]; let h = dxCh(k, op, s[k], q);
  if (k === 'bil' && s.bil.some(x => /COLANGITIS/.test(x))) h += dxTi('Colangitis: gravedad según Tokio') + dxCh('tokio', DX_TOKIO, s.tokio);
  if (k === 'bil' && s.bil.some(x => /PANCREATITIS/.test(x))) h += dxTi('Pancreatitis: gravedad según Atlanta') + dxCh('atlanta', DX_ATLANTA, s.atlanta);
  if (k === 'vas' && s.vas.includes('PIE DIABÉTICO')) h += dxTi('Pie diabético: lado') + dxCh('lado', ['DERECHO','IZQUIERDO','BILATERAL'], s.lado) + dxTi('Wagner modificado') + dxCh('wag', DX_WAGNER.map(x => [x, x]), s.wag);
  return h;
}
const dxAbre = (f, s, k) => dxTiene(s, k) || !!(f.dxAb && f.dxAb[k]);
function dxPanel(f){
  const s = dxLeer(f.diagnostico), on = DX_MODS.filter(([k]) => dxAbre(f, s, k)), n = dxLineas(f).length;
  return `<span class="f">Diagnóstico</span><div class="chips normal">${DX_MODS.map(([k, t]) => { const o = dxAbre(f, s, k); return `<button class="chip ${o ? 'on' : ''}" data-a="dxM" data-k="${k}" aria-pressed="${o}">${t}</button>`; }).join('')}</div>
    ${on.map(([k, t]) => `<section class="panel p dxm"><h2>${t}</h2>${dxOpciones(k, s)}</section>`).join('')}
    <label class="f" for="f-d">Así queda (puedes corregirlo o escribir otro)</label><textarea class="i dxt" id="f-d" data-f="diagnostico" placeholder="Un diagnóstico por línea" style="min-height:${Math.max(96, 34 + 25 * Math.min(12, n + (f.diagnostico || '').length / 46))}px">${esc(f.diagnostico)}</textarea>`;
}
const dxCambiar = fn => { const f = S.f, s = dxLeer(f.diagnostico); fn(s, f); f.diagnostico = dxArmar(s); f.toco = true; };
const A_DX = {
  dxM:e => { const f = S.f, k = e.dataset.k, on = dxAbre(f, dxLeer(f.diagnostico), k), pq = DX_PAQ[k]; if (pq && !f.id && f.sit === 'activo' && !!f[pq] === on) return paquete(pq);
    f.dxAb = { ...f.dxAb, [k]:!on }; dxCambiar(s => dxPrender(s, k, !on)); if (pq && on) f[pq] = false; repForm(); },
  dxV:e => { const { k, v } = e.dataset, [a, b] = k.split(':'), uno = x => x === v ? '' : v; dxCambiar((s, f) => {
    if (a === 'ap') s.ap = v; else if (a === 'hv' || a === 'hta' || a === 'asma'){ s[a] = v === '1'; } else if (a === 'dm' && !b) s.dm = v === '1' ? s.dm || { tipo:'', ctl:'' } : null; else if (a === 'dm') s.dm[b] = uno(s.dm[b]); else if (a === 'alg') s.alg = v === '1' ? s.alg || { g:'' } : null;
    else if (a === 'tr'){ const i = s.tr.findIndex(x => !x.prop && x.t === v); if (i < 0) s.tr.push({ t:v, g:'', c:false, subs:[], mec:'' }); else s.tr.splice(i, 1); }
    else if (a === 'g'){ const x = s.tr.find(y => y.t === DX_TCE); x.g = uno(x.g); } else if (a === 'c' || a === 'mec'){ const x = s.tr.find(y => !y.prop && y.t === DX_TRAUMA[b]); if (a === 'c') x.c = v === '1'; else x.mec = uno(x.mec); }
    else if (a === 'her') s.her[b] = b === 'tipo' ? v : uno(s.her[b]); else if (DX_LISTAS[a]){ const hay = s[a].includes(v); s[a] = s[a].filter(x => x !== v && !(DX_COLICO.includes(v) && DX_COLICO.includes(x))); if (!hay) s[a].push(v); if (!s.bil.some(x => /COLANGITIS/.test(x))) s.tokio = ''; if (!s.bil.some(x => /PANCREATITIS/.test(x))) s.atlanta = ''; if (!s.vas.includes('PIE DIABÉTICO')) s.lado = s.wag = ''; }
    else s[a] = uno(s[a]); const m = DX_LISTAS[a] ? a : a === 'hta' || a === 'asma' || a === 'dm' || a === 'alg' ? 'ant' : ''; if (m) f.dxAb = { ...f.dxAb, [m]:true }; }); repForm(); },
};
/* lo que se escribe dentro de un botón pasa al texto sin volver a pintar la pantalla */
document.addEventListener('input', e => {
  const d = e.target.dataset.dxt; if (!d || !S.f) return; const [a, b] = d.split(':'), v = e.target.value;
  dxCambiar(s => { if (a === 'subs'){ const x = s.tr.find(y => !y.prop && y.t === DX_TRAUMA[b]); if (x) x.subs = v.split('\n').map(dxLimpio).filter(Boolean); } else if (a === 'alg'){ if (s.alg) s.alg.g = dxLimpio(v); } else if (s.her) s.her.chev = dxLimpio(v); });
  const t = $('#f-d'); if (t) t.value = S.f.diagnostico;
});
/* en las tarjetas y listas cortas: sin subdiagnósticos ni el nombre del síndrome */
const dxSolo = t => { const m = t.match(/^(?:ABDOMEN AGUDO [^:]*|SÍNDROME ICTÉRICO OBSTRUCTIVO|INFECCIÓN DE PIEL Y PARTES BLANDAS): (.+)$/); return m ? m[1] : t; };
const dxTarjeta = p => lista(dxRenglones(p.diagnostico).filter(x => !x.n).map(x => dxSolo(x.t)));
const dxPrimero = p => { const l = dxRenglones(p.diagnostico).filter(x => !x.n), x = l.find(y => y.t !== 'HECHO VIOLENTO') || l[0]; return x ? dxSolo(x.t).replace(/^POLITRAUMATIZAD[OA]$/, 'POLITRAUMATISMO') : ''; };
