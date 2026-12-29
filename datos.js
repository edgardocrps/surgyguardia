/* SurgyGuardia · catálogos: áreas de la emergencia, laboratorios, imágenes, valoraciones */
const AREAS = [
  { id:'tratamiento',n:'SALA DE TRATAMIENTO',       c:'TRATAMIENTO',     camas:8,  w:3 },
  { id:'shock',      n:'SALA DE SHOCK',             c:'SHOCK',           camas:6,  w:3 },
  { id:'obsh',       n:'OBSERVACIÓN DE HOMBRES',    c:'OBS. HOMBRES',    camas:25, w:3 },
  { id:'obsm',       n:'OBSERVACIÓN DE MUJERES',    c:'OBS. MUJERES',    camas:25, w:3 },
  { id:'aislamiento',n:'AISLAMIENTO',               c:'AISLAMIENTO',     camas:8,  w:3 },
  { id:'obsq',       n:'OBSERVACIÓN QUIRÚRGICA',    c:'OBS. QUIRÚRGICA', camas:12, w:3 },
  { id:'pab1',       n:'PABELLÓN 1',                c:'PABELLÓN 1',      camas:0,  w:2 },
  { id:'pab2',       n:'PABELLÓN 2',                c:'PABELLÓN 2',      camas:0,  w:2 },
  { id:'triaje',     n:'TRIAJE',                    c:'TRIAJE',          camas:0,  w:2 },
  /* x: sólo salen en el inicio cuando tienen pacientes */
  { id:'uce',        n:'UCE',                       c:'UCE',             camas:0,  w:2, x:1 },
  { id:'recuperacion',n:'RECUPERACIÓN',             c:'RECUPERACIÓN',    camas:0,  w:2, x:1 },
  { id:'uci',        n:'UCI',                       c:'UCI',             camas:0,  w:2, x:1 },
  { id:'quirofano',  n:'QUIRÓFANO',                 c:'QUIRÓFANO',       camas:0,  w:2, x:1 },
  { id:'parto',      n:'SALA DE PARTO',             c:'SALA DE PARTO',   camas:0,  w:2, x:1 },
  { id:'piso3',      n:'3ER PISO, GINECOLOGÍA',     c:'3ER PISO',        camas:0,  w:2, x:1 },
  { id:'piso4',      n:'4TO PISO, PEDIATRÍA',       c:'4TO PISO',        camas:0,  w:2, x:1 },
  { id:'piso5',      n:'5TO PISO, CIRUGÍA',         c:'5TO PISO',        camas:0,  w:2, x:1 },
  { id:'piso6',      n:'6TO PISO, MEDICINA INTERNA', c:'6TO PISO',        camas:0,  w:2, x:1 },
  { id:'psiq',       n:'PSIQUIATRÍA',               c:'PSIQUIATRÍA',     camas:0,  w:2, x:1 },
];
/* Pacientes de otros servicios. No cuentan en las salas ni en el total de la emergencia.
   Se guardan como los demás: "cama" lleva el servicio e "historia lista" significa respondida / hecha */
const ESPECIALES = [
  { id:'inter', n:'INTERCONSULTA', c:'INTERCONSULTA', camas:0, col:'#0E7C66', ic:'esteto', varios:'Interconsultas', nuevo:'Recibir interconsulta', no:'Por responder', si:'Respondida', marcar:'Marcar respondida', hechas:'Respondidas', nada:'Sin interconsultas', ayuda:'Al recibir una, tómale foto a la hoja y anota el servicio que la pide.', pide:'¿Qué servicio la pide?', motivo:'Motivo o diagnóstico (opcional)', falta:'Falta responderla' },
  { id:'cura', n:'CURA FORÁNEA', c:'CURA FORÁNEA', camas:0, col:'#A3461F', ic:'escudo', varios:'Curas foráneas', nuevo:'Anotar cura foránea', no:'Por hacer', si:'Hecha', marcar:'Marcar hecha', hechas:'Hechas', nada:'Sin curas foráneas', ayuda:'Anota aquí las curas de pacientes que están en otros servicios.', pide:'¿En qué servicio está?', motivo:'Herida o diagnóstico (opcional)', falta:'Falta hacerla' },
];
const SERVICIOS = ['MEDICINA INTERNA','NEUROCIRUGÍA','CARDIOLOGÍA','TRAUMATOLOGÍA','UROLOGÍA','GINECOLOGÍA','PEDIATRÍA','PSIQUIATRÍA','NEUMONOLOGÍA','UCI','5TO PISO','6TO PISO'];
const areaDe = id => AREAS.find(a => a.id === id) || ESPECIALES.find(a => a.id === id) || { id, n:id || 'SIN SALA', c:id || 'SIN SALA', camas:0, w:2, col:'#5E6677', ic:'archivo' };

