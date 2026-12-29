/* SurgyGuardia · pantallas */
/* Íconos de trazo (base Lucide, licencia ISC) */
const IC = {
 "salas": "<rect width=\"7\" height=\"7\" x=\"3\" y=\"3\" rx=\"1\" /> <rect width=\"7\" height=\"7\" x=\"14\" y=\"3\" rx=\"1\" /> <rect width=\"7\" height=\"7\" x=\"14\" y=\"14\" rx=\"1\" /> <rect width=\"7\" height=\"7\" x=\"3\" y=\"14\" rx=\"1\" />",
 "reloj": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <polyline points=\"12 6 12 12 16 14\" />",
 "x": "<path d=\"M18 6 6 18\" /> <path d=\"m6 6 12 12\" />",
 "ok": "<path d=\"M20 6 9 17l-5-5\" />",
 "atras": "<path d=\"m15 18-6-6 6-6\" />",
 "der": "<path d=\"m9 18 6-6-6-6\" />",
 "izq": "<path d=\"m15 18-6-6 6-6\" />",
 "jeringa": "<path d=\"m18 2 4 4\" /> <path d=\"m17 7 3-3\" /> <path d=\"M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5\" /> <path d=\"m9 11 4 4\" /> <path d=\"m5 19-3 3\" /> <path d=\"m14 4 6 6\" />",
 "pulso": "<path d=\"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z\" /> <path d=\"M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27\" />",
 "escudo": "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\" /> <path d=\"M9 12h6\" /> <path d=\"M12 9v6\" />",
 "tijera": "<circle cx=\"6\" cy=\"6\" r=\"3\" /> <path d=\"M8.12 8.12 12 12\" /> <path d=\"M20 4 8.12 15.88\" /> <circle cx=\"6\" cy=\"18\" r=\"3\" /> <path d=\"M14.8 14.8 20 20\" />",
 "sirena": "<path d=\"M7 18v-6a5 5 0 1 1 10 0v6\" /> <path d=\"M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z\" /> <path d=\"M21 12h1\" /> <path d=\"M18.5 4.5 18 5\" /> <path d=\"M2 12h1\" /> <path d=\"M12 2v1\" /> <path d=\"m4.929 4.929.707.707\" /> <path d=\"M12 12v6\" />",
 "ambulancia": "<path d=\"M10 10H6\" /> <path d=\"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2\" /> <path d=\"M19 18h2a1 1 0 0 0 1-1v-3.28a1 1 0 0 0-.684-.948l-1.923-.641a1 1 0 0 1-.578-.502l-1.539-3.076A1 1 0 0 0 16.382 8H14\" /> <path d=\"M8 8v4\" /> <path d=\"M9 18h6\" /> <circle cx=\"17\" cy=\"18\" r=\"2\" /> <circle cx=\"7\" cy=\"18\" r=\"2\" />",
 "esteto": "<path d=\"M11 2v2\" /> <path d=\"M5 2v2\" /> <path d=\"M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1\" /> <path d=\"M8 15a6 6 0 0 0 12 0v-3\" /> <circle cx=\"20\" cy=\"10\" r=\"2\" />",
 "galeria": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" ry=\"2\" /> <circle cx=\"9\" cy=\"9\" r=\"2\" /> <path d=\"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21\" />",
 "archivo": "<path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\" /> <path d=\"M14 2v4a2 2 0 0 0 2 2h4\" /> <path d=\"M10 9H8\" /> <path d=\"M16 13H8\" /> <path d=\"M16 17H8\" />",
 "alerta": "<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\" /> <path d=\"M12 9v4\" /> <path d=\"M12 17h.01\" />",
 "tubo": "<path d=\"M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2\" /> <path d=\"M8.5 2h7\" /> <path d=\"M7 16h10\" />",
 "girar": "<path d=\"M20 12a8 8 0 1 1-2.6-5.9\" /><path d=\"M20.5 2.5V8H15\" />",
 "escaneo": "<path d=\"M3 7V5a2 2 0 0 1 2-2h2\" /> <path d=\"M17 3h2a2 2 0 0 1 2 2v2\" /> <path d=\"M21 17v2a2 2 0 0 1-2 2h-2\" /> <path d=\"M7 21H5a2 2 0 0 1-2-2v-2\" /> <path d=\"M7 12h10\" />",
 "hablar": "<path d=\"M7.9 20A9 9 0 1 0 4 16.1L2 22Z\" />",
 "mars": "<circle cx=\"10\" cy=\"14\" r=\"6\"/><path d=\"M14.5 9.5 20 4M15 4h5v5\"/>",
 "venus": "<circle cx=\"12\" cy=\"9\" r=\"6\"/><path d=\"M12 15v7M8.5 19h7\"/>",
 "carpeta": "<path d=\"M3 7a2 2 0 0 1 2-2h4l2 3h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/>",
 "entrega": "<path d=\"M22 2 11 13M22 2l-7 20-4-9-9-4z\"/>",
 "historial": "<path d=\"M3 12a9 9 0 1 0 3-6.7L3 8\"/><path d=\"M3 3v5h5M12 7v5l4 2\"/>",
 "gota": "<path d=\"M12 2.7s6.5 7 6.5 11.8a6.5 6.5 0 0 1-13 0C5.500 9.700 12 2.700 12 2.700z\"/>",
 "lupa": "<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m21 21-5-5\"/>",
 "sube": "<path d=\"M12 19V5M6 11l6-6 6 6\"/>",
 "baja": "<path d=\"M12 5v14M6 13l6 6 6-6\"/>",
 "mas": "<path d=\"M12 5v14M5 12h14\"/>",
 "editar": "<path d=\"M17 3a2.8 2.8 0 0 1 4 4L7.5 20.5 2 22l1.5-5.5z\"/>",
 "cam": "<path d=\"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z\"/><circle cx=\"12\" cy=\"13\" r=\"3.2\"/>",
 "camMas": "<path fill=\"currentColor\" stroke=\"none\" d=\"M13.6 5H8.1L6.4 7.4H3.8A2.3 2.3 0 0 0 1.5 9.7v9A2.3 2.3 0 0 0 3.8 21h14.4a2.3 2.3 0 0 0 2.3-2.3v-7.2h-2.2a3.8 3.8 0 0 1-3.8-3.8V7a2 2 0 0 1 .1-.6z\"/><circle class=\"lente\" cx=\"11\" cy=\"14\" r=\"3.4\"/><path stroke-width=\"2.6\" d=\"M19.3 1.9v6.8M15.9 5.3h6.8\"/>",
 "recorte": "<path d=\"M6 2v14a2 2 0 0 0 2 2h14\"/><path d=\"M18 22V8a2 2 0 0 0-2-2H2\"/>",
 "compartir": "<path d=\"M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7M16 6l-4-4-4 4M12 2v13\"/>",
 "borrar": "<path d=\"M3 6h18M8 6V4h8v2M6 6l1 15h10l1-15M10 11v6M14 11v6\"/>",
 "mover": "<path d=\"M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/>",
 "invertir": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 3a9 9 0 0 1 0 18z\" fill=\"currentColor\"/>",
 "copiar": "<rect x=\"9\" y=\"9\" width=\"12\" height=\"12\" rx=\"2\"/><path d=\"M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1\"/>",
 "gente": "<circle cx=\"9\" cy=\"8\" r=\"4\"/><path d=\"M2 21a7 7 0 0 1 14 0M16 4.5a4 4 0 0 1 0 7M18 15a7 7 0 0 1 4 6\"/>"
};
const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;
const DIAS = ['DOMINGO','LUNES','MARTES','MIÉRCOLES','JUEVES','VIERNES','SÁBADO'];
const MESES = ['ENERO','FEBRERO','MARZO','ABRIL','MAYO','JUNIO','JULIO','AGOSTO','SEPTIEMBRE','OCTUBRE','NOVIEMBRE','DICIEMBRE'];
const valor = id => { const e = document.getElementById(id); return e ? e.value : ''; };
/* Los catálogos y los datos van en mayúsculas; en la interfaz se muestran como oración */
const SIGLAS = { RX:'Rx', AP:'AP', PA:'PA', TAC:'TAC', PCR:'PCR', UCI:'UCI', UCE:'UCE', ANGIOTC:'AngioTC', HIV:'HIV', VDRL:'VDRL', PT:'PT', PTT:'PTT', TP:'TP', TPT:'TPT', TGO:'TGO', TGP:'TGP', GGT:'GGT', BHCG:'BHCG', VSG:'VSG', COVID:'COVID', D:'D', FAST:'FAST', DOPPLER:'Doppler', 'Nº':'Nº' };
const cap = t => { const x = String(t || '').split(' ').map(w => SIGLAS[w] || w.toLowerCase()).join(' '); return x[0] ? x[0].toUpperCase() + x.slice(1) : ''; };
const persona = t => String(t || '').toLowerCase().replace(/(^|\s)\S/g, c => c.toUpperCase());
const aut = id => esc(persona(nombreDe(id)));
const iniciales = n => String(n || '').replace(/^(DRA|DR)\.?\s+/i, '').split(' ').filter(Boolean).slice(0, 2).map(x => x[0]).join('').toUpperCase();
const pl = (n, s, p) => `${n} ${n === 1 ? s : p || s + (/[A-ZÁÉÍÓÚ]$/.test(s) ? 'S' : 's')}`;
const lista = l => l.join(', ');

/* ---------------- avisos ---------------- */
let toastT; function toast(m, ms = 3000){ const t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), ms); }
let ocup = 0; const busy = on => { ocup = Math.max(0, ocup + (on ? 1 : -1)); document.body.classList.toggle('busy', ocup > 0); };
async function run(fn){
  busy(true);
  try{ return await fn(); }
  catch(e){ if (e && e.name === 'AbortError') return; console.error(e); toast(e && e.message ? e.message : 'Ocurrió un error', 4500); if (e && e.code === 'auth') cerrarLocal(); }
  finally{ busy(false); }
}

/* ---------------- estado ---------------- */
const S = { me:null, grupo:null, guardia:null, pila:[{ v:'guardias' }], auth:LS.get('sg_visto', false) ? 'in' : 'reg', carga:true, sucio:false };
const vista = () => S.pila[S.pila.length - 1];
const TABS = ['guardias','salas','pendientes','entrega','mas'];
function ir(v, x){ vista().y = scrollY; S.pila.push({ v, ...x }); pintar(); scrollTo(0, 0); }
function atras(){ if (S.pila.length < 2) return false; S.pila.pop(); pintar(); scrollTo(0, vista().y || 0); return true; }
function tab(v){ S.pila = [{ v }]; pintar(); scrollTo(0, 0); }

const nombreDe = id => { const p = DB.get('perfiles', id); return p && p.nombre || 'Residente'; };
const G = () => DB.get('guardias', S.guardia);
const miembroDe = g => DB.m.miembros.find(x => x.grupo_id === g && x.perfil_id === S.me.id);
const soyAdmin = () => { const m = miembroDe(S.grupo); return !!m && m.rol === 'admin' && m.estado === 'activo'; };
const misGrupos = () => DB.m.grupos.filter(g => { const m = miembroDe(g.id); return m && m.estado === 'activo'; }).sort((a, b) => a.nombre < b.nombre ? -1 : 1);

/* De lunes a viernes la guardia va de 7:30 AM a 7:30 AM; sábado y domingo, de 8 AM a 8 AM. Antes de esa hora todavía es la del día anterior */
const finde = f => [0, 6].includes(aFecha(f).getDay()), horaG = f => finde(f) ? '8 AM' : '7:30 AM', minG = f => finde(f) ? 480 : 450;
const diaAntes = f => { const d = aFecha(f); d.setDate(d.getDate() - 1); return isoLocal(d); };
const fechaGuardia = (d = new Date()) => { const f = isoLocal(d); return d.getHours() * 60 + d.getMinutes() < minG(f) ? diaAntes(f) : f; };
const aFecha = iso => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d); };
const tituloG = f => `${DIAS[aFecha(f).getDay()]} ${f.slice(8, 10)}/${f.slice(5, 7)}`;
const rangoG = f => { const s = aFecha(f); s.setDate(s.getDate() + 1); return `${f.slice(8, 10)}/${f.slice(5, 7)} ${horaG(f)} A ${p2(s.getDate())}/${p2(s.getMonth() + 1)} ${horaG(f)}`; };
const guardiasGrupo = () => DB.m.guardias.filter(g => g.grupo_id === S.grupo).sort((a, b) => a.fecha < b.fecha ? 1 : -1);
const idGuardia = (grupo, fecha) => grupo.slice(0, 28) + fecha.replace(/-/g, '');   // mismo id si dos la abren a la vez
function abrirCarpeta(id, y){ S.guardia = DB.abierta = id; LS.set('sg_guardia', id); if (y !== false) tab('salas'); if (!DEMO) DB.sync().catch(() => {}); }

/* ---------------- consultas ---------------- */
const esEsp = p => ESPECIALES.some(a => a.id === p.area);
const pacs = (gid = S.guardia) => DB.m.pacientes.filter(p => p.guardia_id === gid && !esEsp(p));
/* interconsultas: sólo las que se reciben en esta guardia; las de la guardia anterior no se muestran. Las curas foráneas sí se mantienen */
const interVieja = p => p.area === 'inter' && p.origen === 'recibido';
const especiales = (k, gid = S.guardia) => DB.m.pacientes.filter(p => p.guardia_id === gid && (k ? p.area === k : esEsp(p)) && !interVieja(p)).sort((a, b) => a.created_at < b.created_at ? -1 : 1);
const orden = (a, b) => ORDEN_PRI[a.prioridad] - ORDEN_PRI[b.prioridad] || (parseInt(a.cama) || 99) - (parseInt(b.cama) || 99) || (a.ingreso < b.ingreso ? -1 : 1);
/* El operado sigue ocupando cama: cuenta en su sala, en pendientes y en la entrega */
const enCama = p => p.estado === 'activo' || p.estado === 'operado';
const activos = () => pacs().filter(enCama).sort(orden);
const RE_TURNO = /^TURNO Nº \d+$/;   // orden en el turno quirúrgico: no se muestra como plan
const planDe = p => Array.isArray(p.plan) ? p.plan.filter(x => !RE_TURNO.test(x)) : [];
const situacion = p => ({ operado:`OPERADO${p.cirugia ? ': ' + p.cirugia : ''}`, contraopinion:'FIRMÓ CONTRA OPINIÓN MÉDICA', alta:'ALTA MÉDICA', otro:p.destino || 'TRASLADADO' }[p.estado] || 'SE MANTIENE');
const ests = pid => DB.de('estudios', pid).filter(e => !esReg(e)).sort((a, b) => a.created_at < b.created_at ? -1 : 1);
const pends = pid => ests(pid).filter(e => e.estado === 'pendiente');
const fotosDe = pid => DB.de('fotos', pid).sort((a, b) => a.created_at < b.created_at ? -1 : 1);
const quien = p => [p.edad != null ? `${p.edad} años` : '', p.sexo === 'M' ? 'Masculino' : p.sexo === 'F' ? 'Femenino' : ''].filter(Boolean).join(', ');
const camaTxt = p => p.cama ? (/^\d+$/.test(p.cama) ? 'CAMA ' + p.cama : p.cama) : '';
const lugar = p => areaDe(p.area).n + (p.cama ? ', ' + camaTxt(p) : '');
const valsTxt = e => [camposDe(e.descripcion).filter(([k]) => e.valores && e.valores[k]).map(([k]) => `${k} ${e.valores[k]}`).join(' · '), e.resultado].filter(Boolean).join(' · ');
const RESUMEN = 'RESUMEN DE INGRESO';   // fotos de la hoja con antecedentes, enfermedad actual, etc.
const partesFoto = f => partesLab(f.estudio);
const catFoto = f => f.estudio === RESUMEN ? RESUMEN : /^(RX|RAYOS)/.test(f.estudio) ? 'RAYOS X' : /^(ECO|TAC|RESON)/.test(f.estudio) ? 'ECOSONOGRAMAS Y TAC' : partesFoto(f).some(x => LABS.includes(x) || LABS_ANTES.includes(x)) || /^(LABORAT|HEMATOL)/.test(f.estudio) ? 'LABORATORIOS' : ESPECIALES.some(z => z.n === f.estudio) ? 'HOJA' : 'OTRAS FOTOS';
const num = s => { const n = parseFloat(String(s).replace(',', '.')); return isNaN(n) ? null : n; };
/* Cómo se movieron HB y leucocitos entre hematologías (sólo la resta, sin interpretar) */
function evolucion(pid){
  const l = ests(pid).filter(e => /HEMATOLOG/.test(e.descripcion) && e.valores).sort((a, b) => (a.listo_at || a.created_at) < (b.listo_at || b.created_at) ? -1 : 1);
  return ['HB','LEU'].map(k => {
    const v = l.map(e => num(e.valores[k])).filter(x => x != null); if (v.length < 2) return '';
    const d = Math.round((v[v.length - 1] - v[0]) * 10) / 10; return `${k} ${v.join(' → ')} (${d > 0 ? '+' : ''}${d})`;
  }).filter(Boolean);
}
/* al ingreso nuevo se le hace la historia; al que se recibe de otra guardia, la nota de recepción. Los dos usan historia_lista */
const esRec = p => p.origen === 'recibido' && !esEsp(p);
const docDe = p => esRec(p) ? { n:'Nota de recepción', si:'Nota de recepción lista', no:'Falta la nota de recepción', corto:'Falta nota de recepción' } : { n:'Historia', si:'Historia lista', no:'Falta la historia', corto:'Falta historia' };
const crear = (t, p, x) => DB.insert(t, { guardia_id:p.guardia_id, paciente_id:p.id, ...x });
const log = (p, accion) => crear('actividad', p, { accion:String(accion).trim().slice(0, 400) });