const PRIORIDADES = { critico:'CRÍTICO', vigilar:'VIGILAR', estable:'ESTABLE' };
const ORDEN_PRI = { critico:0, vigilar:1, estable:2 };

/* breves: se profundizan al hacer el ingreso */
/* sólo para leer lo anotado antes; los botones de ahora están en diagnosticos.js */
const DIAGNOSTICOS = ['APENDICITIS AGUDA','CÓLICO RENOURETERAL','CÓLICO BILIAR','POLITRAUMATIZADO','PIE DIABÉTICO','ENFERMEDAD ARTERIAL PERIFÉRICA','HERNIA INGUINAL','OBSTRUCCIÓN INTESTINAL','ABSCESO','PANCREATITIS AGUDA','SÍNDROME ICTÉRICO OBSTRUCTIVO'];
/* los que ofrecían las versiones anteriores (para separar lo ya anotado con " + ") */
const DX_ANTES = ['COLECISTITIS AGUDA','HERNIA COMPLICADA','DOLOR ABDOMINAL EN ESTUDIO','TRAUMA ABDOMINAL CERRADO','TRAUMA DE TÓRAX','HERIDA POR ARMA BLANCA','HERIDA POR ARMA DE FUEGO','HEMORRAGIA DIGESTIVA','PERFORACIÓN DE VÍSCERA HUECA'];

/* Campos para anotar los valores de cada laboratorio: [clave, unidad] */
const CAMPOS_LAB = [
  [/^HEMATOLOG/, [['LEU','x10³'],['NEU','%'],['LIN','%'],['HB','g/dL'],['HTO','%'],['PLT','x10³']]],
  [/^QU[IÍ]MICA/, [['GLI','mg/dL'],['UREA','mg/dL'],['CREA','mg/dL']]],
  [/^GLICEMIA/, [['GLI','mg/dL']]],
  [/^UREA/, [['UREA','mg/dL']]],
  [/^CREATININA/, [['CREA','mg/dL']]],
  [/^TP /, [['TP','seg'],['TPT','seg'],['INR','']]],
  [/^PT/, [['PT','seg'],['PTT','seg'],['INR','']]],
  [/^ELECTROL/, [['NA','mEq/L'],['K','mEq/L'],['CL','mEq/L']]],
  [/^BILIRR/, [['BT','mg/dL'],['BD','mg/dL'],['BI','mg/dL']]],
  [/^TRANSAM/, [['TGO','U/L'],['TGP','U/L']]],
  [/^PROTEINAS|^PROTEÍNAS/, [['PROT','g/dL'],['ALB','g/dL'],['GLOB','g/dL']]],
  [/^PERFIL HEP/, [['TGO','U/L'],['TGP','U/L'],['BT','mg/dL'],['BD','mg/dL'],['BI','mg/dL'],['FA','U/L'],['GGT','U/L']]],
  [/^TGO/, [['TGO','U/L']]],
  [/^TGP/, [['TGP','U/L']]],
  [/^FOSFATASA/, [['FA','U/L']]],
  [/^GGT/, [['GGT','U/L']]],
  [/^LIPASA/, [['LIP','U/L']]],
  [/^AMILASA$/, [['AMI','U/L']]],
  [/^VSG/, [['VSG','mm/h']]],
  [/^BHCG/, [['BHCG','mUI/mL']]],
  [/^FERRITINA/, [['FERR','ng/mL']]],
  [/^D[IÍ]MERO/, [['DD','']]],
  [/^PROCALC/, [['PCT','ng/mL']]],
  [/^AMILASA/, [['AMI','U/L'],['LIP','U/L']]],
  [/^PCR/, [['PCR','mg/L']]],
  [/^GASES/, [['PH',''],['PCO2','mmHg'],['PO2','mmHg'],['HCO3','mEq/L'],['LAC','mmol/L']]],
];
/* Varios laboratorios de una misma hoja van en un solo cuadro: "HEMATOLOGÍA COMPLETA / UREA / CREATININA".
   Las barras de HIV / VDRL, TP / TPT… son parte del nombre. Las fotos de la 1.18 los unían con " + " */