/* ---------------- pintar ---------------- */
function pintar(){
  S.sucio = false;
  const a = $('#app');
  if (!S.me){ a.innerHTML = S.carga ? '' : vEntrar(); return; }
  if (!S.me.nombre.trim()){ a.innerHTML = vNombre(); return; }
  if (!S.grupo){ a.innerHTML = vSinGrupo(); return; }
  if (S.guardia && !G()) S.guardia = null;
  const v = vista();
  if (v.pid && !DB.get('pacientes', v.pid)){ S.pila = [{ v:'salas' }]; return pintar(); }
  const V = { guardias:vGuardias, salas:vSalas, sala:vSala, filtro:vFiltro, apartado:vApartado, paciente:vPaciente, form:vForm, pendientes:vPendientes, entrega:vEntrega, reporte:vReporte, esp:vEsp, recibir:vRecibir, verificar:vVerificar, historial:vHistorial, mas:vMas, buscar:vBuscar, turno:vTurno, mes:vMes, respaldo:vRespaldo }[v.v];
  const nec = !['guardias','mas','buscar','mes','respaldo','paciente'].includes(v.v) && !S.guardia;
  a.innerHTML = cabeza(v) + `<div id="syncst"></div><main class="wrap">${DEMO && TABS.includes(v.v) ? '<div class="aviso">Modo demo: pacientes inventados, sólo en este teléfono.</div>' : ''}${nec ? sinCarpeta() : V(v)}</main>` + (['form','paciente'].includes(v.v) ? '' : barra(v.v));
  pintarSync(); llenarFotos();
}
const sinCarpeta = () => `<div class="vacio">${ic('carpeta')}<b>No hay una guardia abierta</b>Elige la carpeta del día o crea la de hoy.</div><button class="btn am" data-a="tab" data-v="guardias">Ver guardias</button>`;
const sen = a => `style="--s:${areaDe(a).col || '#46536B'}"`;
function cabeza(v){
  const g = G(), gr = DB.get('grupos', S.grupo), dia = g ? cap(tituloG(g.fecha)) : '', volver = `<button class="red" data-a="atras" aria-label="Atrás">${ic('atras')}</button>`;
  if (v.v === 'paciente') return '';
  const nuevos = g ? novedades().length : 0, hist = g ? `<button class="red" data-a="historial" aria-label="Quién hizo qué">${ic('historial')}${nuevos ? `<u>${nuevos > 99 ? '99+' : nuevos}</u>` : ''}</button>` : '';
  if (v.v === 'sala'){ const z = areaDe(v.area), n = activos().filter(p => p.area === z.id).length; return `<header class="cab sala" ${sen(z.id)}>${volver}<div class="tit"><h1>${cap(z.n)}</h1><p>${pl(n, 'paciente')} de cirugía</p></div><span class="gran">${ic(z.ic)}</span></header>`; }
  if (v.v === 'esp'){ const z = areaDe(v.k), n = especiales(v.k).filter(p => !p.historia_lista).length; return `<header class="cab sala" ${sen(z.id)}>${volver}<div class="tit"><h1>${z.varios}</h1><p>${n ? `${n} ${z.no.toLowerCase()}` : 'Al día'}</p></div><span class="gran">${ic(z.ic)}</span></header>`; }
  const sol = soyAdmin() ? DB.m.miembros.filter(m => m.grupo_id === S.grupo && m.estado === 'pendiente').length : 0;
  const t = { guardias:['Guardias', gr && persona(gr.nombre)], salas:[dia || 'Emergencia', g ? rangoG(g.fecha).slice(6).replace(' A ', ' a ') : ''], filtro:[v.t, dia], apartado:[v.t, dia], reporte:['Reporte', dia], recibir:['Cargar reporte', dia], verificar:['Verificar en cama', (x => `${x.ya.length} de ${x.ya.length + x.falta.length} verificados`)(verif())], form:[v.id ? 'Editar datos' : S.f && esEsp(S.f) ? areaDe(S.f.area).nuevo : 'Ingresar paciente', v.id ? '' : dia], pendientes:['Pendientes', dia], entrega:['Entrega', dia], historial:['Quién hizo qué', dia], mas:['Mi grupo', gr && persona(gr.nombre)], buscar:['Buscar paciente', gr && persona(gr.nombre)], turno:['Turno quirúrgico', dia], mes:['Resumen del mes', gr && persona(gr.nombre)], respaldo:['Fotos y respaldo', gr && persona(gr.nombre)] }[v.v];
  return `<header class="cab">${S.pila.length > 1 || v.v === 'mas' ? (S.pila.length > 1 ? volver : '') : ''}<div class="tit"><h1>${esc(t[0])}</h1>${t[1] ? `<p>${esc(t[1])}</p>` : ''}</div>${TABS.includes(v.v) && v.v !== 'mas' ? (['salas','guardias'].includes(v.v) ? `<button class="red" data-a="buscar" aria-label="Buscar paciente">${ic('lupa')}</button>` : '') + hist + `<button class="avatar" data-a="tab" data-v="mas" aria-label="Mi grupo y mi cuenta">${esc(iniciales(S.me.nombre))}${sol ? `<u>${sol}</u>` : ''}</button>` : ''}</header>`;
}
function barra(cur){
  const np = S.guardia ? activos().reduce((n, p) => n + pends(p.id).length, 0) + especiales().filter(p => !p.historia_lista).length : 0, act = { esp:'salas', recibir:'salas', verificar:'salas', reporte:'entrega', sala:'salas', filtro:'salas', apartado:'salas', historial:'salas', turno:'salas', buscar:'guardias', mes:'guardias', respaldo:'guardias' }[cur] || cur;
  const b = (v, i, t, n) => `<button class="${act === v ? 'on' : ''}" data-a="tab" data-v="${v}">${ic(i)}<span>${t}</span>${n ? `<u>${n}</u>` : ''}</button>`;
  return `<nav class="dock">${b('salas','salas','Salas')}${b('pendientes','reloj','Pendientes', np)}<button class="mas" data-a="nuevo" aria-label="Ingresar paciente">${ic('mas')}</button>${b('entrega','entrega','Entrega')}${b('guardias','carpeta','Guardias')}</nav>`;
}
function pintarSync(){
  const e = $('#syncst'); if (!e) return; const n = DB.q.length, off = !DEMO && (DB.estado === 'offline' || navigator.onLine === false);
  e.textContent = off ? (n ? `Sin señal: ${pl(n, 'Cambio')} por enviar. Se enviará${n > 1 ? 'N' : ''} al volver la conexión.` : `Sin señal: datos de ${DB.lastPull ? fmtFH(DB.lastPull) : 'Antes'}`) : n > 1 ? `Enviando ${n} cambios…` : '';
}
/* Si alguien más cambió algo mientras escribes o miras una foto, se pinta al terminar */
const ocupado = () => $('#sheet-root').classList.contains('open') || $('#viewer').classList.contains('open') || $('#dlg-root').classList.contains('open') || (S.me && vista().v === 'form') || /INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || '');
const repintar = () => { if (ocupado()){ S.sucio = true; return; } const y = scrollY; pintar(); scrollTo(0, y); };

/* ---------------- entrada ---------------- */
const logo = `<div class="marca"><img src="icon-192.png" alt=""><h1>SurgyGuardia</h1><i class="bat"></i></div>`;
const cred = '<div class="cred">Diseñado por Dr. Edgardo Caripas</div>';
const campoNombre = n => { const m = String(n || '').match(/^(DRA|DR)\.?\s+/i), t = m ? m[1].toUpperCase() : ''; return `<label class="f" for="nom">Tu nombre y apellido</label><div class="tres"><select class="i" id="trato" aria-label="Dr. o Dra."><option value="">—</option>${['Dr','Dra'].map(x => `<option value="${x}" ${t === x ? 'selected' : ''}>${x}.</option>`).join('')}</select><input class="i" id="nom" autocomplete="name" value="${esc(String(n || '').replace(/^(DRA|DR)\.?\s+/i, ''))}"></div>`; };
const campoAnio = a => `<label class="f" for="anio">Año</label><select class="i" id="anio">${ANIOS.map(x => `<option ${x === a ? 'selected' : ''}>${x}</option>`).join('')}</select>`;
function leerNombre(){ const n = U(valor('nom')), t = valor('trato'); if (!t) throw new ErrApp('Elige Dr. o Dra.'); if (n.length < 3) throw new ErrApp('Escribe tu nombre y apellido'); return `${t}. ${n}`; }
function vEntrar(){
  const reg = S.auth === 'reg';
  return `<div class="login">${logo}<div class="pest"><button class="${reg ? '' : 'on'}" data-a="pest" data-v="in">Ingresar</button><button class="${reg ? 'on' : ''}" data-a="pest" data-v="reg">Crear cuenta</button></div>
    ${reg ? campoNombre('') + campoAnio('') : ''}
    <label class="f" for="em">Correo</label><input class="i" id="em" type="email" inputmode="email" autocomplete="email">
    <label class="f" for="pw">Contraseña${reg ? ' (Mínimo 8)' : ''}</label><input class="i" id="pw" type="password" autocomplete="${reg ? 'new-password' : 'current-password'}">
    ${reg ? `<label class="f" for="cod">Código del grupo (si te lo dieron)</label><input class="i" id="cod" autocomplete="off" value="${esc(S.codigo || '')}">` : ''}
    <button class="btn am" data-a="${reg ? 'registrar' : 'ingresar'}">${reg ? 'Crear cuenta' : 'Ingresar'}</button>${reg ? '<p class="chico gris" style="margin-top:12px">Tu nombre aparecerá en cada paciente, foto y cambio que hagas.</p>' : ''}${cred}</div>`;
}
const vNombre = () => `<div class="login">${logo}${campoNombre('')}${campoAnio('')}<button class="btn am" data-a="guardarPerfil">Continuar</button></div>`;
function vSinGrupo(){
  const pend = DB.m.miembros.some(m => m.perfil_id === S.me.id && m.estado === 'pendiente');
  return `<div class="login">${logo}<p>Hola, <b>${esc(S.me.nombre)}</b></p>
    ${pend ? '<div class="panel p"><h2>Solicitud enviada</h2><p>El administrador de tu grupo debe darte acceso. Avísale y toca "verificar".</p><button class="btn" data-a="verificar">Verificar</button></div>' : ''}
    ${S.me.rol === 'admin' ? '<div class="panel p"><h2>Crea tu grupo de guardia</h2><p class="chico gris">Al crearlo tendrás un código para invitar a los demás.</p><label class="f" for="gnom">Nombre del grupo</label><input class="i" id="gnom" placeholder="Ej: guardia 1"><button class="btn am" data-a="crearGrupo">Crear grupo</button></div>' : ''}
    <div class="panel p"><h2>Entrar a un grupo</h2><label class="f" for="cod">Código del grupo</label><input class="i" id="cod" autocomplete="off" value="${esc(S.codigo || '')}"><button class="btn sua" data-a="unirse">Pedir acceso</button></div>
    <button class="btn sua" data-a="salir">Cerrar sesión</button>${cred}</div>`;
}

/* ---------------- carpetas de guardia ---------------- */
function vGuardias(){
  const l = guardiasGrupo(), hoy = fechaGuardia(); let mes = '';
  const cab = l.some(g => g.fecha === hoy) ? '' : `<button class="btn am" data-a="abrirGuardia" data-f="${hoy}">${ic('mas')}Abrir guardia de ${tituloG(hoy).toLowerCase()}</button>`;
  return cab + (l.length ? `<div class="dos par" style="margin:${cab ? 12 : 0}px 0 6px"><button class="btn sua" data-a="mes">${ic('salas')}Resumen del mes</button><button class="btn sua" data-a="respaldo">${ic('archivo')}Fotos y respaldo</button></div>` : '') + (l.length ? l.map(g => {
    const m = cap(`${MESES[+g.fecha.slice(5, 7) - 1]} ${g.fecha.slice(0, 4)}`), h = m !== mes ? `<h2 class="mes">${mes = m}</h2>` : '';
    const ps = pacs(g.id), n = ps.filter(p => p.origen === 'nuevo').length, ya = g.fecha === hoy, est = ya ? 'En curso' : g.entregada_at ? 'Entregada' : g.fecha > hoy ? 'Próxima' : 'Sin entregar';
    return h + `<button class="carp ${ya ? 'ya' : ''}" data-a="carpeta" data-id="${g.id}"><span class="dia"><b>${+g.fecha.slice(8, 10)}</b>${cap(DIAS[aFecha(g.fecha).getDay()]).slice(0, 3)}</span><span class="cu"><b>${pl(ps.length, 'paciente')}</b><small>${ps.length ? `${pl(n, 'ingreso', 'ingresos')}, ${pl(ps.length - n, 'recibido')}` : 'Carpeta vacía'}</small>${ps.length ? `<span class="tira">${APARTADOS.map(([k]) => { const c = ps.filter(p => apDe(p) === k).length; return c ? `<i class="ap-${k}" style="flex:${c}"></i>` : ''; }).join('')}</span>` : ''}</span><span class="et ${ya ? 'hoy' : g.entregada_at ? 'si' : ''}">${est}</span></button>`;
  }).join('') : `<div class="vacio">${ic('carpeta')}<b>Todavía no hay guardias</b>Cada guardia es una carpeta con sus propios pacientes. Empieza a las 7:30 AM de lunes a viernes y a las 8 AM sábado y domingo.</div>`) + `<button class="btn sua" data-a="otraFecha">Crear guardia de otro día</button>`;
}

/* ---------------- salas ---------------- */
const caras = (l, max) => `<span class="caras">${l.slice(0, max).map(p => `<i class="${p.prioridad}">${esc(iniciales(p.nombre))}</i>`).join('')}${l.length > max ? `<i class="resto">+${l.length - max}</i>` : ''}</span>`;
function vSalas(){
  const a = activos(), np = a.reduce((n, p) => n + pends(p.id).length, 0), n = k => a.filter(FILTROS[k][1]).length;
  const f = (k, i, t, c, num) => `<button class="fila ${c}" data-a="filtro" data-k="${k}">${ic(i)}<span>${t}</span><b>${num == null ? n(k) : num}</b>${ic('der')}</button>`;
  const nada = !pacs().length;
  return `${nada ? `<div style="margin:-12px 0 14px">${cargarBtn(true)}</div>` : avisoVerif()}<div class="plano">${AREAS.map(z => { const l = a.filter(p => p.area === z.id), g = z.w === 3; return z.x && !l.length ? '' : `<button class="zona ${g ? '' : 'chica'} ${l.length ? '' : 'libre'}" style="--s:${z.col};grid-column:span ${z.w}" data-a="sala" data-area="${z.id}" aria-label="${cap(z.n)}: ${pl(l.length, 'paciente')}"><span class="n">${l.length}</span><span class="dib">${ic(z.ic)}</span><b>${cap(z.c)}</b>${l.length ? caras(l, g ? 4 : 2) : ''}</button>`; }).join('')}</div>
    <section class="panel otros">${ESPECIALES.map(z => { const l = especiales(z.id), q = l.filter(p => !p.historia_lista).length; return `<button class="fila" ${sen(z.id)} data-a="esp" data-k="${z.id}"><i>${ic(z.ic)}</i><span>${z.varios}${l.length ? `<small>${q ? `${q} ${z.no.toLowerCase()}` : 'Al día'}</small>` : ''}</span><b>${l.length}</b>${ic('der')}</button>`; }).join('')}</section>
    ${a.length ? `<section class="panel">${f('criticos', 'pulso', 'Críticos', 'cri')}${f('conpend', 'reloj', 'Con pendientes', 'vig')}${f('sinhist', 'archivo', 'Falta la historia', '')}${f('sinrec', 'archivo', 'Falta la nota de recepción', '')}<button class="fila" data-a="turno">${ic('tijera')}<span>Turno quirúrgico</span><b>${n('turno')}</b>${ic('der')}</button></section>` : ''}
    ${pacs().length ? `<h2 class="h">Apartados</h2><div class="apart">${APARTADOS.map(([k, t]) => { const c = pacs().filter(p => apDe(p) === k).length; return ['fugado','fallecido','otro'].includes(k) && !c ? '' : `<button data-a="apartado" data-k="${k}" class="ap-${k} ${c ? '' : 'nada'}"><b>${c}</b><span>${cap(t)}</span></button>`; }).join('')}</div>` : `<div class="vacio">${ic('salas')}<b>Guardia sin pacientes</b>Toca el botón + para anotar el primero, carga el reporte que te entregaron o trae los que siguen de una guardia anterior.</div>`}
    ${nada ? '' : cargarBtn()}
    <button class="btn sua" data-a="traer">${ic('carpeta')}Traer de otra guardia</button>`;
}
/* Anillo: estudios listos sobre el total pedido */
function anillo(p){ const l = ests(p.id); if (!l.length) return ''; const h = l.filter(e => e.estado === 'listo').length, c = 2 * Math.PI * 16; return `<span class="anillo ${h === l.length ? 'lleno' : ''}" aria-label="${h} de ${l.length} estudios listos"><svg viewBox="0 0 38 38"><circle cx="19" cy="19" r="16"/><circle class="av" cx="19" cy="19" r="16" stroke-dasharray="${c * h / l.length} ${c}"/></svg><b>${h}/${l.length}</b></span>`; }
function tarjeta(p, conSala){
  const f = pends(p.id), nf = fotosDe(p.id).length, fuera = !enCama(p), z = areaDe(p.area), pn = planDe(p);
  return `<button class="pac ${fuera ? 'fuera' : ''}" ${sen(p.area)} data-a="paciente" data-id="${p.id}"><span class="lug">${p.cama ? `<small>${/^\d+$/.test(p.cama) ? 'Cama' : ''}</small><b>${esc(p.cama)}</b>` : ic(z.ic)}</span><span class="cu"><b class="nom">${esc(p.nombre)}</b><span class="gris">${esc(quien(p).toLowerCase() || 'sin edad')}${conSala ? ', ' + cap(z.c).toLowerCase() : ''}</span><span class="dx">${esc(dxTarjeta(p) || 'SIN DIAGNÓSTICO')}</span>
    ${p.estado !== 'activo' ? `<span class="chico">${esc([situacion(p), fmtFH(p.estado === 'operado' ? p.operado_at : p.egreso_at)].filter(Boolean).join(', '))}</span>` : ''}${pn.length && !fuera ? `<span class="chico">Plan: ${esc(lista(pn.map(cap)))}</span>` : ''}${!fuera && diasCorto(p) ? `<span class="chico">${esc(cap(diasCorto(p)))}</span>` : ''}${!fuera && f.length ? `<span class="falta">Falta: ${esc(lista(f.map(e => cap(e.descripcion))))}</span>` : ''}
    <span class="tags">${p.prioridad !== 'estable' && !fuera ? `<i class="${p.prioridad}">${cap(PRIORIDADES[p.prioridad])}</i>` : ''}${p.estado === 'operado' ? '<i class="op">Operado</i>' : ''}<i class="${p.historia_lista ? 'si' : 'no'}">${ic('archivo')}${p.historia_lista ? docDe(p).si : docDe(p).corto}</i>${nf ? `<i>${ic('galeria')}${nf}</i>` : ''}</span></span>${fuera ? '' : anillo(p)}</button>`;
}
function vSala(v){ const l = activos().filter(p => p.area === v.area); return l.length ? l.map(p => tarjeta(p)).join('') : `<div class="vacio">${ic(areaDe(v.area).ic)}<b>Sin pacientes de cirugía</b>Toca el botón + para agregar uno en esta sala.</div>`; }
const FILTROS = { criticos:['Críticos', p => p.prioridad === 'critico'], sinhist:['Falta la historia', p => !p.historia_lista && !esRec(p)], sinrec:['Falta la nota de recepción', p => !p.historia_lista && esRec(p)], conpend:['Con pendientes', p => pends(p.id).length], turno:['Esperan turno', p => p.estado === 'activo' && planDe(p).includes(TURNO)] };
function porSala(l, fn){ return AREAS.map(z => { const x = l.filter(p => p.area === z.id); return x.length ? `<h2 class="h sala" ${sen(z.id)}>${ic(z.ic)}${cap(z.n)}<span>${x.length}</span></h2>${x.map(fn).join('')}` : ''; }).join(''); }
const nadie = t => `<div class="vacio">${ic('ok')}<b>Ninguno</b>${t}</div>`;
function vFiltro(v){ const l = activos().filter(FILTROS[v.k][1]); return l.length ? porSala(l, p => tarjeta(p)) : nadie('No hay pacientes en esta lista.'); }
function vApartado(v){ const l = pacs().filter(p => apDe(p) === v.k).sort(orden); return l.length ? (v.k === 'activo' || v.k === 'operado' ? porSala(l, p => tarjeta(p)) : l.map(p => tarjeta(p, true)).join('')) : nadie('Los pacientes llegan aquí al cambiar su situación en la ficha.'); }

/* ---------------- paciente ---------------- */
/* fotos de un estudio: las que se subieron desde él o con su mismo nombre */
const fotosEst = e => {
  const l = fotosDe(e.paciente_id), t = f => +new Date(f.created_at), suya = l.filter(f => f.estudio_id === e.id || !f.estudio_id && f.estudio === e.descripcion); if (suya.length || e.tipo !== 'lab' || e.estado !== 'listo') return suya;
  /* la hoja que trae varios se guarda con el primero: los demás la encuentran por su nombre (la primera que se subió después de pedirlos) */
  const d = partesLab(e.descripcion), h = l.filter(f => partesFoto(f).length > 1 && d.every(x => partesFoto(f).includes(x)) && (f.traida_de || +new Date(e.created_at) <= t(f) + 3e3)).sort((a, b) => t(a) - t(b));
  return h.filter(f => t(f) - t(h[0]) < 3e5);
};
function filaEst(e){
  const ft = fotosEst(e), uf = ft[ft.length - 1];
  const listo = e.estado === 'listo', tarde = !listo && e.hora && new Date(e.hora) < new Date(), v = camposDe(e.descripcion).filter(([k]) => e.valores && e.valores[k]);
  return `<div class="est ${e.estado}"><button class="ck" data-a="marcar" data-id="${e.id}" aria-label="${listo ? 'Volver a pendiente' : 'Marcar listo'}: ${esc(cap(e.descripcion))}"><i>${listo ? ic('ok') : ''}</i></button>
    <button class="cu" data-a="estudio" data-id="${e.id}"><b>${esc(e.descripcion)}</b>${v.length || e.resultado ? `<span class="vals">${v.map(([k, u]) => `<span><small>${k}</small><b>${esc(e.valores[k])}</b><small>${u}</small></span>`).join('')}${e.resultado ? `<span class="res">${esc(e.resultado)}</span>` : ''}</span>` : ''}
    <small class="${tarde ? 'tarde' : listo ? '' : 'espera'}">${listo ? `${aut(e.listo_por)}, ${fmtFH(e.listo_at)}` : e.hora ? `${tarde ? 'Ya tocaba a las' : 'Pendiente para las'} ${fmtHora(e.hora)}` : 'Pendiente'}</small></button>
    ${uf ? `<button class="minif" data-a="verFoto" data-id="${uf.id}" aria-label="Ver foto de ${esc(cap(e.descripcion))}">${imgFoto(uf, DB.get('pacientes', e.paciente_id))}${ft.length > 1 ? `<u>${ft.length}</u>` : ''}</button>` : `<button class="subef" data-a="fotoEst" data-id="${e.id}" aria-label="Subir foto de ${esc(cap(e.descripcion))}">${ic('camMas')}</button>`}</div>`;
}
const imgFoto = (f, p) => { const u = ROT.listo(f, p); return u ? `<img src="${u}" alt="">` : `<span data-foto="${f.id}">cargando…</span>`; };
function gridFotos(p, l, acc = 'verFoto', sel){ return `<div class="fotos">${l.map(f => `<button class="foto ${sel && sel.has(f.id) ? 'sel' : ''}" data-a="${acc}" data-id="${f.id}"><span class="im">${imgFoto(f, p)}</span><b>${esc(f.estudio)}</b><small>${esc(f.traida_de || `${persona(nombreDe(f.autor_id))}, ${fmtFH(f.created_at)}`)}</small></button>`).join('')}</div>`; }
function llenarFotos(){
  document.querySelectorAll('[data-foto]').forEach(async s => {
    const f = DB.get('fotos', s.dataset.foto), p = f && DB.get('pacientes', f.paciente_id); if (!p) return;
    try{ const x = await ROT.de(f, p); if (s.isConnected) s.outerHTML = `<img src="${x.url}" alt="">`; }catch(e){ s.textContent = 'Sin señal'; }
  });
}
function vPaciente(v){
  const p = DB.get('pacientes', v.pid), z = areaDe(p.area), ft = fotosDe(p.id), nt = DB.de('notas', p.id).sort((a, b) => a.created_at < b.created_at ? 1 : -1), h = DB.de('actividad', p.id).sort((a, b) => a.created_at < b.created_at ? 1 : -1), t = v.t || 'datos';
  const cuerpo = { datos:pestDatos, fotos:pestFotos, notas:pestNotas, historial:() => `<section class="panel p"><div class="hist">${h.map(a => lineaHist(a)).join('')}</div></section>` }[t](p, ft, nt);
  return `<header class="ficha" ${sen(p.area)}><div class="top"><button class="red" data-a="atras" aria-label="Atrás">${ic('atras')}</button><span></span><button class="red" data-a="compartirPac" aria-label="Enviar resumen">${ic('compartir')}</button><button class="red" data-a="editar" aria-label="Editar datos">${ic('editar')}</button></div>
      <h1>${esc(p.nombre)}</h1><p>${esc(cap(quien(p)) || 'Edad y sexo sin anotar')}</p><p class="dx">${esc(p.diagnostico || esEsp(p) && 'Motivo sin anotar' || 'SIN DIAGNÓSTICO')}</p>
      <button class="ubic" data-a="mover">${ic(z.ic)}<b>${esc(cap(lugar(p)))}</b><span>${esEsp(p) ? 'Pasar a sala' : 'Mover'}</span></button>
      ${esEsp(p) || !enCama(p) ? '<div style="height:26px"></div>' : `<div class="seg" role="group" aria-label="Estado">${Object.entries(PRIORIDADES).map(([k, n]) => `<button class="${k} ${p.prioridad === k ? 'on' : ''}" data-a="prioridad" data-k="${k}">${cap(n)}</button>`).join('')}</div>`}</header>
    <div class="rap"><button class="sf" data-a="fotoNueva">${ic('camMas')}Subir foto</button><button data-a="agregarEst" data-k="lab">${ic('tubo')}Estudio</button><button data-a="nota">${ic('hablar')}Nota</button><button data-a="plan">${ic('editar')}Plan</button></div>
    <div class="tabs">${[['datos','Datos'],['fotos','Fotos', ft.length],['notas','Notas', nt.length],['historial','Historial']].map(([k, n, c]) => `<button class="${t === k ? 'on' : ''}" data-a="pestP" data-k="${k}">${n}${c ? ` <b>${c}</b>` : ''}</button>`).join('')}</div>${cuerpo}`;
}
function pnResumen(p){
  const l = fotosDe(p.id).filter(f => f.estudio === RESUMEN);
  return `<section class="panel p"><h2>${ic('archivo')}<span>Resumen de ingreso</span>${l.length ? `<button class="mini" data-a="resIng" data-id="${p.id}">${ic('mas')}Agregar</button>` : ''}</h2>${l.length ? `<div class="hojaG">${gridFotos(p, l)}</div>` : `<p class="gris">Foto de la hoja con antecedentes, enfermedad actual y examen físico.</p><button class="btn sua" data-a="resIng" data-id="${p.id}">${ic('camMas')}Subir resumen de ingreso</button>`}</section>`;
}
function pestDatos(p){
  const l = ests(p.id), ev = evolucion(p.id), pn = planDe(p);
  const sec = (k, i) => { const x = l.filter(e => e.tipo === k); if (!x.length && k !== 'lab' && k !== 'img') return ''; return `<section class="panel p"><h2>${ic(i)}<span>${cap(TIPOS[k])}</span><button class="mini" data-a="agregarEst" data-k="${k}">${ic('mas')}Agregar</button></h2>${x.map(filaEst).join('') || '<p class="gris">Nada anotado.</p>'}${k === 'lab' && x.filter(e => e.estado === 'pendiente').length > 1 ? `<button class="btn sua" data-a="fotoLabs">${ic('camMas')}Una foto para varios</button>` : ''}${k === 'lab' && ev.length ? `<p class="evo"><b>Evolución</b> ${ev.join(' · ')}</p>` : ''}</section>`; };
  const z = areaDe(p.area), E = esEsp(p), fh = E ? fotosDe(p.id) : [];
  return `${fh.length ? `<div class="hojaG">${gridFotos(p, fh)}</div>` : E ? `<button class="btn am" style="margin:0 0 14px" data-a="hojaEsp" data-id="${p.id}">${ic('camMas')}Subir foto de la hoja</button>` : ''}<button class="inter ${p.historia_lista ? 'on' : ''}" data-a="historia" role="switch" aria-checked="${p.historia_lista}">${ic('archivo')}<span><b>${E ? (p.historia_lista ? z.si : z.falta) : p.historia_lista ? docDe(p).si : docDe(p).no}</b><small>${p.historia_lista ? `${aut(p.historia_por)}, ${fmtFH(p.historia_at)}` : 'Toca cuando esté hecha'}</small></span><i></i></button>
    ${E ? '' : `<button class="btn sua" style="margin-top:8px" data-a="copiarHist">${ic('copiar')}Copiar datos para SurgyDocs</button>`}
    ${E ? '' : pnDias(p) + pnResumen(p)}
    <section class="panel p"><h2><span>Plan</span><button class="mini" data-a="plan">${ic('editar')}Cambiar</button></h2>${pn.length ? `<div class="plan">${pn.map(x => `<span class="${x === TURNO ? 'turno' : ''}">${esc(cap(x))}</span>`).join('')}</div>` : '<p class="gris">Sin plan anotado.</p>'}
      ${E ? '' : `<button class="sit ap-${apDe(p)}" data-a="situacion"><span><small>Situación</small><b>${esc(p.estado === 'operado' ? 'Operado' : cap(situacion(p)))}</b>${p.estado === 'activo' ? '' : `<small>${esc([p.estado === 'operado' && p.cirugia, fmtFH(p.estado === 'operado' ? p.operado_at : p.egreso_at)].filter(Boolean).join(', '))}</small>`}</span>Cambiar</button>`}</section>
    ${E ? '' : pnSignos(p) + pnBalance(p)}
    ${sec('lab', 'tubo')}${sec('img', 'escaneo')}${sec('val', 'esteto')}${sec('otro', 'reloj')}
    <section class="panel p"><h2><span>Ingreso</span></h2><dl>${[[delReporte(p) ? 'Recibido' : 'Ingreso', fmtFH(p.ingreso)], [p.origen === 'recibido' ? 'Lo recibió' : 'Lo ingresó', persona(nombreDe(p.created_by))], ['Cédula', p.cedula], ['Teléfono', p.telefono], ['Antecedentes', p.antecedentes]].filter(x => x[1]).map(([a, b]) => `<dt>${a}</dt><dd>${esc(b)}</dd>`).join('')}</dl></section>
    <button class="btn pel" data-a="borrarPac">${ic('borrar')}Eliminar paciente</button>`;
}
function pestFotos(p, ft){
  const cats = ['HOJA',RESUMEN,'RAYOS X','ECOSONOGRAMAS Y TAC','LABORATORIOS','OTRAS FOTOS'].map(c => [c, ft.filter(f => catFoto(f) === c)]).filter(x => x[1].length);
  return `<div class="dos"><button class="btn am" data-a="camara">${ic('camMas')}Tomar foto</button><button class="btn sua" data-a="galeria">${ic('galeria')}Galería</button></div>
    ${cats.map(([c, x]) => `<h2 class="h">${c === 'RAYOS X' ? 'Rayos X' : cap(c)}</h2>${gridFotos(p, x)}`).join('') || `<div class="vacio">${ic('galeria')}<b>Sin fotos</b>Rayos X, ecosonogramas o laboratorios. Cada foto sale con nombre, edad y fecha.</div>`}
    ${ft.length ? `<button class="btn" data-a="compartirFotos" data-id="${p.id}">${ic('compartir')}Enviar fotos</button>` : ''}`;
}
const pestNotas = (p, ft, nt) => `<button class="btn am" data-a="nota">${ic('mas')}Agregar nota</button>${nt.map(n => `<section class="panel p nota"><p>${esc(n.texto.replace(/^NOTA: /, ''))}</p>${esNotaRep(n) ? '<span class="tags" style="margin-top:0"><i>Sale en el reporte</i></span>' : ''}<small>${aut(n.autor_id)}, ${fmtFH(n.created_at)}</small>${n.autor_id === S.me.id ? `<button class="red" data-a="borrarNota" data-id="${n.id}" aria-label="Borrar nota">${ic('borrar')}</button>` : ''}</section>`).join('') || `<div class="vacio">${ic('hablar')}<b>Sin notas</b>Evolución, indicaciones o avisos para el equipo.</div>`}`;
const lineaHist = (a, conP) => { const p = conP && DB.get('pacientes', a.paciente_id), e = p ? `button data-a="paciente" data-id="${p.id}"` : 'div'; return `<${e}><i class="ini">${esc(iniciales(nombreDe(a.autor_id)))}</i><span><b>${aut(a.autor_id)}</b> ${esc(a.accion)}${p ? `<span class="de">${esc(p.nombre)}</span>` : ''}<time>${fmtFH(a.created_at)}</time></span></${p ? 'button' : 'div'}>`; };
const actGuardia = () => DB.m.actividad.filter(a => a.guardia_id === S.guardia).sort((a, b) => a.created_at < b.created_at ? 1 : -1);
const novedades = () => { const v = LS.get('sg_leido:' + S.guardia, ''); return actGuardia().filter(a => a.autor_id !== S.me.id && a.created_at > v); };
const vHistorial = () => { const l = actGuardia(); return l.length ? `<section class="panel p"><div class="hist">${l.slice(0, 300).map(a => lineaHist(a, true)).join('')}</div></section>` : `<div class="vacio">${ic('historial')}<b>Sin movimientos</b>Aquí sale cada cambio con su autor y su hora.</div>`; };