const PAR_LAB = { HIV:'VDRL', TP:'TPT', PT:'PTT', AMILASA:'LIPASA' };
const partesLab = t => String(t || '').split(/ \+ | \/ /).reduce((l, x) => { const u = l[l.length - 1]; if (u && PAR_LAB[u] === x) l[l.length - 1] = u + ' / ' + x; else l.push(x); return l; }, []);
const unirLabs = l => { const o = d => { const i = LABS.indexOf(d); return i < 0 ? 99 : i; }; return [...new Set(l)].sort((a, b) => o(a) - o(b)).join(' / '); };
const camposDe = d => { const v = new Set(); return partesLab(d).flatMap(x => (CAMPOS_LAB.find(([re]) => re.test(x)) || [0, []])[1]).filter(([k]) => !v.has(k) && v.add(k)); };

/* los que se piden en el hospital, en ese orden */
const LABS = ['HEMATOLOGÍA COMPLETA','QUÍMICA SANGUÍNEA','GLICEMIA','UREA','CREATININA','HIV / VDRL','TP / TPT','PERFIL HEPÁTICO 1','PERFIL HEPÁTICO 2','TGO','TGP','BILIRRUBINA TOTAL Y FRACCIONADA','FOSFATASA ALCALINA','GGT','LIPASA','AMILASA','PROTEÍNAS TOTALES Y FRACCIONADAS','ELECTROLITOS','UROANÁLISIS','FERRITINA','DÍMERO D','SEROLOGÍA PARA COVID','PROCALCITONINA','PCR','VSG','BHCG','GASES ARTERIALES','TIPIAJE','PRUEBA DE EMBARAZO'];
/* nombres de versiones anteriores: ya no se ofrecen, pero lo guardado se sigue reconociendo */
const LABS_ANTES = ['PT / PTT','BILIRRUBINAS','TRANSAMINASAS','AMILASA / LIPASA'];
/* Imágenes que se ofrecen primero según el paciente. El resto queda detrás de "Otras imágenes" */
const RX_TRAUMA = ['RX DE CRÁNEO AP Y LATERAL','RX CERVICAL AP Y LATERAL','RX DE TÓRAX PA','RX DE PELVIS CENTRADA EN PUBIS'];
const IMG_GENERAL = ['RX DE ABDOMEN SIMPLE DE PIE','RX DE TÓRAX PA','TAC DE TÓRAX','TAC DE ABDOMEN'];
const IMG_TRAUMA = [...RX_TRAUMA, 'ECO FAST','TAC DE CRÁNEO','TAC DE TÓRAX','TAC DE ABDOMEN'];
const IMG_PIE = ['RX DE PIE AP Y LATERAL','RX DE PIERNA AP Y LATERAL','ECO DOPPLER'];
const IMG_BILIAR = ['ECO ABDOMINAL', ...IMG_GENERAL];
const IMGS = [...new Set([...IMG_GENERAL, 'ECO ABDOMINAL','ECO DOPPLER','ECO FAST', ...IMG_TRAUMA, ...IMG_PIE, 'RX DE EXTREMIDADES'])];
const imgsDe = (dx, trauma) => { const d = norm(dx); return trauma || /POLITRAUMA/.test(d) ? IMG_TRAUMA : /PIE DIABET|ARTERIAL PERIF|ARTERIOPATIA PERIF|\bEAP\b/.test(d) ? IMG_PIE : /BILIAR|COLECIST|COLEDOC|COLANGIT|PANCREATIT|ICTERIC/.test(d) ? IMG_BILIAR : IMG_GENERAL; };
const VALS = ['TRAUMATOLOGÍA','NEUROCIRUGÍA','UROLOGÍA','MEDICINA INTERNA','GINECOLOGÍA','CARDIOLOGÍA','ANESTESIOLOGÍA'].map(x => 'VALORACIÓN POR ' + x);