/* ---------------- formulario ---------------- */
function nuevoForm(area){ S.otrasRx = false; return { nombre:'', edad:'', sexo:'', cedula:'', telefono:'', diagnostico:'', antecedentes:'', area:area || '', cama:'', prioridad:'estable', trauma:false, apen:false, ctrl:LS.get('sg_ctrl', ''), sit:'activo', notaRep:'', plan:[], origen:'nuevo', ingreso:paraInput(Date.now()), est:{} }; }
/* Un toque = pendiente, dos = ya lo trae, tres = quitar */
const chipsEst = (tipo, op, est) => `<div class="chips normal">${op.concat(Object.keys(est).filter(k => est[k].tipo === tipo && !op.includes(k))).map(d => `<button class="chip ${est[d] ? est[d].estado : ''}" data-a="ciclo" data-t="${tipo}" data-d="${esc(d)}">${est[d] && est[d].estado === 'listo' ? ic('ok') : ''}${esc(cap(d.replace(/^VALORACIÓN POR /, '')))}</button>`).join('')}</div>`;
/* imágenes: primero las que le tocan a este paciente */
const chipsImg = (est, dx, trauma, ya) => { const im = imgsDe(dx, trauma), op = (S.otrasRx ? im.concat(IMGS.filter(d => !im.includes(d))) : im).filter(d => !ya || !ya.has(d)); return chipsEst('img', op, est).replace(/<\/div>$/, S.otrasRx ? '</div>' : `<button class="chip mas" data-a="otrasRx">${ic('mas')}Otras</button></div>`); };
const inputsVal = (d, v, pre) => { const c = camposDe(d); return c.length ? `<div class="valg">${c.map(([k, u]) => `<label>${k}${u ? ` <span style="font-weight:400" class="min">${u}</span>` : ''}<input class="i" inputmode="decimal" data-val="${esc(pre)}" data-k="${k}" value="${esc(v && v[k] || '')}"></label>`).join('')}</div>` : ''; };
function bloqueEst(est, tipos = ['lab','img','val']){
  const listos = Object.entries(est).filter(([, e]) => e.estado === 'listo' && e.tipo === 'lab');
  return `<p class="chico gris">Un toque: <b style="color:var(--vig)">Pendiente</b>. Dos toques: <b style="color:var(--est)">Ya lo tiene</b>. Tres: quitar.</p>
    ${tipos.map(t => `<span class="f">${cap(TIPOS[t])}</span>${t === 'img' ? `<div id="chips-img">${chipsImg(est, S.f.diagnostico, S.f.trauma)}</div>` : chipsEst(t, { lab:LABS, val:VALS }[t], est)}`).join('')}
    ${listos.length ? `<span class="f">Valores (opcional)</span>${listos.map(([d, e]) => `<div style="margin-bottom:12px"><b class="chico">${esc(d)}</b>${inputsVal(d, e.valores, d) || `<input class="i" data-res="${esc(d)}" placeholder="RESULTADO" value="${esc(e.resultado || '')}">`}</div>`).join('')}` : ''}`;
}
function paquete(k){
  const f = S.f, q = PAQUETES[k]; f[k] = !f[k]; f.toco = true;
  if (f[k]){ q.est.forEach(([t, d]) => { if (!f.est[d]) f.est[d] = { tipo:t, estado:'pendiente' }; }); if (k === 'trauma' && f.prioridad === 'estable') f.prioridad = 'vigilar'; toast(`Pedido: ${q.pide}`); }
  else { const sigue = Object.keys(PAQUETES).filter(x => f[x]).flatMap(x => PAQUETES[x].est.map(e => e[1])); q.est.forEach(([, d]) => { if (f.est[d] && f.est[d].estado === 'pendiente' && !sigue.includes(d)) delete f.est[d]; }); }   // lo que también pide otro diagnóstico se queda
  f.dxAb = { ...f.dxAb, [q.dx]:f[k] }; dxCambiar(s => { if (dxTiene(s, q.dx) !== f[k]) dxPrender(s, q.dx, f[k]); }); repForm();
}
function vForm(){
  const f = S.f; if (esEsp(f)) return vFormEsp(f);
  const ch = (k, op) => `<div class="chips">${op.map(([v, t, c]) => `<button class="chip ${c || ''} ${f[k] === v ? 'on' : ''}" data-a="setF" data-k="${k}" data-v="${v}">${t}</button>`).join('')}</div>`, z = areaDe(f.area), fuera = !f.id && f.sit !== 'activo';
  return `${f.id ? '' : `<span class="f" style="margin-top:0">¿Cómo está?</span>${ch('sit', SALIDAS)}${fuera ? `<p class="chico gris" style="margin-top:8px">Queda en su apartado y sale en el reporte. No ocupa sala.</p>` : `<div style="height:14px"></div>${ch('origen', [['nuevo','Ingreso nuevo'],['recibido','Lo recibí']])}<div class="paqs">${Object.entries(PAQUETES).map(([k, q]) => `<button class="btn ${f[k] ? 'am' : 'sua'}" data-a="paquete" data-k="${k}" aria-pressed="${!!f[k]}"><span>${f[k] ? ic('ok') : ''}${q.n}</span><small>${f[k] ? 'Pedido' : 'Pide'}: ${q.pide}</small></button>`).join('')}</div>${f.trauma && f.est[HC2] ? `<span class="f">Hematología de control en</span>${ch('ctrl', [['','Sin hora']].concat([2, 4, 6, 8].map(h => [String(h), h + ' h'])))}` : ''}`}`}
    <label class="f" for="f-n">Nombre y apellido</label><input class="i" id="f-n" data-f="nombre" autocomplete="off" placeholder="Vacío = sin identificar" value="${esc(f.nombre)}">
    <div class="tres" style="align-items:end"><div><label class="f" for="f-e">Edad</label><input class="i" id="f-e" data-f="edad" inputmode="numeric" maxlength="3" value="${esc(f.edad)}"></div><div>${ch('sexo', [['M','Masculino'],['F','Femenino']])}</div></div>
    <span class="f">${fuera ? '¿En qué sala estaba? (opcional)' : '¿En qué sala está?'}</span>${ch('area', AREAS.map(a => [a.id, cap(a.c)]))}
    ${fuera ? '' : `<label class="f" for="f-c">Cama${z.camas ? ` (1 a ${z.camas})` : ''}</label><input class="i" id="f-c" data-f="cama" autocomplete="off" value="${esc(f.cama)}">`}
    ${dxPanel(f)}
    ${fuera ? `<label class="f" for="f-nr">Nota para el reporte (opcional)</label><textarea class="i" id="f-nr" data-f="notaRep">${esc(f.notaRep)}</textarea>${f.sit === 'fallecido' ? '<div class="chips normal" style="margin-top:8px"><button class="chip" data-a="sinSignos">Ingresa sin signos vitales</button></div>' : ''}` : ''}
    ${f.id || fuera ? '' : `<span class="f">Plan</span>${chipsPlan(f.plan)}`}
    ${fuera ? '' : `<span class="f">Estado</span>${ch('prioridad', Object.entries(PRIORIDADES).map(([k, t]) => [k, cap(t), k]))}`}
    ${f.id || fuera ? '' : `<section class="panel p"><h2>Laboratorios y estudios</h2>${bloqueEst(f.est)}</section>`}
    <section class="panel p"><h2>Otros datos (opcional)</h2><label class="f" for="f-ci">Cédula</label><input class="i" id="f-ci" data-f="cedula" autocomplete="off" value="${esc(f.cedula)}">
      <label class="f" for="f-t">Teléfono</label><input class="i" id="f-t" type="tel" data-f="telefono" autocomplete="off" value="${esc(f.telefono)}">
      <label class="f" for="f-a">Antecedentes y alergias</label><textarea class="i" id="f-a" data-f="antecedentes">${esc(f.antecedentes)}</textarea>
      <label class="f" for="f-i">Fecha y hora de ingreso</label><input class="i" id="f-i" type="datetime-local" data-f="ingreso" value="${esc(f.ingreso)}"></section>
    <button class="btn am" data-a="guardar">Guardar</button>${f.id ? '' : '<button class="btn sua" data-a="guardar" data-otro="1">Guardar y agregar otro</button>'}`;
}
const chipsPlan = l => `<div class="chips normal">${PLANES.concat(l.filter(x => !PLANES.includes(x))).map(x => `<button class="chip ${l.includes(x) ? 'on' : ''}" data-a="cicloPlan" data-d="${esc(x)}">${esc(cap(x))}</button>`).join('')}</div>`;
const repForm = () => { const y = scrollY, x = ($('.chips.fila') || {}).scrollLeft; pintar(); scrollTo(0, y); if ($('.chips.fila')) $('.chips.fila').scrollLeft = x; };
function cicloEst(est, d, tipo){ if (!est[d]) est[d] = { tipo, estado:'pendiente' }; else if (est[d].estado === 'pendiente') est[d].estado = 'listo'; else delete est[d]; }
/* los marcados juntos quedan en un cuadro (los pendientes por un lado y los que ya tiene por otro) */
function juntarLabs(est){
  const r = {}; ['pendiente','listo'].forEach(s => { const l = Object.keys(est).filter(d => est[d].tipo === 'lab' && est[d].estado === s); if (!l.length) return;
    const v = Object.assign({}, ...l.map(d => est[d].valores || {})), res = l.filter(d => est[d].resultado).map(d => `${d}: ${est[d].resultado}`).join('. '); r[unirLabs(l)] = { ...est[l[0]], tipo:'lab', estado:s, valores:Object.keys(v).length ? v : null, resultado:l.length > 1 ? res : est[l[0]].resultado }; });
  Object.keys(est).forEach(d => { if (est[d].tipo !== 'lab') r[d] = est[d]; }); return r;
}
function insertarEst(p, est){
  const now = new Date().toISOString(), l = Object.entries(est); if (!l.length) return;
  DB.insert('estudios', l.map(([d, e]) => ({ guardia_id:p.guardia_id, paciente_id:p.id, tipo:e.tipo, descripcion:d, estado:e.estado, hora:e.estado === 'pendiente' && e.hora || null, valores:e.valores || null, resultado:e.resultado || null, listo_por:e.estado === 'listo' ? S.me.id : null, listo_at:e.estado === 'listo' ? now : null })));
  const de = s => l.filter(([, e]) => e.estado === s).map(([d, e]) => d + (s === 'pendiente' && e.hora ? ` (${fmtHora(e.hora)})` : ''));
  if (de('pendiente').length) log(p, 'dejó pendiente: ' + lista(de('pendiente')));
  if (de('listo').length) log(p, 'anotó listo: ' + lista(de('listo')));
}
async function guardarForm(otro){
  const f = S.f, fuera = !f.id && !esEsp(f) && f.sit !== 'activo'; if (!f.area && !fuera && !(f.id && !DB.get('pacientes', f.id).area)) throw new ErrApp('Elige en qué sala está');
  const edad = String(f.edad).trim() === '' ? null : parseInt(f.edad, 10); if (edad != null && !(edad >= 0 && edad <= 130)) throw new ErrApp('Revisa la edad');
  const d = new Date(f.ingreso), x = { nombre:U(f.nombre) || 'Sin identificar', edad, sexo:f.sexo || null, cedula:U(f.cedula) || null, telefono:U(f.telefono) || null, diagnostico:(/^\s*-/m.test(f.diagnostico) ? dxTexto(dxRenglones(f.diagnostico)) : U(f.diagnostico)) || null, antecedentes:U(f.antecedentes) || null,
    area:f.area, cama:U(f.cama) || null, prioridad:f.prioridad, trauma:f.trauma, origen:f.origen, ingreso:isNaN(d) ? new Date().toISOString() : d.toISOString() };
  if (f.id){
    const a = DB.get('pacientes', f.id), N = { nombre:'NOMBRE', edad:'EDAD', sexo:'SEXO', cedula:'CÉDULA', telefono:'TELÉFONO', diagnostico:'DIAGNÓSTICO', antecedentes:'ANTECEDENTES', area:'SALA', cama:esEsp(x) ? 'SERVICIO' : 'CAMA', prioridad:'ESTADO', ingreso:'INGRESO' };
    const c = Object.keys(N).filter(k => k === 'ingreso' ? Math.abs(new Date(a.ingreso) - new Date(x.ingreso)) > 6e4 : String(a[k] == null ? '' : a[k]) !== String(x[k] == null ? '' : x[k]));
    if (c.length){ DB.update('pacientes', f.id, Object.fromEntries(c.map(k => [k, x[k]])));
      log(a, 'actualizó ' + lista(c.map(k => N[k] + (['nombre','diagnostico','cama'].includes(k) && x[k] ? `: ${x[k].replace(/\n/g, ', ')}` : k === 'edad' && x.edad != null ? `: ${x.edad}` : k === 'area' ? `: ${areaDe(x.area).n}` : k === 'prioridad' ? `: ${PRIORIDADES[x.prioridad]}` : '')))); }
    S.f = null; atras(); toast('Datos guardados'); return;
  }
  if (esEsp(x)){
    if (!U(f.nombre) && !(f.hojas || []).length) throw new ErrApp('Escribe el nombre o toma la foto de la hoja');
    const p = DB.insert('pacientes', { guardia_id:S.guardia, historia_lista:false, estado:'activo', plan:[], ...x }); log(p, `${x.area === 'inter' ? 'recibió interconsulta' : 'anotó cura foránea'} de ${p.nombre}${p.cama ? `, ${p.cama}` : ''}`);
    await guardarHojas(p, f.hojas); S.f = null; atras(); toast(`${p.nombre}: guardado`); return;
  }
  if (fuera){
    const p = DB.insert('pacientes', { guardia_id:S.guardia, historia_lista:false, plan:[], ...x, cama:null, trauma:false, prioridad:'estable', origen:'nuevo', estado:DEST_AP[f.sit] ? 'otro' : f.sit, destino:DEST_AP[f.sit] || null, egreso_at:new Date().toISOString() }), nota = U(f.notaRep).replace(/^NOTA:\s*/, '');
    log(p, `anotó a ${p.nombre}${p.diagnostico ? ' con ' + dxCorto(p) : ''}: ${situacion(p)}`); if (nota) crear('notas', p, { texto:'NOTA: ' + nota });
    if (otro){ S.f = nuevoForm(); pintar(); scrollTo(0, 0); $('#f-n').focus(); } else { S.f = null; S.pila.pop(); ir('paciente', { pid:p.id }); }
    toast(`${p.nombre}: ${situacion(p).toLowerCase()}`); return;
  }
  const p = DB.insert('pacientes', { guardia_id:S.guardia, historia_lista:false, estado:'activo', plan:f.plan, ...x });
  log(p, `${x.origen === 'recibido' ? 'recibió' : 'ingresó'} a ${p.nombre}${p.diagnostico ? ' con ' + dxCorto(p) + ',' : ''} en ${lugar(p)}`);
  if (f.plan.length) log(p, 'plan: ' + lista(f.plan));
  if (f.trauma){ LS.set('sg_ctrl', f.ctrl); if (f.ctrl && f.est[HC2]) f.est[HC2].hora = new Date(Date.now() + f.ctrl * 3600e3).toISOString(); }
  insertarEst(p, f.est);
  if (otro){ S.f = { ...nuevoForm(), origen:f.origen }; pintar(); scrollTo(0, 0); $('#f-n').focus(); }
  else { S.f = null; S.pila.pop(); ir('paciente', { pid:p.id }); }
  toast(`${p.nombre}: guardado`);
}

/* ---------------- pendientes ---------------- */
function vPendientes(){
  const l = activos(), sinD = l.filter(p => !p.historia_lista), con = l.filter(p => pends(p.id).length), esp = especiales().filter(p => !p.historia_lista);
  if (!sinD.length && !con.length && !esp.length) return `<div class="vacio">${ic('ok')}<b>Todo al día</b>No hay pendientes, historias ni notas de recepción por hacer.</div>`;
  const cabP = p => `<button class="quien" ${sen(p.area)} data-a="paciente" data-id="${p.id}"><i>${ic(areaDe(p.area).ic)}</i><span><b>${esc(p.nombre)}</b><small>${esc(cap(lugar(p)))}</small></span>${ic('der')}</button>`;
  return ESPECIALES.map(z => { const x = esp.filter(p => p.area === z.id); return x.length ? `<h2 class="h" style="margin-top:0">${z.varios} ${z.no.toLowerCase()}</h2>${x.map(tarjetaEsp).join('')}<div style="height:18px"></div>` : ''; }).join('') + con.map(p => `<section class="panel p">${cabP(p)}${pends(p.id).map(filaEst).join('')}</section>`).join('') + [['Historias por hacer', sinD.filter(p => !esRec(p))], ['Notas de recepción por hacer', sinD.filter(esRec)]].map(([t, sinH]) => sinH.length ? `<h2 class="h">${t}</h2><section class="panel p">${sinH.map(p => `<div class="est"><button class="ck" data-a="historia" data-id="${p.id}" aria-label="${docDe(p).si}: ${esc(p.nombre)}"><i></i></button><button class="cu" data-a="paciente" data-id="${p.id}"><b>${esc(p.nombre)}</b><small>${esc(cap(lugar(p)))}</small></button></div>`).join('')}</section>` : '').join('');
}

/* ---------------- entrega ---------------- */
function resumenPac(p, n){
  const l = ests(p.id), li = l.filter(e => e.estado === 'listo'), pe = l.filter(e => e.estado === 'pendiente'), nt = DB.de('notas', p.id).sort((a, b) => a.created_at < b.created_at ? -1 : 1), t = k => li.filter(e => e.tipo === k).map(e => e.descripcion + (valsTxt(e) ? ` (${valsTxt(e)})` : ''));
  const ft = [...new Set(fotosDe(p.id).map(f => f.estudio))], ev = evolucion(p.id);
  return [`*${n ? n + '. ' : ''}${p.nombre}*${p.edad != null ? `, ${p.edad} AÑOS` : ''}${p.cama ? `, ${camaTxt(p)}` : ''}${p.prioridad !== 'estable' ? ` — ${PRIORIDADES[p.prioridad]}` : ''}`,
    `${esEsp(p) ? 'MOTIVO' : 'IDX'}: ${dxLineas(p).length > 1 && !dxLineas(p).some(x => conNumero.test(x)) ? dxCorto(p) : dxLineas(p).join('\n') || (esEsp(p) ? 'SIN ANOTAR' : 'SIN DIAGNÓSTICO')}`, `${esEsp(p) ? `RECIBIDA: ${fmtFH(p.ingreso)}` : p.origen === 'recibido' && ingDe(p) ? `INGRESO: ${verF(ingDe(p))}` : `${delReporte(p) ? 'RECIBIDO' : 'INGRESO'}: ${fmtFH(p.ingreso)}`}`, p.estado === 'operado' && `*${situacion(p)}*${p.operado_at ? ` (${fmtFH(p.operado_at)})` : ''}`, ...lineasControl(p), p.antecedentes && `ANTECEDENTES: ${p.antecedentes}`, t('lab').length && `LABORATORIOS: ${lista(t('lab'))}`, ev.length && `EVOLUCIÓN: ${ev.join(' · ')}`, t('img').length && `IMÁGENES: ${lista(t('img'))}`,
    t('val').length && lista(t('val')), t('otro').length && `HECHO: ${lista(t('otro'))}`, planDe(p).length && `PLAN: ${lista(planDe(p))}`, pe.length && `*PENDIENTE:* ${lista(pe.map(e => e.descripcion + (e.hora ? ` (${fmtHora(e.hora)})` : '')))}`, esEsp(p) ? U(p.historia_lista ? areaDe(p.area).si : areaDe(p.area).no) : `${U(docDe(p).n)}: ${p.historia_lista ? 'LISTA' : 'PENDIENTE'}`,
    ft.length && `FOTOS: ${lista(ft)}`, nt.length && `NOTAS: ${nt.map(x => x.texto).join(' / ')}`].filter(Boolean).join('\n');
}
function textoEntrega(){
  const g = G(), l = activos(); let n = 0;
  const fuera = APARTADOS.slice(2).map(([k, t]) => { const x = pacs().filter(p => apDe(p) === k); return x.length ? `*${t} (${x.length})*\n${x.map(p => `${p.nombre}: ${dxCorto(p) || 'SIN DIAGNÓSTICO'}${k === 'otro' ? `, ${situacion(p)}` : ''}`).join('\n')}` : ''; });
  return `*ENTREGA DE GUARDIA, CIRUGÍA GENERAL*\n${tituloG(g.fecha)} (${rangoG(g.fecha)})\n${pl(l.length, 'PACIENTE')}\n\n` + AREAS.map(z => { const x = l.filter(p => p.area === z.id); return x.length ? `*${z.n} (${x.length})*\n\n${x.map(p => resumenPac(p, ++n)).join('\n\n')}` : ''; }).concat(fuera, ESPECIALES.map(z => { const x = especiales(z.id); return x.length ? `*${U(z.varios)} (${x.length})*\n${x.map(p => `${p.nombre}${p.edad != null ? `, ${p.edad} AÑOS` : ''}${p.cama ? ` (${p.cama})` : ''}: ${U(p.historia_lista ? z.si : z.no)}`).join('\n')}` : ''; })).filter(Boolean).join('\n\n');
}
function vEntrega(){
  const g = G(), l = activos(), rep = `<button class="btn am rpt" data-a="reporte">${ic('archivo')}<span>Reporte de la emergencia<small>Se arma solo, listo para enviar</small></span>${ic('der')}</button>`;
  if (!l.length) return rep + `<div class="vacio">${ic('entrega')}<b>Nada que entregar</b>No hay pacientes activos en esta guardia.</div>`;
  const sinD = l.filter(p => !p.historia_lista), falta = sinD.length, nr = sinD.filter(esRec).length, np = l.reduce((n, p) => n + pends(p.id).length, 0);
  return rep + `<section class="resu"><b>${l.length}</b><span>${l.length === 1 ? 'paciente' : 'pacientes'} para entregar</span><p>${falta || np ? `Quedan por hacer: ${lista([np && pl(np, 'pendiente'), falta - nr && pl(falta - nr, 'historia'), nr && (nr === 1 ? '1 nota de recepción' : `${nr} notas de recepción`)].filter(Boolean))}.` : 'Sin pendientes, y con las historias y notas de recepción listas.'}</p>
      <button class="btn tr" data-a="enviarEntrega">${ic('compartir')}Enviar resumen de la guardia</button><button class="btn tr" data-a="copiarEntrega">${ic('copiar')}Copiar texto</button></section>
    ${porSala(l, p => { const nf = fotosDe(p.id).length; return `<div class="op"><button class="cu" data-a="paciente" data-id="${p.id}"><b>${esc(p.nombre)}</b><small>${esc(dxCorto(p))}</small></button>${nf ? `<button class="mini" data-a="compartirFotos" data-id="${p.id}">${ic('compartir')}${pl(nf, 'foto')}</button>` : '<small class="gris">Sin fotos</small>'}</div>`; })}
    <button class="btn ${g.entregada_at ? 'sua' : ''}" style="margin-top:24px" data-a="entregada">${g.entregada_at ? `Entregada ${fmtFH(g.entregada_at)}. Toca para reabrir` : `${ic('ok')}Marcar guardia como entregada`}</button>`;
}

/* ---------------- más: grupo y cuenta ---------------- */
function vMas(){
  const g = DB.get('grupos', S.grupo), m = DB.m.miembros.filter(x => x.grupo_id === S.grupo), adm = soyAdmin(), pe = m.filter(x => x.estado === 'pendiente'), ac = m.filter(x => x.estado === 'activo'), otros = misGrupos().filter(x => x.id !== S.grupo);
  const anio = x => { const p = DB.get('perfiles', x.perfil_id); return p && p.anio || ''; };
  const yo = `<section class="panel p yo"><i class="avatar">${esc(iniciales(S.me.nombre))}</i><span><b>${esc(persona(S.me.nombre))}</b><small>${esc(S.me.anio)}</small></span><button class="mini" data-a="perfil">Editar</button></section>`;
  return `${pe.length && adm ? `<section class="panel p pide"><h2><span>Piden entrar al grupo</span></h2>${pe.map(x => `<p><b>${aut(x.perfil_id)}</b> ${esc(anio(x))}</p><div class="dos"><button class="btn am" data-a="aprobar" data-id="${x.id}">Dar acceso</button><button class="btn sua" data-a="quitar" data-id="${x.id}">Rechazar</button></div>`).join('')}</section>` : ''}
    <section class="invita"><p>Código para invitar a tu equipo</p><div class="codigo">${esc(g.codigo)}</div><button class="btn am" data-a="invitar">${ic('compartir')}Enviar invitación</button></section>
    <h2 class="h">Integrantes</h2><section class="panel p">${ac.sort((a, b) => anio(a) < anio(b) ? 1 : -1).map(x => `<div class="miem"><i class="avatar">${esc(iniciales(nombreDe(x.perfil_id)))}</i><span><b>${aut(x.perfil_id)}</b><small>${esc(anio(x))}${x.rol === 'admin' ? ', administrador' : ''}</small></span>${adm && x.perfil_id !== S.me.id ? `<button class="mini" data-a="miembro" data-id="${x.id}">Cambiar</button>` : ''}</div>`).join('')}</section>
    <h2 class="h">Otros grupos</h2><p class="gris">Cada grupo tiene sus propias guardias. Nadie ve las de un grupo al que no pertenece.</p>${otros.map(x => `<button class="op" data-a="cambiarGrupo" data-id="${x.id}">${ic('gente')}<span>${esc(persona(x.nombre))}</span>Entrar</button>`).join('')}
      <div class="dos"><button class="btn sua" data-a="hojaGrupo" data-k="crear">Crear grupo</button><button class="btn sua" data-a="hojaGrupo" data-k="unir">Tengo un código</button></div>
    ${vAvisos()}
    <h2 class="h">Mi cuenta</h2>${yo}<button class="btn sua" data-a="salir">Cerrar sesión</button><button class="btn pel" data-a="salirGrupo">Salir de ${esc(persona(g.nombre))}</button>
    ${adm && S.guardia ? `<button class="btn pel" data-a="borrarGuardia">${ic('borrar')}Eliminar la carpeta del ${tituloG(G().fecha).toLowerCase()}</button>` : ''}<p class="cred" style="margin-top:18px">Versión ${VERSION}</p>${cred}`;
}

/* ---------------- hojas y diálogos ---------------- */
function hoja(html){ const r = $('#sheet-root'); const viejo = r.querySelector('.hoja'), y = viejo ? viejo.scrollTop : 0; r.innerHTML = `<div class="velo" data-a="cerrarHoja"></div><div class="hoja" role="dialog" aria-modal="true" ${viejo ? 'style="animation:none"' : ''}><button class="ib x" data-a="cerrarHoja" aria-label="Cerrar">${ic('x')}</button>${html}</div>`; r.classList.add('open'); r.querySelector('.hoja').scrollTop = y; llenarFotos(); }
function cerrarHoja(){ const r = $('#sheet-root'); if (!r.classList.contains('open')) return; S.op = null; r.classList.remove('open'); r.innerHTML = ''; if (S.up){ S.up.items.forEach(i => URL.revokeObjectURL(i.url)); S.up = null; } S.sh = null; if (S.sucio) repintar(); }
let dlgR;
function preguntar(msg, si, malo){ const r = $('#dlg-root'); r.innerHTML = `<div class="velo" data-a="dlgNo"></div><div class="dlg" role="alertdialog"><p>${msg}</p><div class="dos" style="margin-top:16px"><button class="btn sua" data-a="dlgNo">Cancelar</button><button class="btn ${malo ? 'pel' : ''}" data-a="dlgSi">${si}</button></div></div>`; r.classList.add('open'); return new Promise(res => { dlgR = res; }); }
function cerrarDlg(v){ const r = $('#dlg-root'); r.classList.remove('open'); r.innerHTML = ''; if (dlgR){ const f = dlgR; dlgR = null; f(v); } }

function hojaEstudio(id){
  const e = DB.get('estudios', id), ft = fotosEst(e); S.ed = { id, valores:{ ...(e.valores || {}) } };
  hoja(`<h3>${esc(e.descripcion)}</h3>${ft.length ? `<div style="margin-top:14px">${gridFotos(DB.get('pacientes', e.paciente_id), ft)}</div>` : ''}<button class="btn sua" data-a="fotoEst" data-id="${id}">${ic('camMas')}${ft.length ? 'Subir otra foto' : 'Subir foto'}</button>${e.tipo === 'lab' && camposDe(e.descripcion).length ? `<span class="f">Valores</span>${inputsVal(e.descripcion, e.valores, '')}` : ''}
    <label class="f" for="e-r">Resultado u observación</label><textarea class="i" id="e-r">${esc(e.resultado || '')}</textarea>
    ${e.estado === 'pendiente' ? `<label class="f" for="e-h">¿A qué hora toca? (opcional)</label><div class="chips" style="margin-bottom:8px">${[1, 2, 4, 6].map(h => `<button class="chip" data-a="enHoras" data-h="${h}">en ${h} H</button>`).join('')}</div><input class="i" id="e-h" type="datetime-local" value="${e.hora ? paraInput(e.hora) : ''}">` : ''}
    ${e.estado === 'pendiente' ? '<button class="btn am" data-a="guardarEst" data-listo="1">Marcar listo</button><button class="btn sua" data-a="guardarEst">Guardar y dejar pendiente</button>' : '<button class="btn am" data-a="guardarEst">Guardar</button>'}
    <button class="btn pel" data-a="borrarEst" data-id="${id}">${ic('borrar')}Quitar</button>`);
}
function hojaAgregar(k){
  const p = DB.get('pacientes', vista().pid); if (k){ S.ag = { k, est:{} }; S.otrasRx = false; } const a = S.ag, ya = new Set(ests(p.id).filter(e => e.estado === 'pendiente').flatMap(e => [e.descripcion, ...partesLab(e.descripcion)])), op = { lab:LABS, img:[], val:VALS, otro:[] }[a.k].filter(d => !ya.has(d));
  const txt = valor('ag-o'), nl = a.k === 'lab' ? Object.values(a.est).filter(x => x.tipo === 'lab').length : 0, una = nl > 1 && a.una !== false;
  hoja(`<h3>Agregar a ${esc(p.nombre)}</h3><div class="chips" style="margin:14px 0">${Object.entries(TIPOS).map(([t, n]) => `<button class="chip ${a.k === t ? 'on' : ''}" data-a="agTipo" data-k="${t}">${cap(n)}</button>`).join('')}</div>
    ${a.k === 'otro' ? '' : bloqueEst(a.est, []) + (a.k === 'img' ? chipsImg(a.est, p.diagnostico, p.trauma, ya) : chipsEst(a.k, op, a.est))}
    <label class="f" for="ag-o">Otro (escríbelo)</label><input class="i" id="ag-o" value="${esc(txt)}" placeholder="${{ lab:'Ej: troponina', img:'Ej: Rx de fémur', val:'Ej: valoración por ORL', otro:'Ej: pasar sonda Foley' }[a.k]}">${nl > 1 ? `<div class="sn unah"><span>Vienen en una sola hoja</span><div>${[[0, 'No'], [1, 'Sí']].map(([v, n]) => `<button class="${una === !!v ? 'on' : ''}" data-a="agUna" data-v="${v}" aria-pressed="${una === !!v}">${n}</button>`).join('')}</div></div>${una ? `<p class="chico gris">Queda un solo cuadro: ${esc(partesLab(unirLabs(Object.keys(a.est).filter(d => a.est[d].tipo === 'lab'))).map(cap).join(' / '))}</p>` : ''}` : ''}<button class="btn am" data-a="guardarAg">Agregar</button>${nl === 1 || una ? `<button class="btn sua" data-a="guardarAg" data-foto="1">${ic('camMas')}Agregar y subir la foto</button>` : ''}`);
}
function hojaMover(){
  const p = DB.get('pacientes', vista().pid), m = S.mv || (S.mv = { area:p.area, cama:p.cama || '' }), z = areaDe(m.area);
  hoja(`<h3>${esEsp(p) ? `${esc(p.nombre)} pasa a cirugía` : `Mover a ${esc(p.nombre)}`}</h3>${esEsp(p) ? '<p class="chico gris">Sale de esta lista y queda como paciente de la emergencia.</p>' : ''}${AREAS.map(a => `<button class="op sal ${a.id === m.area ? 'on' : ''}" ${sen(a.id)} data-a="mvArea" data-v="${a.id}">${ic(a.ic)}<span>${cap(a.n)}</span>${a.id === p.area ? '<small>Está aquí</small>' : ''}</button>`).join('')}
    <label class="f" for="mv-c">Cama${z.camas ? ` (1 a ${z.camas})` : ''}</label><input class="i" id="mv-c" value="${esc(m.cama)}"><button class="btn am" data-a="guardarMv">Guardar ubicación</button>`);
}
function hojaPlan(){ const o = valor('pn-o'); hoja(`<h3>Plan</h3><div style="margin-top:14px">${chipsPlan(S.pn)}</div><label class="f" for="pn-o">Otro</label><input class="i" id="pn-o" value="${esc(o)}"><button class="btn am" data-a="guardarPlan">Guardar plan</button>`); }
function hojaOperado(){
  const p = P(); if (!S.op) S.op = p.estado === 'operado' ? p.area : 'piso5';   // por lo general sube a 5to piso; si no hay cama, elige otra sala
  hoja(`<h3>${esc(p.nombre)} ya se operó</h3><label class="f" for="op-c">¿Qué cirugía se hizo?</label><input class="i" id="op-c" value="${esc(p.cirugia || '')}"><div class="chips normal" style="margin-top:8px">${CIRUGIAS.map(c => `<button class="chip" data-a="opCir" data-d="${c}">${cap(c)}</button>`).join('')}</div>
    <label class="f" for="op-f">Fecha y hora</label><input class="i" id="op-f" type="datetime-local" value="${paraInput(p.operado_at || Date.now())}"><span class="f">¿En qué sala quedó?</span><div class="chips">${AREAS.map(a => `<button class="chip ${S.op === a.id ? 'on' : ''}" data-a="opSala" data-v="${a.id}">${cap(a.c)}</button>`).join('')}</div>
    <label class="f" for="op-b">Cama</label><input class="i" id="op-b" value="${esc(S.op === p.area ? p.cama || '' : '')}"><button class="btn am" data-a="guardarOp">Pasar a operados</button>`);
}
function cambiarSit(x){ const p = P(), de = lugar(p), antes = p.estado; DB.update('pacientes', p.id, x); log(p, x.estado === 'activo' ? 'lo volvió a "se mantienen"' : `${antes === x.estado ? 'corrigió' : 'marcó'}: ${situacion(p)}${x.estado === 'operado' ? `, ${fmtFH(p.operado_at)}` : ''}${lugar(p) !== de ? `. Ahora en ${lugar(p)}` : ''}`); S.op = null; cerrarHoja(); repintar(); toast(cap(situacion(p))); }
/* Traer un paciente que sigue ingresado: copia la ficha con sus estudios y placas; la carpeta anterior no cambia */
function hojaTraer(){
  const ya = new Set(pacs().concat(especiales()).map(p => norm(p.nombre) + '|' + (p.cedula || ''))), gs = guardiasGrupo().filter(g => g.id !== S.guardia).slice(0, 12);
  const h = gs.map(g => { const l = pacs(g.id).concat(especiales('cura', g.id).filter(p => !p.historia_lista)).filter(p => p.nombre === 'Sin identificar' || !ya.has(norm(p.nombre) + '|' + (p.cedula || ''))).sort(orden); return l.length ? `<h2 class="h">${cap(tituloG(g.fecha))}</h2>${l.map(p => `<button class="op" data-a="traerPac" data-id="${p.id}"><span>${esc(p.nombre)}<small>${esc([dxCorto(p), cap(areaDe(p.area).c)].filter(Boolean).join(', '))}</small></span>Traer</button>`).join('')}` : ''; }).join('');
  hoja(`<h3>Traer de otra guardia</h3><p class="chico gris" style="margin-top:6px">Se copia con sus laboratorios y fotos. La carpeta anterior queda igual.</p>${h || '<div class="vacio"><b>No hay pacientes para traer</b></div>'}`);
}
function traerPac(id){
  const o = DB.get('pacientes', id), g0 = DB.get('guardias', o.guardia_id), { id:_, created_at, created_by, updated_at, updated_by, destino, egreso_at, ...r } = o;
  const p = DB.insert('pacientes', { ...r, guardia_id:S.guardia, origen:'recibido', estado:'activo', ...(esEsp(o) ? {} : { historia_lista:false, historia_por:null, historia_at:null }), operado_at:cxPropia(o) ? o.operado_at : null, diagnostico:o.estado === 'operado' ? U(R.diag(o).map(x => x.replace(/^\d+\.\s+/, '')).join('\n')) || null : o.diagnostico }), ref = {};
  const es = DB.de('estudios', id); if (es.length) DB.insert('estudios', es.map(e => { const n = uuid(); ref[e.id] = n; return { ...e, id:n, guardia_id:p.guardia_id, paciente_id:p.id, created_by:null }; }));
  const fs = fotosDe(id); if (fs.length) DB.insert('fotos', fs.map(f => ({ guardia_id:p.guardia_id, paciente_id:p.id, estudio_id:ref[f.estudio_id] || null, ruta:f.ruta, estudio:f.estudio, fecha:f.fecha, traida_de:f.traida_de || `${nombreDe(f.autor_id)}, ${fmtFH(f.created_at)}` })));
  const ns = DB.de('notas', id); if (ns.length) DB.insert('notas', ns.map(n => ({ guardia_id:p.guardia_id, paciente_id:p.id, texto:`${n.texto}\n(${nombreDe(n.autor_id)}, ${fmtFH(n.created_at)})` })));
  if (o.origen === 'nuevo' && !esEsp(o)) guardarReg(p, 'fe', { ing:ingDe(o) });   // aquí ya no es ingreso nuevo: se guarda cuándo ingresó de verdad
  log(p, `trajo a ${p.nombre} de la guardia ${tituloG(g0.fecha)}`); return p;
}