/* Lo que se le pide a todo politraumatizado al llegar (se puede quitar o agregar en el momento) */
const HC1 = 'HEMATOLOGÍA Nº 1', HC2 = 'HEMATOLOGÍA Nº 2 (CONTROL)';
const TRAUMA = [['lab', HC1], ['lab', HC2], ...RX_TRAUMA.map(d => ['img', d])];
/* un toque prende el diagnóstico (dx = clave de DX_MODS) y pide lo que siempre se pide */
const PAQUETES = {
  trauma:{ dx:'pol', n:'Politraumatizado', pide:'2 hematologías y Rx', est:TRAUMA },
  apen:{ dx:'ap', n:'Apendicitis', pide:'hematología y uroanálisis', est:[['lab','HEMATOLOGÍA COMPLETA'],['lab','UROANÁLISIS']] },
  reno:{ dx:'ren', n:'Cólico renoureteral', pide:'hematología y uroanálisis', est:[['lab','HEMATOLOGÍA COMPLETA'],['lab','UROANÁLISIS']] },
  bilis:{ dx:'bil', n:'Patología biliar', pide:'laboratorios, perfil hepático 1 y 2 y eco abdominal', est:[...['HEMATOLOGÍA COMPLETA','GLICEMIA','UREA','CREATININA','PERFIL HEPÁTICO 1','PERFIL HEPÁTICO 2'].map(d => ['lab', d]), ['img','ECO ABDOMINAL']] },
  obstr:{ dx:'obs', n:'Obstrucción intestinal', pide:'laboratorios preoperatorios y Rx de abdomen de pie', est:[...['HEMATOLOGÍA COMPLETA','GLICEMIA','UREA','CREATININA','ELECTROLITOS','HIV / VDRL','TP / TPT','PROTEÍNAS TOTALES Y FRACCIONADAS'].map(d => ['lab', d]), ['img','RX DE ABDOMEN SIMPLE DE PIE']] },
  vascu:{ dx:'vas', n:'Pie diabético / Arterial', pide:'laboratorios, Rx de pie y pierna y eco Doppler', est:[...['HEMATOLOGÍA COMPLETA','GLICEMIA','UREA','CREATININA','HIV / VDRL','TP / TPT'].map(d => ['lab', d]), ...IMG_PIE.map(d => ['img', d])] },
};

const TIPOS = { lab:'LABORATORIOS', img:'IMÁGENES', val:'VALORACIONES', otro:'OTROS PENDIENTES' };
const TURNO = 'PENDIENTE TURNO QUIRÚRGICO';
const PLANES = ['VIGILANCIA MÉDICA','INGRESO','LABORATORIOS', TURNO, 'HIDRATACIÓN','ANTIBIOTICOTERAPIA','ANALGESIA','DIETA ABSOLUTA','CONTROL DE SIGNOS VITALES','BALANCE HÍDRICO','CONTROL METABÓLICO','TROMBOPROFILAXIS','CUMPLIR CONCENTRADO GLOBULAR','OXIGENOTERAPIA','REVALORAR'];
const CIRUGIAS = ['APENDICECTOMÍA','COLECISTECTOMÍA','LAPAROTOMÍA EXPLORADORA','HERNIORRAFIA','TORACOTOMÍA MÍNIMA','DRENAJE DE ABSCESO','LIMPIEZA QUIRÚRGICA'];
/* Apartados de la guardia: [estado, título, texto al cambiarlo] */
const APARTADOS = [['activo','SE MANTIENEN','SE MANTIENE'],['operado','OPERADOS','YA SE OPERÓ'],['contraopinion','CONTRA OPINIÓN MÉDICA','FIRMÓ CONTRA OPINIÓN MÉDICA'],['alta','ALTA MÉDICA','ALTA MÉDICA'],['fugado','FUGADOS','SE FUGÓ'],['fallecido','FALLECIDOS','FALLECIÓ'],['otro','TRASLADADOS','']];
const DESTINOS = ['SUBIÓ A PISO','UCI','REFERIDO A OTRO CENTRO'];
/* al ingresar: el que ya salió se anota para el reporte y no ocupa sala */
const SALIDAS = [['activo','Se queda'],['contraopinion','Contra opinión'],['fugado','Se fugó'],['fallecido','Falleció']];
/* fugado y fallecido se guardan como "otro" con su destino */
const DEST_AP = { fugado:'FUGADO', fallecido:'FALLECIDO' };
const apDe = p => p.estado === 'otro' ? Object.keys(DEST_AP).find(k => DEST_AP[k] === p.destino) || 'otro' : p.estado;
const ANIOS = ['R1','R2','R3','R4','ADJUNTO'];

/* Cada sala tiene su color y su ícono, como la señalización del hospital: el color acompaña al paciente en toda la app */
const SENAL = { tratamiento:['#2456E6','jeringa'], shock:['#CC1F68','pulso'], obsh:['#0B7285','mars'], obsm:['#7C3AC9','venus'], aislamiento:['#8A5420','escudo'], obsq:['#3A4592','tijera'], pab1:['#46536B','sirena'], pab2:['#46536B','ambulancia'], triaje:['#5E6677','esteto'], uce:['#5E6677','pulso'], recuperacion:['#5E6677','reloj'], uci:['#5E6677','pulso'], quirofano:['#5E6677','tijera'], parto:['#5E6677','venus'], piso5:['#5E6677','salas'], piso6:['#5E6677','salas'], piso3:['#5E6677','venus'], piso4:['#5E6677','salas'], psiq:['#5E6677','salas'] };
AREAS.forEach(a => { [a.col, a.ic] = SENAL[a.id]; });