/* ---------------- fotos: subir ---------------- */
function hojaFotoLabs(pid, labs){ S.fl = { pid, labs }; hoja(`<h3>${labs.length ? `Foto de ${esc(labs.map(cap).join(' / '))}` : 'Una foto con varios laboratorios'}</h3><div class="dos" style="margin-top:14px"><button class="btn am" data-a="flFoto" data-c="1">${ic('camMas')}Tomar foto</button><button class="btn sua" data-a="flFoto">${ic('galeria')}Galería</button></div><p class="chico gris" style="margin-top:10px">Antes de subirla puedes marcar o quitar laboratorios.</p>`); }
function pedirFotos(pid, est, camara, labs){ S.pf = { pid, est, labs }; const i = $(camara ? '#cam' : '#gal'); i.value = ''; i.click(); }
const hojaDe = p => p && esEsp(p) ? areaDe(p.area).n : '';   // la foto de una interconsulta es, de entrada, su hoja
async function recibirFotos(files){
  const c = S.pf; S.pf = null; if (!c || !files.length) return;
  if (c.pid === 'form'){   // hoja de interconsulta: se guarda junto con el paciente
    const l = []; for (const f of files) if (!f.type || /^image\//.test(f.type)){ const i = { base:await reducir(f, 4000, 0.95), estudio:'INFORME' }; await autoRecorte(i); const blob = i.rec || await reducir(i.base); if (i.url1) URL.revokeObjectURL(i.url1); l.push({ blob, url:URL.createObjectURL(blob) }); }
    try{ if (window.Android && Android.limpiarCamara) Android.limpiarCamara(); }catch(e){}
    if (!l.length) throw new ErrApp('Ese archivo no es una foto'); if (S.f){ S.f.hojas = (S.f.hojas || []).concat(l); S.f.toco = true; repForm(); } return;
  }
  toast(files.length > 1 ? 'Arreglando las fotos…' : 'Arreglando la foto…'); const items = []; for (const f of files){ if (f.type && !/^image\//.test(f.type)) continue; const base = await reducir(f, 4000, 0.95); items.push({ base, url0:URL.createObjectURL(base), estudio:c.est ? c.est.descripcion : hojaDe(DB.get('pacientes', c.pid)), labs:c.labs ? c.labs.slice() : c.est && c.est.tipo === 'lab' ? partesLab(c.est.descripcion) : null }); if (items[items.length - 1].labs) ponerLabs(items[items.length - 1]); }
  try{ if (window.Android && Android.limpiarCamara) Android.limpiarCamara(); }catch(e){}
  if (!items.length) throw new ErrApp('Ese archivo no es una foto');
  for (const i of items) await autoRecorte(i);
  S.up = { pid:c.pid, items, fecha:hoyISO() }; hojaSubir();
}
/* Cada foto se arregla según lo que es (ESC.tipo): la placa se recorta; la hoja se recorta, se pone derecha y se limpia como en un escáner.
   Se muestra antes de subir y todo se puede corregir. mano.q / mano.giro / mano.scan: lo que ya decidió la persona no se vuelve a tocar */
async function componer(i, lista){
  const corte = i.q && !i.q.every((p, n) => Math.abs(p[0] - REC.TODO[n][0]) + Math.abs(p[1] - REC.TODO[n][1]) < .02); i.corte = !!corte;
  if (!corte && !i.giro && !i.scan) i.rec = null;
  else { let c = corte ? lista || await REC.aplicar(i.base, i.q) : ESC.lienzo(await cargarImg(i.base), 2200); c = ESC.girar(c, i.giro || 0); if (i.scan) ESC.limpiar(c); i.rec = await aJpeg(c, 0.88); }
  if (i.url1) URL.revokeObjectURL(i.url1); i.url1 = i.rec ? URL.createObjectURL(i.rec) : ''; i.visto = false;
}
async function autoRecorte(i){
  let t = ESC.tipo(i.estudio); const sin = !U(i.estudio), cl = t === 'placa' ? U(i.estudio) : sin ? '?' : t; if (cl === (i.clase || '')) return; i.clase = cl; const m = i.mano || (i.mano = {});
  try{
    const img = (t || sin) && await cargarImg(i.base);
    /* todavía no se sabe qué estudio es: si se distingue una hoja, ya se muestra recortada y derecha */
    if (sin){ if (i.detH === undefined){ const d = ESC.hoja(img); if (d) i.detH = d.q; } if (i.detH) t = 'hoja'; } i.tipo = t;
    if (!m.q){ if (t === 'placa' && i.detP === undefined){ const d = await REC.detectar(i.base); i.detP = d && d.q; } if (t === 'hoja' && i.detH === undefined){ const d = ESC.hoja(img) || await REC.detectar(i.base); i.detH = d && d.q; } i.q = t === 'placa' ? i.detP : t === 'hoja' ? i.detH : null; }
    /* se pone derecha sola: la hoja por sus renglones, la placa de tórax o de abdomen por su forma */
    let lz = null; if (!m.giro){ const c = t && (i.q ? lz = await REC.aplicar(i.base, i.q) : ESC.lienzo(img, 1100)), r = t === 'hoja' ? { n:ESC.vueltas(c, !i.q) } : t === 'placa' ? ESC.vueltasRx(c, i.estudio) : { n:0 }; i.giro = r.n; i.duda = !!r.duda; }
    if (!m.scan) i.scan = t === 'hoja' && !sin; await componer(i, lz);
  }catch(e){ console.error(e); if (!m.q) i.q = null; if (!m.giro) i.giro = 0; i.duda = false; if (!m.scan) i.scan = false; i.rec = null; i.corte = false; if (i.url1) URL.revokeObjectURL(i.url1); i.url1 = ''; }
}
const recHTML = (i, n) => `<img src="${i.url1 || i.url0}" alt="Así se guardará la foto">`;
const recBot = (i, n) => `<button data-a="recortar" data-n="${n}">${ic('recorte')}${i.corte ? 'Ajustar' : 'Recortar'}</button><button data-a="girarFoto" data-n="${n}">${ic('girar')}Girar</button><button class="${i.scan ? 'on' : ''}" data-a="escanear" data-n="${n}" aria-pressed="${!!i.scan}">${ic('escaneo')}Escáner</button>`;
const recTxt = i => { const l = [i.corte && 'recortada', i.giro && 'girada', i.scan && 'aclarada'].filter(Boolean); const d = i.duda ? ' Si no quedó derecha, toca Girar.' : ''; return l.length ? `${cap(lista(l))}.${d || ' Revisa que se vea completa.'}` : i.tipo ? `No se distingue el borde. Puedes recortarla tú.${d}` : ''; };
function pintarRec(n){ const i = S.up && S.up.items[n], e = $(`[data-rec="${n}"]`); if (!e) return; e.innerHTML = recHTML(i, n); const b = $(`[data-recb="${n}"]`); if (b) b.innerHTML = recBot(i, n); $(`[data-rect="${n}"]`).textContent = recTxt(i); i.visto = true; }
/* foto de laboratorios: i.labs son los que trae la hoja */
function ponerLabs(i){ i.otro = false; i.estudio = unirLabs(i.labs) || 'LABORATORIOS'; }
function hojaSubir(){
  const u = S.up, p = DB.get('pacientes', u.pid), pe = [...new Set(pends(p.id).filter(e => e.tipo !== 'otro' && e.tipo !== 'lab').map(e => e.descripcion))], fuera = l => l.filter(d => !pe.includes(d)), labP = [...new Set(pends(p.id).filter(e => e.tipo === 'lab').flatMap(e => partesLab(e.descripcion)))];
  const grupo = (t, l, s) => l.length ? `<optgroup label="${t}">${l.map(d => `<option value="${esc(d)}" ${d === s ? 'selected' : ''}>${esc(cap(d))}</option>`).join('')}</optgroup>` : '', otras = [hojaDe(p) || RESUMEN, 'VALORACIÓN','INFORME'].filter(Boolean), im = imgsDe(p.diagnostico, p.trauma), todas = pe.concat(IMGS, otras);
  hoja(`<h3>${pl(u.items.length, 'foto')} de ${esc(p.nombre)}</h3><p class="gris">Al pie de cada foto saldrá <b>${esc(rotuloDe({ estudio:'', fecha:u.fecha }, p)[0])}</b>, el estudio y la fecha.</p>
    ${u.items.map((i, n) => { if (i.estudio && !i.labs && !todas.includes(i.estudio)) i.otro = true; i.visto = true; return `<div class="up"><div class="rec" data-rec="${n}">${recHTML(i, n)}</div><div><select class="i" data-up="${n}" aria-label="¿Qué estudio es?"><option value="">¿Qué estudio es?</option>${grupo('Pendientes', pe, i.estudio)}<option value="LABORATORIOS" ${i.labs ? 'selected' : ''}>Laboratorios</option>${grupo('Imágenes', fuera(im), i.estudio)}${grupo('Otras imágenes', fuera(IMGS.filter(d => !im.includes(d))), i.estudio)}${grupo('Otras', otras, i.estudio)}<option value="*" ${i.otro ? 'selected' : ''}>Otro (escribir)</option></select>${i.otro ? `<input class="i" style="margin-top:6px" data-upo="${n}" placeholder="Ej: Rx de fémur derecho" value="${esc(i.estudio)}">` : ''}<p class="chico gris" data-rect="${n}">${recTxt(i)}</p></div><div class="recb" data-recb="${n}">${recBot(i, n)}</div>${i.labs ? `<div class="upl"><b>¿Qué trae esta hoja?</b><p class="chico gris">Marca todos los que salen. Los pendientes quedan listos.</p><div class="chips normal">${[...new Set(labP.concat(i.labs, LABS))].map(d => `<button class="chip ${i.labs.includes(d) ? 'on' : ''}" data-a="upLab" data-n="${n}" data-d="${esc(d)}" aria-pressed="${i.labs.includes(d)}">${esc(cap(d))}</button>`).join('')}</div></div>` : ''}</div>`; }).join('')}
    <label class="f" for="up-f">Fecha en que se hizo</label><input class="i" id="up-f" type="date" max="${hoyISO()}" value="${u.fecha}"><button class="btn am" data-a="subir">Subir ${u.items.length > 1 ? 'fotos' : 'foto'}</button>`);
}
/* los renglones que cubre una hoja: primero los pendientes; lo que nadie había anotado entra en un solo cuadro */
function filasLab(p, labs, ya){
  const tr = x => partesLab(x.descripcion).some(d => labs.includes(d)), es = pends(p.id).filter(x => x.tipo === 'lab' && tr(x)), hay = () => new Set(es.flatMap(x => partesLab(x.descripcion)));
  es.forEach(x => { const d = partesLab(x.descripcion), no = d.filter(y => !labs.includes(y)); if (!no.length) return;   // la hoja no trae todo: lo que falta sigue pendiente
    crear('estudios', p, { tipo:'lab', descripcion:unirLabs(no), estado:'pendiente', hora:x.hora || null }); DB.update('estudios', x.id, { descripcion:unirLabs(d.filter(y => labs.includes(y))) }); });
  ests(p.id).filter(x => x.tipo === 'lab' && x.estado === 'listo' && tr(x) && !partesLab(x.descripcion).some(d => hay().has(d)) && (!fotosEst(x).length || Date.now() - new Date(x.listo_at) < 3e5)).forEach(x => es.push(x));
  const h = hay(), falta = labs.filter(d => !h.has(d)); if (falta.length) es.push(crear('estudios', p, { tipo:'lab', descripcion:unirLabs(falta), ...ya }));
  return es;
}
async function subirFotos(){
  const u = S.up, p = DB.get('pacientes', u.pid); u.fecha = valor('up-f') || hoyISO();
  if (u.items.some(i => !U(i.estudio))) throw new ErrApp('Indica qué estudio es cada foto');
  for (const [n, i] of u.items.entries()){ await autoRecorte(i); if (!i.visto){ pintarRec(n); if (i.rec) throw new ErrApp('Arreglé la foto. Revísala y toca subir otra vez.'); } }
  const hechos = [];
  for (const i of u.items){
    const est = U(i.estudio), busca = d => pends(p.id).find(x => x.descripcion === d) || ests(p.id).find(x => x.descripcion === d), ruta = `${S.grupo}/${p.id}/${uuid()}.jpg`;
    await DB.upload(ruta, i.rec || await reducir(i.base));
    const ya = { estado:'listo', listo_por:S.me.id, listo_at:new Date().toISOString() };
    const es = i.labs ? filasLab(p, i.labs, ya) : [busca(est)].filter(Boolean), e = es[0];
    crear('fotos', p, { estudio_id:e ? e.id : null, ruta, estudio:est, fecha:u.fecha });
    es.forEach(x => { if (x.estado === 'pendiente') DB.update('estudios', x.id, ya); });
    hechos.push(est);
  }
  log(p, `subió ${pl(hechos.length, 'foto')}: ${lista([...new Set(hechos)])}`);
  cerrarHoja(); if (vista().v === 'paciente') vista().t = hechos.every(d => d === RESUMEN) ? 'datos' : 'fotos'; pintar(); toast(DEMO || navigator.onLine !== false ? 'Foto guardada' : 'Guardada. Se enviará al volver la señal');
}

/* ---------------- fotos: compartir ---------------- */
function hojaCompartir(pid, ids){
  const p = DB.get('pacientes', pid), l = fotosDe(pid); const sin = l.filter(f => f.estudio !== RESUMEN);   // el resumen de ingreso sólo se envía si lo marcan
  S.sh = { pid, sel:new Set(ids || (sin.length ? sin : l).map(f => f.id)) }; prepararSh(); hojaSh(p, l);
}
function hojaSh(p, l){
  const s = S.sh, n = s.sel.size;
  hoja(`<h3>Compartir fotos</h3><p class="chico gris" style="margin:6px 0 12px">${esc(p.nombre)}. Toca una foto para quitarla o ponerla.</p>${gridFotos(p, l, 'shSel', s.sel)}<button class="btn am" data-a="shEnviar" ${n && s.files ? '' : 'disabled'}>${ic('compartir')}${!n ? 'Elige al menos una' : s.files ? `Enviar ${pl(n, 'foto')}` : 'Preparando…'}</button>`);
}
/* Se preparan antes de tocar "enviar": el iPhone sólo abre su menú de compartir justo al tocar */
async function prepararSh(){
  const s = S.sh, p = DB.get('pacientes', s.pid), v = s.v = (s.v || 0) + 1; s.files = null;
  try{
    const files = []; let n = 0;
    for (const f of fotosDe(s.pid).filter(f => s.sel.has(f.id))){ const x = await ROT.de(f, p); files.push(new File([x.blob], `${norm(p.nombre + ' ' + f.estudio).replace(/[^A-Z0-9]+/g, '_')}_${fmtF(f.fecha).replace(/\//g, '-')}_${++n}.jpg`, { type:'image/jpeg' })); }
    if (S.sh !== s || s.v !== v) return; s.files = files;
  }catch(e){ if (S.sh === s) toast('No se pudieron bajar las fotos. Revisa la conexión.'); return; }
  if (S.sh === s && $('#sheet-root').classList.contains('open')) hojaSh(p, fotosDe(s.pid));
}
const a64 = b => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result.split(',')[1]); r.onerror = rej; r.readAsDataURL(b); });
/* sólo las fotos, sin mensaje: los datos ya van escritos al pie de cada una */
async function compartirArchivos(files){
  if (window.Android && Android.fotoCompartir){ Android.fotosNuevas(); for (const f of files) Android.fotoCompartir(f.name, await a64(f)); Android.fotosEnviar(''); return; }
  if (navigator.canShare && navigator.canShare({ files })) return navigator.share({ files });
  for (const f of files){ const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; a.click(); await new Promise(r => setTimeout(r, 300)); }
  toast('Fotos descargadas: este navegador no tiene menú de compartir');
}
async function compartirTexto(t){
  if (window.Android && Android.textoEnviar) return Android.textoEnviar(t);
  if (navigator.share) return navigator.share({ text:t });
  window.open('https://wa.me/?text=' + encodeURIComponent(t), '_blank', 'noopener');
}
async function copiar(t, msg){
  if (window.Android && Android.copiar) Android.copiar(t);
  else try{ await navigator.clipboard.writeText(t); }catch(e){ const a = document.createElement('textarea'); a.value = t; a.className = 'min'; document.body.append(a); a.select(); document.execCommand('copy'); a.remove(); }
  toast(msg, 4000);
}

/* ---------------- visor: acercar con dos dedos, invertir, pasar de una a otra ---------------- */
const Z = { k:1, x:0, y:0, pts:new Map() };
function verFoto(id){
  const f = DB.get('fotos', id), p = DB.get('pacientes', f.paciente_id), l = fotosDe(p.id), i = l.findIndex(x => x.id === id), v = $('#viewer');
  Object.assign(Z, { k:1, x:0, y:0, id }); Z.pts.clear();
  v.innerHTML = `<div class="vt"><button class="ib" data-a="cerrarVisor" aria-label="Cerrar">${ic('x')}</button><p><b>${esc(f.estudio)}</b><small>Subida por ${esc(f.traida_de || `${nombreDe(f.autor_id)}, ${fmtFH(f.created_at)}`)}</small></p></div>
    <div class="vb">${ROT.listo(f, p) ? `<img src="${ROT.listo(f, p)}" alt="${esc(f.estudio)}">` : 'Cargando…'}</div>
    <div class="vf"><button data-a="irFoto" data-id="${i > 0 ? l[i - 1].id : ''}" ${i > 0 ? '' : 'disabled'}>${ic('izq')}Anterior</button><button data-a="invertir">${ic('invertir')}Invertir</button><button data-a="editarFoto" data-id="${id}">${ic('editar')}Editar</button><button data-a="enviarFoto" data-id="${id}">${ic('compartir')}Enviar</button><button data-a="borrarFoto" data-id="${id}">${ic('borrar')}Borrar</button><button data-a="irFoto" data-id="${i < l.length - 1 ? l[i + 1].id : ''}" ${i < l.length - 1 ? '' : 'disabled'}>${ic('der')}Siguiente</button></div>`;
  v.classList.add('open');
  if (!ROT.listo(f, p)) ROT.de(f, p).then(x => { if (Z.id === id && v.classList.contains('open')) v.querySelector('.vb').innerHTML = `<img src="${x.url}" alt="${esc(f.estudio)}">`; }).catch(() => { if (Z.id === id && v.classList.contains('open')) v.querySelector('.vb').textContent = 'No se pudo bajar. Revisa la conexión.'; });
}
function cerrarVisor(){ const v = $('#viewer'); v.classList.remove('open'); v.innerHTML = ''; Z.id = null; if (S.sucio) repintar(); }
const zAplicar = () => { const i = $('#viewer .vb img'); if (!i) return; if (Z.k <= 1){ Z.k = 1; Z.x = Z.y = 0; } i.style.transform = `translate(${Z.x}px,${Z.y}px) scale(${Z.k})`; };
{ const v = $('#viewer'); let d0 = 0, t0 = 0, mov = 0;
  const pts = () => [...Z.pts.values()], dist = () => { const [a, b] = pts(); return Math.hypot(a.x - b.x, a.y - b.y); };
  v.addEventListener('pointerdown', e => { if (!e.target.closest('.vb')) return; Z.pts.set(e.pointerId, { x:e.clientX, y:e.clientY }); mov = 0; if (Z.pts.size === 2) d0 = dist(); });
  v.addEventListener('pointermove', e => { const a = Z.pts.get(e.pointerId); if (!a) return; const dx = e.clientX - a.x, dy = e.clientY - a.y; a.x = e.clientX; a.y = e.clientY; mov += Math.abs(dx) + Math.abs(dy);
    if (Z.pts.size === 2){ const d = dist(), n = Math.min(8, Math.max(1, Z.k * d / (d0 || d))), r = v.querySelector('.vb').getBoundingClientRect(), [p, q] = pts(), cx = (p.x + q.x) / 2 - r.left - r.width / 2, cy = (p.y + q.y) / 2 - r.top - r.height / 2; Z.x = cx - (cx - Z.x) * n / Z.k + dx / 2; Z.y = cy - (cy - Z.y) * n / Z.k + dy / 2; Z.k = n; d0 = d; }
    else if (Z.k > 1){ Z.x += dx; Z.y += dy; } zAplicar(); });
  const fin = e => { if (!Z.pts.delete(e.pointerId) || Z.pts.size || mov > 8) return; const t = Date.now(); if (t - t0 < 320){ const r = v.querySelector('.vb').getBoundingClientRect(), cx = e.clientX - r.left - r.width / 2, cy = e.clientY - r.top - r.height / 2; if (Z.k > 1) Z.k = 1; else { Z.k = 2.8; Z.x = -cx * 1.8; Z.y = -cy * 1.8; } zAplicar(); t0 = 0; } else t0 = t; };
  v.addEventListener('pointerup', fin); v.addEventListener('pointercancel', e => Z.pts.delete(e.pointerId));
  v.addEventListener('wheel', e => { if (!e.target.closest('.vb')) return; e.preventDefault(); Z.k = Math.min(8, Math.max(1, Z.k * (e.deltaY < 0 ? 1.15 : 0.87))); zAplicar(); }, { passive:false });
}

/* ---------------- acciones ---------------- */
const P = () => DB.get('pacientes', vista().pid);
const rpc = (f, b) => SB.req('/rest/v1/rpc/' + f, { method:'POST', headers:{ 'Content-Type':'application/json' }, body:JSON.stringify(b) });
const soloServidor = () => { if (DEMO) throw new ErrApp('En modo demo no hay grupos reales'); };
const A = {
  tab:e => tab(e.dataset.v), historial:() => { ir('historial'); const l = actGuardia(); if (l.length) LS.set('sg_leido:' + S.guardia, l[0].created_at); },
  async atras(){ if (vista().v === 'form' && S.f && S.f.toco && !await preguntar('¿Salir sin guardar?', 'Salir', true)) return; if (vista().v === 'form') S.f = null; atras(); },
  cerrarHoja, dlgNo:() => cerrarDlg(false), dlgSi:() => cerrarDlg(true), cerrarVisor,
  /* cuenta */
  pest:e => { S.auth = e.dataset.v; pintar(); },
  async ingresar(){ const email = valor('em').trim(), password = valor('pw'); if (!email || !password) throw new ErrApp('Escribe correo y contraseña'); SB.setSess(await SB.auth('token?grant_type=password', { email, password })); await entrar(); },
  async registrar(){
    const nombre = leerNombre(), anio = valor('anio'), email = valor('em').trim(), password = valor('pw'), cod = U(valor('cod'));
    if (!email) throw new ErrApp('Escribe tu correo'); if (password.length < 8) throw new ErrApp('La contraseña debe tener al menos 8 caracteres');
    const j = await SB.auth('signup', { email, password, data:{ nombre, anio } });
    S.codigo = cod; if (!j.access_token){ S.auth = 'in'; pintar(); throw new ErrApp('Cuenta creada. Confirma tu correo y luego ingresa.'); }
    SB.setSess(j); if (cod) await rpc('unirse_grupo', { p_codigo:cod }).catch(e => toast(e.message, 5000)); await entrar();
  },
  async verificar(){ await DB.sync(); elegirGrupo(); pintar(); if (!S.grupo) toast('Todavía no te han dado acceso'); },
  async guardarPerfil(){ const x = { nombre:leerNombre(), anio:valor('anio') }; DB.update('perfiles', S.me.id, x); S.me = DB.get('perfiles', S.me.id); cerrarHoja(); pintar(); },
  perfil:() => hoja(`<h3>Mis datos</h3>${campoNombre(S.me.nombre)}${campoAnio(S.me.anio)}<button class="btn am" data-a="guardarPerfil">Guardar</button>`),
  async salir(){ const n = DB.q.length; if (!await preguntar(n ? `Hay ${pl(n, 'Cambio')} sin enviar que <b>Se perderán</b>. ¿Cerrar sesión?` : '¿Cerrar sesión? Se borrará la copia de los pacientes de este teléfono.', 'Cerrar sesión', !!n)) return; if (!DEMO) await SB.raw('/auth/v1/logout?scope=local', { method:'POST' }).catch(() => {}); await DB.borrarTodo(); if (DEMO) return location.reload(); cerrarLocal(); },
  /* grupos */
  async crearGrupo(){ soloServidor(); const id = await rpc('crear_grupo', { p_nombre:valor('gnom') }); await DB.sync(); cerrarHoja(); usarGrupo(id); toast('Grupo creado. Envía el código a tu equipo.'); tab('mas'); },
  async unirse(){ soloServidor(); const n = await rpc('unirse_grupo', { p_codigo:valor('cod') }); await DB.sync(); cerrarHoja(); elegirGrupo(); pintar(); toast(`Solicitud enviada a ${n}`); },
  hojaGrupo:e => hoja(e.dataset.k === 'crear' ? '<h3>Crear grupo</h3><p class="chico gris" style="margin-top:6px">Para cuando cambies de equipo. Tus guardias anteriores siguen en su grupo.</p><label class="f" for="gnom">Nombre</label><input class="i" id="gnom" placeholder="Ej: guardia 2"><button class="btn am" data-a="crearGrupo">Crear grupo</button>' : '<h3>Entrar a un grupo</h3><label class="f" for="cod">Código</label><input class="i" id="cod" autocomplete="off"><button class="btn am" data-a="unirse">Pedir acceso</button>'),
  cambiarGrupo:e => { usarGrupo(e.dataset.id); tab('guardias'); },
  async salirGrupo(){ soloServidor(); if (!await preguntar(`¿Salir de <b>${esc(DB.get('grupos', S.grupo).nombre)}</b>? Dejarás de ver sus guardias. Tu nombre sigue en lo que hiciste.`, 'Salir', true)) return; await rpc('salir_grupo', { p_grupo:S.grupo }); await DB.sync(); elegirGrupo(); tab('guardias'); },
  invitar(){ const g = DB.get('grupos', S.grupo); return compartirTexto(`TE INVITO AL GRUPO *${g.nombre}* EN SURGYGUARDIA.\n\n1. ABRE: https://edgardocrps.github.io/surgyguardia/?g=${g.codigo}\n2. CREA TU CUENTA CON EL CÓDIGO *${g.codigo}*\n3. ESPERA A QUE TE DEMOS ACCESO\n\nIPHONE: ABRE EL ENLACE EN SAFARI, TOCA COMPARTIR Y LUEGO "AGREGAR A INICIO".`); },
  aprobar:e => { DB.update('miembros', e.dataset.id, { estado:'activo' }); pintar(); toast('Acceso dado'); },
  async quitar(e){ const m = DB.get('miembros', e.dataset.id); if (!await preguntar(`¿Quitar el acceso a <b>${esc(nombreDe(m.perfil_id))}</b>?`, 'Quitar', true)) return; DB.update('miembros', m.id, { estado:'retirado', rol:'residente' }); cerrarHoja(); pintar(); },
  miembro:e => { const m = DB.get('miembros', e.dataset.id); hoja(`<h3>${esc(nombreDe(m.perfil_id))}</h3><button class="btn sua" data-a="hacerAdmin" data-id="${m.id}">${m.rol === 'admin' ? 'Quitar como administrador' : 'Hacer administrador'}</button><button class="btn pel" data-a="quitar" data-id="${m.id}">Quitar del grupo</button>`); },
  hacerAdmin:e => { const m = DB.get('miembros', e.dataset.id); DB.update('miembros', m.id, { rol:m.rol === 'admin' ? 'residente' : 'admin' }); cerrarHoja(); pintar(); },
  /* guardias */
  abrirGuardia:e => crearGuardia(e.dataset.f), carpeta:e => abrirCarpeta(e.dataset.id),
  otraFecha:() => hoja(`<h3>Guardia de otro día</h3><label class="f" for="og">Día en que empieza</label><input class="i" id="og" type="date" value="${hoyISO()}"><button class="btn am" data-a="crearOtra">Abrir guardia</button>`),
  crearOtra:() => { const f = valor('og'); if (!f) throw new ErrApp('Elige el día'); cerrarHoja(); crearGuardia(f); },
  entregada:() => { const g = G(); DB.update('guardias', g.id, { entregada_at:g.entregada_at ? null : new Date().toISOString() }); repintar(); toast(g.entregada_at ? 'Guardia entregada' : 'Guardia reabierta'); },
  async borrarGuardia(){ const g = G(), n = pacs().length; if (!await preguntar(`¿Eliminar para siempre la guardia <b>${tituloG(g.fecha).toLowerCase()}</b> con ${pl(n, 'Paciente')} y sus fotos? La pierde todo el grupo.`, 'Eliminar', true)) return; const r = DB.m.fotos.filter(f => f.guardia_id === g.id).map(f => f.ruta); DB.remove('guardias', g.id); DB.removeFiles(r); S.guardia = DB.abierta = null; tab('guardias'); toast('Guardia eliminada'); },
  traer:hojaTraer, traerPac:e => { const p = traerPac(e.dataset.id); pintar(); hojaTraer(); toast(`${p.nombre}: ya está en esta guardia`); },
  /* salas y pacientes */
  sala:e => ir('sala', { area:e.dataset.area }), filtro:e => ir('filtro', { k:e.dataset.k, t:FILTROS[e.dataset.k][0] }), apartado:e => ir('apartado', { k:e.dataset.k, t:cap(APARTADOS.find(x => x[0] === e.dataset.k)[1]) }), paciente:e => ir('paciente', { pid:e.dataset.id }),
  nuevo:() => { if (!S.guardia) throw new ErrApp('Abre primero la guardia'); S.f = nuevoForm(vista().area || vista().k && vista().v === 'esp' && vista().k); if (vista().v === 'apartado' && SALIDAS.some(x => x[0] === vista().k)) S.f.sit = vista().k; ir('form'); },
  esp:e => ir('esp', { k:e.dataset.k }), nuevoEsp:e => { S.f = nuevoForm(e.dataset.k); ir('form'); },
  hojaCam:() => pedirFotos('form', null, true), hojaGal:() => pedirFotos('form', null, false), hojaQuitar:e => { const [h] = S.f.hojas.splice(+e.dataset.n, 1); URL.revokeObjectURL(h.url); repForm(); },
  /* reporte */
  reporte:() => { S.rep = {}; ir('reporte'); }, repOp:e => { const k = e.dataset.k; R.guardar({ [k]:!R.prefs()[k] }); S.rep = { eq:S.rep.eq, tipo:S.rep.tipo }; repForm(); }, repTipo:e => { S.rep = { eq:S.rep.eq, tipo:e.dataset.k }; repForm(); }, repMio:() => { R.escribir('ent', R.equipoMio()); R.soltar('ent'); S.rep = { eq:true, tipo:S.rep.tipo }; repForm(); }, repArmar:() => { S.rep = { tipo:S.rep.tipo }; repForm(); toast('Reporte al día'); },
  repEd:() => { S.rep.ed = !S.rep.ed; repForm(); }, repEnviar:() => compartirTexto(S.rep.txt), repCopiar:() => copiar(S.rep.txt, 'Reporte copiado'),
  pestP:e => { vista().t = e.dataset.k; const y = scrollY; pintar(); scrollTo(0, y); },
  editar:() => { const p = P(); S.f = { ...nuevoForm(), ...Object.fromEntries(Object.entries(p).map(([k, v]) => [k, v == null ? '' : v])), ingreso:paraInput(p.ingreso) }; ir('form', { id:p.id }); },
  setF:e => { const f = S.f, { k, v } = e.dataset; f[k] = k === 'sexo' && f[k] === v ? '' : v; f.toco = true; repForm(); },
  paquete:e => paquete(e.dataset.k), sinSignos:() => { S.f.notaRep = 'PACIENTE QUIEN INGRESA SIN SIGNOS VITALES'; S.f.toco = true; repForm(); },
  otrasRx:() => { S.otrasRx = true; vista().v === 'form' ? repForm() : hojaAgregar(); },
  ciclo:e => { const { d, t } = e.dataset; if (vista().v === 'form'){ cicloEst(S.f.est, d, t); S.f.toco = true; repForm(); } else { cicloEst(S.ag.est, d, t); hojaAgregar(); } },
  guardar:e => guardarForm(!!e.dataset.otro),
  prioridad:e => { const p = P(), k = e.dataset.k; if (p.prioridad === k) return; DB.update('pacientes', p.id, { prioridad:k }); log(p, 'cambió estado a ' + PRIORIDADES[k]); repintar(); },
  historia:e => { const p = e.dataset.id ? DB.get('pacientes', e.dataset.id) : P(), v = !p.historia_lista; DB.update('pacientes', p.id, { historia_lista:v, historia_por:v ? S.me.id : null, historia_at:v ? new Date().toISOString() : null }); const z = areaDe(p.area), E = esEsp(p); log(p, E ? `marcó la ${z.n.toLowerCase()}: ${(v ? z.si : z.no).toLowerCase()}` : `marcó la ${docDe(p).n.toLowerCase()} ${v ? 'lista' : 'como pendiente'}`); repintar(); toast(E ? (v ? z.si : z.no) : v ? docDe(p).si : `${docDe(p).n} pendiente`); },
  copiarHist:() => { const p = P(); return copiar([`NOMBRE: ${p.nombre}`, p.cedula && `CÉDULA: ${p.cedula}`, p.edad != null && `EDAD: ${p.edad} AÑOS`, p.telefono && `TELÉFONO: ${p.telefono}`].filter(Boolean).join('\n') + '\n' + resumenPac(p).split('\n').slice(1).filter(x => !/^(HISTORIA|NOTA DE RECEPCIÓN|FOTOS):/.test(x)).join('\n').replace(/\*/g, ''), 'DATOS COPIADOS: PÉGALOS EN SURGYDOCS'); },
  mover:() => { S.mv = null; hojaMover(); }, mvArea:e => { S.mv = { area:e.dataset.v, cama:e.dataset.v === P().area ? P().cama || '' : '' }; hojaMover(); },
  guardarMv:() => { const p = P(), de = lugar(p), x = { area:S.mv.area, cama:U(valor('mv-c')) || null }; if (!x.area) throw new ErrApp('Elige la sala'); if (esEsp(p) && !esEsp(x)) Object.assign(x, { historia_lista:false, historia_por:null, historia_at:null }); if (x.area !== p.area || x.cama !== p.cama){ DB.update('pacientes', p.id, x); log(p, `movió de ${de} a ${lugar(p)}`); toast(`Ahora en ${lugar(p).toLowerCase()}`); } cerrarHoja(); repintar(); },
  plan:() => { S.pn = [...planDe(P())]; hojaPlan(); }, cicloPlan:e => { const f = vista().v === 'form', l = f ? S.f.plan : S.pn, d = e.dataset.d, i = l.indexOf(d); i < 0 ? l.push(d) : l.splice(i, 1); if (f){ S.f.toco = true; repForm(); } else hojaPlan(); },
  guardarPlan:() => { const p = P(), o = U(valor('pn-o')); if (o && !S.pn.includes(o)) S.pn.push(o); if (JSON.stringify(S.pn) !== JSON.stringify(planDe(p))){ DB.update('pacientes', p.id, { plan:S.pn.includes(TURNO) && nTurno(p) < 999 ? S.pn.concat(`TURNO Nº ${nTurno(p)}`) : S.pn }); log(p, S.pn.length ? 'plan: ' + lista(S.pn) : 'quitó el plan'); } cerrarHoja(); repintar(); },
  situacion:() => { const p = P(); hoja(`<h3>Situación de ${esc(p.nombre)}</h3><p class="chico gris" style="margin-top:6px">Pasa a su apartado con sus laboratorios, fotos e historial.</p>${APARTADOS.slice(0, 6).map(([k, , t]) => `<button class="op ${apDe(p) === k ? 'on' : ''}" data-a="situar" data-k="${k}"><i class="pto ap-${k}"></i><span>${cap(t)}</span></button>`).join('')}<div class="sub">Traslado u otro</div>${DESTINOS.map(d => `<button class="op ${p.estado === 'otro' && p.destino === d ? 'on' : ''}" data-a="situar" data-k="otro" data-d="${d}"><span>${cap(d)}</span></button>`).join('')}`); },
  situar:e => { const { k, d } = e.dataset; if (k === 'operado') return hojaOperado(); if (k === 'activo' && !P().area) throw new ErrApp('Dile primero en qué sala está, con el botón Mover'); cambiarSit({ estado:DEST_AP[k] ? 'otro' : k, destino:DEST_AP[k] || d || null, egreso_at:k === 'activo' ? null : new Date().toISOString() }); },
  opCir:e => { $('#op-c').value = e.dataset.d; }, opSala:e => { const p = P(), prev = S.op; S.op = e.dataset.v; const c = valor('op-c'), f = valor('op-f'), b = valor('op-b'); hojaOperado(); $('#op-c').value = c; $('#op-f').value = f; $('#op-b').value = S.op === p.area && !b ? p.cama || '' : prev === p.area && b === (p.cama || '') ? '' : b; },
  guardarOp:() => { if (!S.op) throw new ErrApp('Elige en qué sala quedó'); const p = P(), f = new Date(valor('op-f')), x = { estado:'operado', destino:null, egreso_at:null, cirugia:U(valor('op-c')) || null, operado_at:(isNaN(f) ? new Date() : f).toISOString(), plan:planDe(p).filter(y => y !== TURNO), area:S.op, cama:U(valor('op-b')) || null }; cambiarSit(x); },
  async borrarPac(){ const p = P(); if (!await preguntar(`¿Eliminar para siempre a <b>${esc(p.nombre)}</b> con sus estudios, fotos e historial? Si se fue de alta, usa "cambiar situación".`, 'Eliminar', true)) return; const r = fotosDe(p.id).map(f => f.ruta); DB.remove('pacientes', p.id); DB.removeFiles(r); atras() || tab('salas'); toast('Paciente eliminado'); },
  /* estudios y notas */
  estudio:e => hojaEstudio(e.dataset.id), enHoras:e => { $('#e-h').value = paraInput(Date.now() + e.dataset.h * 3600e3); },
  marcar:e => { const x = DB.get('estudios', e.dataset.id), v = x.estado !== 'listo', p = DB.get('pacientes', x.paciente_id); DB.update('estudios', x.id, { estado:v ? 'listo' : 'pendiente', listo_por:v ? S.me.id : null, listo_at:v ? new Date().toISOString() : null }); log(p, (v ? 'marcó listo: ' : 'volvió a pendiente: ') + x.descripcion); repintar(); },
  guardarEst:e => { const x = DB.get('estudios', S.ed.id), p = DB.get('pacientes', x.paciente_id), listo = !!e.dataset.listo, vals = Object.fromEntries(Object.entries(S.ed.valores).filter(([, v]) => v)), h = valor('e-h');
    const patch = { valores:Object.keys(vals).length ? vals : null, resultado:U(valor('e-r')) || null }; if (x.estado === 'pendiente') patch.hora = h ? new Date(h).toISOString() : null; if (listo) Object.assign(patch, { estado:'listo', listo_por:S.me.id, listo_at:new Date().toISOString() });
    DB.update('estudios', x.id, patch); log(p, `${listo ? 'marcó listo' : 'actualizó'}: ${x.descripcion}${valsTxt(x) ? ` (${valsTxt(x)})` : ''}${!listo && patch.hora ? ` para las ${fmtHora(patch.hora)}` : ''}`); cerrarHoja(); repintar(); },
  async borrarEst(e){ const x = DB.get('estudios', e.dataset.id); if (!await preguntar(`¿Quitar <b>${esc(x.descripcion)}</b>?`, 'Quitar', true)) return; const p = DB.get('pacientes', x.paciente_id); DB.remove('estudios', x.id); log(p, 'quitó: ' + x.descripcion); cerrarHoja(); repintar(); },
  agregarEst:e => hojaAgregar(e.dataset.k), agTipo:e => { S.ag.k = e.dataset.k; hojaAgregar(); },
  fotoLabs:() => hojaFotoLabs(P().id, []), flFoto:e => { const { pid, labs } = S.fl; cerrarHoja(); pedirFotos(pid, null, !!e.dataset.c, labs); },
  agUna:e => { S.ag.una = e.dataset.v === '1'; hojaAgregar(); },
  upLab:e => { const i = S.up.items[e.dataset.n], d = e.dataset.d; i.labs = i.labs.includes(d) ? i.labs.filter(x => x !== d) : i.labs.concat(d); ponerLabs(i); S.up.fecha = valor('up-f') || S.up.fecha; hojaSubir(); },
  guardarAg:e => { const o = U(valor('ag-o')); if (o && !S.ag.est[o]) S.ag.est[o] = { tipo:S.ag.k, estado:'pendiente' }; if (!Object.keys(S.ag.est).length) throw new ErrApp('Elige o escribe al menos uno'); const labs = Object.keys(S.ag.est).filter(d => S.ag.est[d].tipo === 'lab'); insertarEst(P(), labs.length > 1 && S.ag.una !== false ? juntarLabs(S.ag.est) : S.ag.est); cerrarHoja(); repintar(); if (e.dataset.foto) hojaFotoLabs(P().id, labs); },
  nota:() => hoja('<h3>Nota</h3><label class="f" for="nt">Evolución, indicación o aviso para el equipo</label><textarea class="i" id="nt" style="min-height:130px"></textarea><label class="casilla"><input type="checkbox" id="nt-r"><span>Que salga en el reporte de la emergencia</span></label><button class="btn am" data-a="guardarNota">Guardar nota</button>'),
  guardarNota:() => { if (vista().v === 'paciente') vista().t = 'notas'; const t = U(valor('nt')); if (!t) throw new ErrApp('Escribe la nota'); const p = P(); crear('notas', p, { texto:($('#nt-r').checked ? 'NOTA: ' : '') + t.replace(/^NOTA:\s*/, '') }); log(p, 'anotó: ' + t); cerrarHoja(); repintar(); },
  async borrarNota(e){ if (!await preguntar('¿Borrar esta nota?', 'Borrar', true)) return; const n = DB.get('notas', e.dataset.id); DB.remove('notas', n.id); log(P(), 'borró una nota'); repintar(); },
  /* fotos */
  camara:() => pedirFotos(P().id, null, true), galeria:() => pedirFotos(P().id, null, false),
  hojaEsp:e => { const p = DB.get('pacientes', e.dataset.id); hoja(`<h3>Hoja de ${esc(p.nombre)}</h3><div class="dos" style="margin-top:14px"><button class="btn am" data-a="heFoto" data-id="${p.id}" data-c="1">${ic('camMas')}Tomar foto</button><button class="btn sua" data-a="heFoto" data-id="${p.id}">${ic('galeria')}Galería</button></div>`); },
  resIng:e => { const p = DB.get('pacientes', e.dataset.id), b = `data-a="heFoto" data-r="1" data-id="${p.id}"`; hoja(`<h3>Resumen de ingreso de ${esc(p.nombre)}</h3><div class="dos" style="margin-top:14px"><button class="btn am" ${b} data-c="1">${ic('camMas')}Tomar foto</button><button class="btn sua" ${b}>${ic('galeria')}Galería</button></div><p class="chico gris" style="margin-top:10px">Si tiene varias páginas, súbelas una por una o elígelas juntas en la galería.</p>`); },
  heFoto:e => { cerrarHoja(); pedirFotos(e.dataset.id, e.dataset.r ? { descripcion:RESUMEN } : null, !!e.dataset.c); },
  fotoNueva:() => hoja(`<h3>Subir foto de ${esc(P().nombre)}</h3><div class="dos" style="margin-top:14px"><button class="btn am" data-a="fnCam">${ic('camMas')}Tomar foto</button><button class="btn sua" data-a="fnGal">${ic('galeria')}Galería</button></div>`),
  fnCam:() => { cerrarHoja(); pedirFotos(P().id, null, true); }, fnGal:() => { cerrarHoja(); pedirFotos(P().id, null, false); },
  recortar(e){ const n = +e.dataset.n, i = S.up.items[n]; REC.editar(i.url0, i.q || (i.tipo === 'placa' ? null : REC.TODO), i.base, i.tipo !== 'placa').then(q => { if (q && S.up && S.up.items[n] === i) run(async () => { (i.mano = i.mano || {}).q = true; i.q = q; await componer(i); pintarRec(n); }); }); },
  async girarFoto(e){ const n = +e.dataset.n, i = S.up.items[n]; (i.mano = i.mano || {}).giro = true; i.duda = false; i.giro = ((i.giro || 0) + 1) % 4; await componer(i); pintarRec(n); },
  async escanear(e){ const n = +e.dataset.n, i = S.up.items[n]; (i.mano = i.mano || {}).scan = true; i.scan = !i.scan; await componer(i); pintarRec(n); },
  fotoEst:e => { const x = DB.get('estudios', e.dataset.id); S.fe = x; hoja(`<h3>Foto de ${esc(x.descripcion)}</h3><div class="dos" style="margin-top:14px"><button class="btn am" data-a="feCam">${ic('camMas')}Tomar foto</button><button class="btn sua" data-a="feGal">${ic('galeria')}Galería</button></div>`); },
  feCam:() => { const x = S.fe; cerrarHoja(); pedirFotos(x.paciente_id, x, true); }, feGal:() => { const x = S.fe; cerrarHoja(); pedirFotos(x.paciente_id, x, false); },
  subir:subirFotos, verFoto:e => verFoto(e.dataset.id), irFoto:e => verFoto(e.dataset.id), invertir:() => { const i = $('#viewer .vb img'); if (i) i.classList.toggle('inv'); },
  editarFoto:e => { const f = DB.get('fotos', e.dataset.id); cerrarVisor(); hoja(`<h3>Datos de la foto</h3><label class="f" for="ef-e">Estudio</label><input class="i" id="ef-e" list="ef-l" value="${esc(f.estudio)}"><datalist id="ef-l">${IMGS.concat(LABS, RESUMEN).map(d => `<option value="${esc(d)}">`).join('')}</datalist><label class="f" for="ef-f">Fecha en que se hizo</label><input class="i" id="ef-f" type="date" value="${f.fecha}"><button class="btn am" data-a="guardarFoto" data-id="${f.id}">Guardar</button>`); },
  guardarFoto:e => { const f = DB.get('fotos', e.dataset.id), x = { estudio:U(valor('ef-e')), fecha:valor('ef-f') }; if (!x.estudio || !x.fecha) throw new ErrApp('Completa estudio y fecha'); const a = f.estudio; DB.update('fotos', f.id, x); log(DB.get('pacientes', f.paciente_id), `corrigió foto: ${a} a ${x.estudio}, ${fmtF(x.fecha)}`); cerrarHoja(); repintar(); },
  async borrarFoto(e){ const f = DB.get('fotos', e.dataset.id); if (!await preguntar(`¿Borrar para siempre la foto <b>${esc(f.estudio)}</b>?`, 'Borrar', true)) return; const p = DB.get('pacientes', f.paciente_id); DB.remove('fotos', f.id); DB.removeFiles([f.ruta]); log(p, 'borró foto: ' + f.estudio); cerrarVisor(); repintar(); },
  enviarFoto:e => { const f = DB.get('fotos', e.dataset.id); cerrarVisor(); hojaCompartir(f.paciente_id, [f.id]); },
  compartirFotos:e => hojaCompartir(e.dataset.id), shSel:e => { const s = S.sh, i = e.dataset.id; s.sel.has(i) ? s.sel.delete(i) : s.sel.add(i); prepararSh(); hojaSh(DB.get('pacientes', s.pid), fotosDe(s.pid)); },
  async shEnviar(){ await compartirArchivos(S.sh.files); cerrarHoja(); },
  compartirPac:() => { const p = P(); return compartirTexto(`${lugar(p)}\n${resumenPac(p)}`); },
  enviarEntrega:() => compartirTexto(textoEntrega()), copiarEntrega:() => copiar(textoEntrega(), 'Texto copiado'),
};
function crearGuardia(f){ const id = idGuardia(S.grupo, f); if (!DB.get('guardias', id)) DB.insert('guardias', { id, grupo_id:S.grupo, fecha:f }); abrirCarpeta(id); }

Object.assign(A, A_RECIBIR, A_EXTRAS, A_CONTROL, A_DX);
document.addEventListener('click', e => { const el = e.target.closest('[data-a]'); if (!el || el.disabled) return; const f = A[el.dataset.a]; if (f) run(async () => f(el)); });
document.addEventListener('input', e => {
  const t = e.target, d = t.dataset;
  if (d.f){ S.f[d.f] = t.value; S.f.toco = true; if (d.f === 'diagnostico' && $('#chips-img')) $('#chips-img').innerHTML = chipsImg(S.f.est, t.value, S.f.trauma); }
  if (d.k && 'val' in d){ const v = t.value.trim(); if (S.ed && !d.val) S.ed.valores[d.k] = v; else { const x = (vista().v === 'form' ? S.f : S.ag).est[d.val]; x.valores = { ...(x.valores || {}), [d.k]:v }; } }
  if (d.rep){ if (d.rep === 'txt'){ S.rep.txt = t.value; S.rep.editado = true; } else { R.escribir(d.rep, t.value); S.rep.eq = true; if (!S.rep.editado){ S.rep.txt = R.texto(); if ($('#rp-t')) $('#rp-t').value = S.rep.txt; else $('#rp-v').innerHTML = R.vista(S.rep.txt); } } }
  if ('res' in d) (vista().v === 'form' ? S.f : S.ag).est[d.res].resultado = U(t.value);
  if ('upo' in d) S.up.items[d.upo].estudio = t.value;
});
document.addEventListener('change', e => {
  const t = e.target;
  if (R.CAMPO[t.dataset.rep]) R.soltar(t.dataset.rep);
  if (t.id === 'cam' || t.id === 'gal'){ const l = [...t.files]; run(() => recibirFotos(l)); }
  if ('up' in t.dataset){ const i = S.up.items[t.dataset.up]; S.up.fecha = valor('up-f') || S.up.fecha; i.otro = t.value === '*'; i.estudio = i.otro ? '' : t.value; i.labs = t.value === 'LABORATORIOS' ? [] : null; run(async () => { await autoRecorte(i); if (!S.up || !S.up.items.includes(i)) return; hojaSubir(); if (i.otro) $(`[data-upo="${t.dataset.up}"]`).focus(); }); }
  if ('upo' in t.dataset){ const n = t.dataset.upo, i = S.up.items[n]; autoRecorte(i).then(() => { if (!i.visto) pintarRec(n); }); }
});
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'pw') run(A[S.auth === 'reg' ? 'registrar' : 'ingresar']); if (e.key === 'Enter' && e.target.tagName === 'INPUT' && e.target.id !== 'pw') e.target.blur(); });
document.addEventListener('focusout', () => setTimeout(() => { if (S.sucio && S.me) repintar(); }, 200));

/* botón "atrás" del teléfono */
window.__atras = () => {
  if (REC.cerrar){ REC.cerrar(); return true; }
  if ($('#dlg-root').classList.contains('open')){ cerrarDlg(false); return true; }
  if ($('#viewer').classList.contains('open')){ cerrarVisor(); return true; }
  if ($('#sheet-root').classList.contains('open')){ cerrarHoja(); return true; }
  if (!S.me || !S.grupo) return false;
  if (S.pila.length > 1){ run(A.atras); return true; }
  if (vista().v !== 'salas' && S.guardia){ tab('salas'); return true; }
  return false;
};
history.replaceState(null, '', location.href); history.pushState(null, '');
addEventListener('popstate', () => { if (window.__atras()) history.pushState(null, ''); });

/* ---------------- arranque ---------------- */
function usarGrupo(id){ S.grupo = id; LS.set('sg_grupo', id); S.guardia = DB.abierta = null; const l = guardiasGrupo(), hoy = fechaGuardia(), prev = LS.get('sg_guardia', ''), ah = new Date(), finAyer = ah.getHours() < 14 && isoLocal(ah) === hoy;
  /* abre la de hoy; si aún no existe y es la mañana de la entrega, la de ayer */
  const ayer = diaAntes(hoy), g = l.find(x => x.fecha === hoy) || (finAyer && l.find(x => x.fecha === ayer && !x.entregada_at)) || l.find(x => x.id === prev && x.fecha >= hoy);
  if (g){ S.guardia = DB.abierta = g.id; S.pila = [{ v:'salas' }]; } else S.pila = [{ v:'guardias' }]; }
function elegirGrupo(){ const l = misGrupos(); if (S.grupo && l.some(g => g.id === S.grupo)) return; if (!l.length){ S.grupo = S.guardia = DB.abierta = null; return; } const pref = LS.get('sg_grupo', ''); usarGrupo((l.find(g => g.id === pref) || l[0]).id); }
function cerrarLocal(){ if (AV.nativo()){ AV.ult = null; Android.avisos('[]'); } RT.cerrar(); SB.setSess(null); S.me = S.grupo = S.guardia = null; S.auth = 'in'; S.pila = [{ v:'guardias' }]; cerrarHoja(); pintar(); }
let vistoAct = '';
DB.alCambiar = () => {
  if (!S.me) return; S.me = DB.get('perfiles', S.me.id) || S.me; const antes = S.grupo; elegirGrupo();
  if (S.grupo && S.guardia){ const n = novedades()[0]; if (n && vistoAct && n.created_at > vistoAct && document.visibilityState === 'visible') toast(`${nombreDe(n.autor_id)} ${n.accion}`, 4500); vistoAct = (actGuardia()[0] || {}).created_at || '0'; }
  if (antes !== S.grupo) pintar(); else repintar();
};
DB.alEstado = pintarSync; DB.alRechazo = e => toast('Un cambio no se pudo guardar: ' + e.message, 5000);
async function entrar(){
  await DB.load(); DB.yo = DEMO ? 'demo-1' : SB.sess.user_id;
  if (DEMO && !DB.m.perfiles.length) semilla();
  if (!DB.get('perfiles', DB.yo)){ await DB.sync(); if (!DB.get('perfiles', DB.yo)) throw new ErrApp(DB.estado === 'offline' ? 'La primera vez necesitas internet para bajar los pacientes.' : 'No se encontró tu perfil. Avisa al administrador.'); }
  else if (!DEMO) DB.sync().catch(e => { if (e.code === 'auth') cerrarLocal(); });
  S.me = DB.get('perfiles', DB.yo); LS.set('sg_visto', true); elegirGrupo(); vistoAct = (S.guardia && actGuardia()[0] || {}).created_at || '0'; pintar(); RT.abrir(); AV.poner(); window.__abrirAviso();
}
setInterval(() => { if (S.me && !DEMO && document.visibilityState === 'visible') DB.sync().catch(() => {}); }, 45000);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden'){ if (S.me){ R.soltar('ent'); R.soltar('rec'); DB.guardarYa(); AV.ya(); } } else if (S.me && !DEMO){ DB.sync().catch(() => {}); RT.abrir(); } });
addEventListener('online', () => { if (S.me && !DEMO) DB.sync().catch(() => {}); }); addEventListener('offline', pintarSync);
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});

/* pacientes inventados para el modo demo */
function semilla(){
  const g = '00000000-0000-4000-8000-000000000001', now = Date.now(), h = n => new Date(now - n * 3600e3).toISOString(), hoy = fechaGuardia(), ay = fechaGuardia(new Date(now - 6 * 864e5));
  DB.m.perfiles = [['demo-1','DR. RESIDENTE DEMO','R4'],['demo-2','DR. LUIS PÉREZ','R3'],['demo-3','DRA. ANA ROJAS','R1']].map(([id, nombre, anio]) => ({ id, nombre, anio, rol:'residente' }));
  DB.m.grupos = [{ id:g, nombre:'GUARDIA DEMO', codigo:'DEMO2026' }]; DB.m.miembros = DB.m.perfiles.map((p, i) => ({ id:'m' + i, grupo_id:g, perfil_id:p.id, rol:i ? 'residente' : 'admin', estado:'activo' }));
  const G1 = idGuardia(g, hoy), G0 = idGuardia(g, ay); DB.insert('guardias', [{ id:G1, grupo_id:g, fecha:hoy }, { id:G0, grupo_id:g, fecha:ay, entregada_at:h(120) }]);
  const pac = (gid, nombre, edad, sexo, area, cama, dx, prioridad, est, autor, hs, x) => { const p = DB.insert('pacientes', { guardia_id:gid, nombre, edad, sexo, area, cama, diagnostico:dx, prioridad, origen:'nuevo', estado:'activo', trauma:false, historia_lista:false, ingreso:h(hs), created_by:autor, ...x });
    est.forEach(([tipo, d, valores]) => crear('estudios', p, { tipo, descripcion:d, estado:valores ? 'listo' : 'pendiente', valores:valores || null, listo_por:valores ? autor : null, listo_at:valores ? h(hs - .5) : null, created_by:autor })); crear('actividad', p, { accion:`INGRESÓ A ${nombre} CON ${dx} EN ${lugar(p)}`, autor_id:autor, created_at:h(hs) }); return p; };
  pac(G1, 'PEDRO PÉREZ', 30, 'M', 'pab1', '', 'POLITRAUMATIZADO', 'critico', [['lab', HC1, { LEU:'14.2', HB:'12.1', HTO:'36', PLT:'210' }], ['lab', HC2], ['img','RX DE TÓRAX PA'], ['img','RX DE PELVIS CENTRADA EN PUBIS']], 'demo-3', 3, { trauma:true });
  pac(G1, 'MARÍA PÉREZ', 24, 'F', 'tratamiento', '4', 'APENDICITIS AGUDA', 'vigilar', [['lab','HEMATOLOGÍA COMPLETA'], ['lab','UROANÁLISIS']], 'demo-3', 2);
  pac(G1, 'JOSÉ GÓMEZ', 52, 'M', 'obsh', '11', 'CÓLICO BILIAR', 'estable', [['lab','HEMATOLOGÍA COMPLETA', { LEU:'9.1', HB:'13.8' }], ['lab','GLICEMIA', { GLI:'98' }], ['lab','CREATININA', { CREA:'0.9' }]], 'demo-2', 6, { historia_lista:true, historia_por:'demo-2', historia_at:h(5), origen:'recibido' });
  pac(G0, 'CARMEN DÍAZ', 61, 'F', 'obsm', '7', 'OBSTRUCCIÓN INTESTINAL', 'vigilar', [['img','RX DE ABDOMEN', {}]], 'demo-2', 140);
}
const T0 = Date.now(); const quitarSplash = () => { const s = $('#splash'); if (s) setTimeout(() => { s.classList.add('hide'); setTimeout(() => s.remove(), 350); }, Math.max(0, 900 - (Date.now() - T0))); };
(async () => {
  const c = new URLSearchParams(location.search).get('g'); if (c) S.codigo = U(c).replace(/[^A-Z0-9]/g, '').slice(0, 12);
  try{ if (DEMO || SB.sess) await entrar(); }
  catch(e){ if (e.code !== 'auth' && SB.sess){ S.carga = false; $('#app').innerHTML = `<div class="login">${logo}<div class="vacio"><b>No se pudo abrir</b>${esc(e.message)}</div><button class="btn am" onclick="location.reload()">Reintentar</button></div>`; quitarSplash(); return; } S.me = null; }
  S.carga = false; if (!S.me) pintar(); quitarSplash();
})();
