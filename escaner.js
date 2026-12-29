'use strict';
/* Escáner de hojas: encuentra el papel en la foto aunque esté torcido, dice hacia dónde va el texto y limpia sombras.
   Todo ocurre en el teléfono. A las radiografías no se les cambia el tono: sólo se recortan (recorte.js) y se giran */
const ESC = {
  /* placa: se recorta. hoja: se recorta, se gira y se limpia. Lo demás (una herida, por ejemplo) se deja como está */
  tipo:s => { const t = U(s); return /^(RX\b|RAYOS X|RADIOGRAF|TAC\b|TC\b|RM\b|RMN\b|RESONANCIA|ECO|ANGIO)/.test(t) ? 'placa' : !t ? '' : t === RESUMEN || /^(LABORATORIO|VALORACI|INFORME|HEMATOLOG)/.test(t) || ESPECIALES.some(z => z.n === t) || partesLab(t).some(x => LABS.includes(x) || LABS_ANTES.includes(x)) ? 'hoja' : ''; },

  lienzo(img, max){
    const k = Math.min(1, max / Math.max(img.naturalWidth || img.width, img.naturalHeight || img.height)), c = document.createElement('canvas');
    c.width = Math.max(1, Math.round((img.naturalWidth || img.width) * k)); c.height = Math.max(1, Math.round((img.naturalHeight || img.height) * k));
    /* se achica por pasos para no perder trazos finos */
    let s = img, w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
    while (w > c.width * 2){ w = Math.round(w / 2); h = Math.round(h / 2); const n = document.createElement('canvas'); n.width = w; n.height = h; n.getContext('2d').drawImage(s, 0, 0, w, h); s = n; }
    c.getContext('2d').drawImage(s, 0, 0, c.width, c.height); return c;
  },

  girar(c, n){
    n = ((n % 4) + 4) % 4; if (!n) return c; const o = document.createElement('canvas'), g = o.getContext('2d'); o.width = n % 2 ? c.height : c.width; o.height = n % 2 ? c.width : c.height;
    g.translate(o.width / 2, o.height / 2); g.rotate(n * Math.PI / 2); g.drawImage(c, -c.width / 2, -c.height / 2); return o;
  },

  /* ---------- dónde está la hoja: el papel es claro y sin color; una mesa de madera, no ---------- */
  hoja(img){
    const c = ESC.lienzo(img, 420), W = c.width, H = c.height, d = c.getContext('2d').getImageData(0, 0, W, H).data; let v = new Float32Array(W * H);
    for (let i = 0; i < v.length; i++) v[i] = Math.min(d[i * 4], d[i * 4 + 1], d[i * 4 + 2]);
    v = ESC.suave(ESC.suave(v, W, H, 1), W, H, 1);
    const h = new Float64Array(256); for (const x of v) h[x | 0]++; let best = 0, T = 128, wB = 0, sB = 0, sum = 0; h.forEach((n, i) => { sum += n * i; });
    for (let i = 0; i < 256; i++){ wB += h[i]; if (!wB) continue; const wF = v.length - wB; if (!wF) break; sB += i * h[i]; const x = wB * wF * (sB / wB - (sum - sB) / wF) ** 2; if (x > best){ best = x; T = i; } }
    let r = null; for (const o of [-45, -30, -15, 0, 15, 30, 45]){ const x = T + o > 25 && T + o < 245 && ESC.papel(v, W, H, (a => { for (let i = 0; i < a.length; i++) a[i] = v[i] > T + o ? 1 : 0; return a; })(new Uint8Array(v.length))); if (x && (!r || x.nota > r.nota)) r = x; }
    /* con sombras no hay un tono que separe papel y mesa, pero el borde del papel es brusco y la sombra es suave: se avanza desde el centro sin cruzar bordes */
    const g = new Float32Array(v.length); for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++){ const p = y * W + x; g[p] = Math.hypot(v[p + 1] - v[p - 1], v[p + W] - v[p - W]) / (v[p] + 20) * 100; }
    for (const t of [2.2, 3.2, 4.5, 6.5, 9]){ const x = ESC.papel(v, W, H, Uint8Array.from(g, z => z < t ? 1 : 0), true); if (x && (!r || x.nota > r.nota)) r = x; }
    return r;
  },
  suave(v, W, H, r){
    const a = new Float32Array(v.length), b = new Float32Array(v.length);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++){ let s = 0, n = 0; for (let k = -r; k <= r; k++) if (x + k >= 0 && x + k < W){ s += v[y * W + x + k]; n++; } a[y * W + x] = s / n; }
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++){ let s = 0, n = 0; for (let k = -r; k <= r; k++) if (y + k >= 0 && y + k < H){ s += a[(y + k) * W + x]; n++; } b[y * W + x] = s / n; }
    return b;
  },
  papel(v, W, H, cl, centro){
    /* se adelgaza un poco para soltar lo que sólo roza la hoja y se toma la mancha clara más grande */
    const m = new Uint8Array(W * H), R = 2; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++){ let ok = cl[y * W + x]; for (let k = 1; ok && k <= R; k++) ok = (x < k || cl[y * W + x - k]) && (x + k >= W || cl[y * W + x + k]) && (y < k || cl[(y - k) * W + x]) && (y + k >= H || cl[(y + k) * W + x]); m[y * W + x] = ok ? 1 : 0; }
    let id = 1, gr = 0, gid = 0, mejor = 0; const pila = new Int32Array(W * H), et = new Int32Array(W * H);
    for (let s = 0; s < m.length; s++) if (m[s] && !et[s]){ let n = 0, t = 0, ce = 0; pila[n++] = s; et[s] = ++id; while (n){ const p = pila[--n], x = p % W, y = (p - x) / W; t++; if (x > W * .3 && x < W * .7 && y > H * .3 && y < H * .7) ce++; const q = k => { if (m[k] && !et[k]){ et[k] = id; pila[n++] = k; } }; if (x) q(p - 1); if (x < W - 1) q(p + 1); if (p >= W) q(p - W); if (p < m.length - W) q(p + W); } const pe = centro ? ce : t; if (pe > mejor){ mejor = pe; gr = t; gid = id; } }
    if (gr < W * H * .14) return null;
    const P = []; for (let y = 0; y < H; y++){ let a = -1, b = -1; for (let x = 0; x < W; x++) if (et[y * W + x] === gid){ if (a < 0) a = x; b = x; } if (a >= 0){ const e = (p, l) => p <= R ? 0 : p >= l - 1 - R ? l : p; P.push([e(a, W) && a - R, y], [b >= W - 1 - R ? W : b + R + 1, y]); } }
    /* contorno convexo */
    P.sort((a, b) => a[0] - b[0] || a[1] - b[1]); const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), med = l => { const r = []; for (const p of l){ while (r.length > 1 && cr(r[r.length - 2], r[r.length - 1], p) <= 0) r.pop(); r.push(p); } r.pop(); return r; };
    let k = med(P).concat(med([...P].reverse())); const area = q => Math.abs(q.reduce((s, p, n) => { const r = q[(n + 1) % q.length]; return s + p[0] * r[1] - r[0] * p[1]; }, 0)) / 2, casco = area(k);
    /* de a un lado menos cada vez, quitando el que menos área agrega, hasta quedar en cuatro */
    while (k.length > 4){
      let mj = null; const n = k.length;
      for (let i = 0; i < n; i++){
        const a = k[(i + n - 1) % n], b = k[i], c = k[(i + 1) % n], e = k[(i + 2) % n], x1 = b[0] - a[0], y1 = b[1] - a[1], x2 = c[0] - e[0], y2 = c[1] - e[1], det = x1 * y2 - y1 * x2; if (Math.abs(det) < 1e-6) continue;
        const t = ((c[0] - b[0]) * y2 - (c[1] - b[1]) * x2) / det; if (t < 0) continue;
        const p = [b[0] + x1 * t, b[1] + y1 * t]; if ((p[0] - c[0]) * x2 + (p[1] - c[1]) * y2 < -1e-6) continue; const ex = area([b, p, c]); if (!mj || ex < mj.ex) mj = { ex, i, p };
      }
      if (!mj) return null; const j = (mj.i + 1) % n; k = k.map((q, z) => z === mj.i ? mj.p : q).filter((q, z) => z !== j);
    }
    if (k.length !== 4) return null; const A = area(k); if (casco / A < .9 || gr / casco < (centro ? .4 : .62) || A < W * H * .16) return null;
    if (k.some(p => p[0] < -W * .14 || p[0] > W * 1.14 || p[1] < -H * .14 || p[1] > H * 1.14)) return null;
    /* en orden: arriba-izq, arriba-der, abajo-der, abajo-izq */
    const cx = k.reduce((s, p) => s + p[0], 0) / 4, cy = k.reduce((s, p) => s + p[1], 0) / 4; k.sort((a, b) => Math.atan2(a[1] - cy, a[0] - cx) - Math.atan2(b[1] - cy, b[0] - cx)); let i0 = 0; k.forEach((p, i) => { if (p[0] + p[1] < k[i0][0] + k[i0][1]) i0 = i; }); k = k.slice(i0).concat(k.slice(0, i0));
    const L = k.map((p, i) => Math.hypot(p[0] - k[(i + 1) % 4][0], p[1] - k[(i + 1) % 4][1])); if (Math.min(L[0], L[2]) / Math.max(L[0], L[2]) < .5 || Math.min(L[1], L[3]) / Math.max(L[1], L[3]) < .5) return null;
    if (k.some((p, i) => { const a = k[(i + 3) % 4], b = k[(i + 1) % 4], u = [a[0] - p[0], a[1] - p[1]], w = [b[0] - p[0], b[1] - p[1]]; return Math.abs((u[0] * w[0] + u[1] * w[1]) / Math.hypot(...u) / Math.hypot(...w)) > .6; })) return null;
    /* en cada borde, adentro tiene que ser más claro que afuera; si no, es otra cosa blanca */
    let sal = 0, n = 0, malo = false; for (let i = 0; i < 4; i++){ const a = k[i], b = k[(i + 1) % 4], ux = (b[0] - a[0]) / L[i], uy = (b[1] - a[1]) / L[i]; let s = 0, t = 0, bien = 0; for (let j = 1; j < 30; j++){ const x = a[0] + (b[0] - a[0]) * j / 30, y = a[1] + (b[1] - a[1]) * j / 30, f = [Math.round(x + uy * 5), Math.round(y - ux * 5)], e = [Math.round(x - uy * 5), Math.round(y + ux * 5)]; if ([f, e].some(p => p[0] < 0 || p[1] < 0 || p[0] >= W || p[1] >= H)) continue; const de = v[e[1] * W + e[0]], z = (de - v[f[1] * W + f[0]]) / (de + 20) * 100; s += z; t++; if (z > 4) bien++; } if (t > 6){ sal += s / t; n++; if (s / t < 7 || bien / t < .8) malo = true; } }
    if (!n || malo) return null;
    const q = k.map(p => [(p[0] + (cx - p[0]) * .008) / W, (p[1] + (cy - p[1]) * .008) / H]);   // una esquina puede quedar fuera de la foto
    return { q, area:A / (W * H), nota:(casco / A) * (.6 + .4 * Math.min(1, gr / casco / (centro ? .6 : .9))) * (.7 + .3 * Math.min(1, sal / n / 30)) };
  },

  /* ---------- hacia dónde va el texto: cuántos cuartos de vuelta hay que darle ---------- */
  tinta(c){
    const s = ESC.lienzo(c, 900), W = s.width, H = s.height, d = s.getContext('2d').getImageData(0, 0, W, H).data, v = new Float32Array(W * H); for (let i = 0; i < v.length; i++) v[i] = d[i * 4] * .3 + d[i * 4 + 1] * .59 + d[i * 4 + 2] * .11;
    const f = ESC.suave(v, W, H, 12), t = new Uint8Array(W * H), mx = Math.round(W * .02), my = Math.round(H * .02);
    for (let y = my; y < H - my; y++) for (let x = mx; x < W - mx; x++) t[y * W + x] = v[y * W + x] < f[y * W + x] * .84 ? 1 : 0;
    /* fuera las rayas de las tablas */
    const q = new Uint8Array(t), M = 45; for (let y = 0; y < H; y++) for (let x = 0, n = 0; x <= W; x++) if (x < W && t[y * W + x]) n++; else { if (n > M) for (let k = 1; k <= n; k++) q[y * W + x - k] = 0; n = 0; }
    for (let x = 0; x < W; x++) for (let y = 0, n = 0; y <= H; y++) if (y < H && t[y * W + x]) n++; else { if (n > M) for (let k = 1; k <= n; k++) q[(y - k) * W + x] = 0; n = 0; }
    return { t:q, W, H };
  },
  gira90:({ t, W, H }) => { const o = new Uint8Array(W * H); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) o[x * H + (H - 1 - y)] = t[y * W + x]; return { t:o, W:H, H:W }; },
  renglones({ t, W, H }){
    const p = new Float32Array(H); for (let y = 0; y < H; y++){ let s = 0; for (let x = 0; x < W; x++) s += t[y * W + x]; p[y] = s; }
    let e = 0, s = 0; for (let y = 1; y < H; y++){ e += (p[y] - p[y - 1]) ** 2; s += p[y]; } return { p, e:s ? e / s / W : 0, s };
  },
  /* de pie, los renglones empiezan parejos a la izquierda y las letras altas (b, d, l, t) sobresalen hacia arriba */
  derecho({ t, W, H }, p){
    const orden = Array.from(p).sort((a, b) => a - b), piso = Math.max(2, orden[Math.floor(H * .97)] * .12), l = []; for (let y = 0, a = -1; y <= H; y++){ if (y < H && p[y] > piso){ if (a < 0) a = y; } else if (a >= 0){ if (y - a >= 5 && y - a <= H * .06) l.push([a, y]); a = -1; } }
    if (l.length < 4) return { n:l.length, v:0 }; const ini = [], fin = []; let ar = 0, ab = 0;
    for (const [a, b] of l){
      let x0 = -1, x1 = -1; for (let x = 0; x < W; x++){ let s = 0; for (let y = a; y < b; y++) s += t[y * W + x]; if (s){ if (x0 < 0) x0 = x; x1 = x; } } if (x1 - x0 < W * .05) continue; ini.push(x0); fin.push(x1);
      let m = 0; for (let y = a; y < b; y++) m = Math.max(m, p[y]); let i = a, j = b - 1; while (p[i] < m * .55) i++; while (p[j] < m * .55) j--; for (let y = a; y < i; y++) ar += p[y] / m; for (let y = j + 1; y < b; y++) ab += p[y] / m;
    }
    if (ini.length < 4) return { n:ini.length, v:0 }; const md = z => { const o = [...z].sort((a, b) => a - b), c = o[o.length >> 1]; return z.reduce((s, x) => s + Math.min(W * .2, Math.abs(x - c)), 0) / z.length; }, i = md(ini), f = md(fin), m = (f - i) / (f + i + W * .01), le = (ar - ab) / (ar + ab + l.length * .15);
    return { n:ini.length, v:m * .55 + le * .45, m, le };
  },
  /* si la hoja quedó inclinada, los renglones se emparejan corriendo cada columna */
  inclinar({ t, W, H }, k){ const o = new Uint8Array(W * H); for (let x = 0; x < W; x++){ const d = Math.round((x - W / 2) * k); for (let y = Math.max(0, -d); y < Math.min(H, H - d); y++) o[y * W + x] = t[(y + d) * W + x]; } return { t:o, W, H }; },
  vueltas(c, torcida){
    let a = ESC.tinta(c), b = ESC.gira90(a), ra = ESC.renglones(a), rb = ESC.renglones(b); if (ra.s < 200) return 0;
    if (torcida){ const mejor = (z, r) => { let m = [z, r]; for (let g = -28; g <= 28; g += 2) if (g){ const y = ESC.inclinar(z, Math.tan(g * Math.PI / 180)), q = ESC.renglones(y); if (q.e > m[1].e) m = [y, q]; } return m; }; [a, ra] = mejor(a, ra); [b, rb] = mejor(b, rb); }
    const lado = rb.e > ra.e * 1.35, x = lado ? ESC.derecho(b, rb.p) : ESC.derecho(a, ra.p);
    if (lado) return x.v < 0 ? 3 : 1; return x.n >= 6 && x.v < -.22 && x.m < .05 && x.le < .05 ? 2 : 0;   // de cabeza sólo si las dos señales coinciden
  },

  /* ---------- radiografías de tórax y de abdomen: se comparan en los cuatro sentidos con el promedio de placas bien puestas ----------
     El promedio sale de 56 radiografías de artículos de acceso abierto (24x24: claridad, bordes verticales y horizontales). Si no hay una diferencia clara, no se gira */
  PROM:{ t:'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',
    a:'8fHz9/f4/P8DChMYGBMKA//8+Pf38/Hx7ODj5OLi5+/2AhEcHBEC9u/n4uLk4+Ds6trc3dze5vD5BRgoKBgF+fDm3tzd3Nrq6dbX293f5/cADCI2NiIMAPfn393b19bp59HT1d3l5vIDECo9PSoQA/Lm5d3V09Hn59DT2ePj4/ICGDpGRjoYAvLj4+PZ09Dn5s/T2uHb4/UBFT5KSj4VAfXj2+Ha08/m5cnO0tvW3OwAGEVSUkUYAOzc1tvSzsnl48fK0NjZ5foMJUpTU0olDPrl2djQysfj4sHH0dTa6gEQJEVVVUUkEAHq2tTRx8Hi4b3Dzdnf7gEZMlBkZFAyGQHu39nNw73h47y9xtfj8golQGB3d2BAJQry49fGvbzj4r27xdbm/xQtRWV0dGVFLRT/5tbFu73i4bu5xNztBx80T2x2dmxPNB8H7dzEubvh4bu5xOD4EitCW29/f29bQisS+ODEubvh4sC/xd36GjdRX2l0dGlfUTca+t3Fv8Di48XHzeL+FS5DWV5ra15ZQy4V/uLNx8Xj5cjJ0eb/GS4+T1hdXVhPPi4Z/+bRycjl6MzN1+f9GSU0OUZJSUY5NCUZ/efXzczo6tDU2ej8GSUrLjE6OjEuKyUZ/OjZ1NDq7NbZ3ev6EB8iIyMkJCMjIh8Q+uvd2dbs7t3f5e/7CRMWGBwcHBwYFhMJ++/l393u7+Pl6/L7AwkMDxIVFRIPDAkD+/Lr5ePv9PL3/AEJDhIVFhYZGRYWFRIOCQH89/L0D/0A/d3h18fJ5fX///XlycfX4d39AP0PJBUYEtHf3NTnAyUUFCUD59Tc39ESGBUkKyAhHej01bDrDj5BQT4O67DV9OgdISArLyMlGunk9/rVH1T+/lQf1fr35OkaJSMvMhAcBfEO+NK/+FIEBFL4v9L4DvEFHBAyNxsuBwkK9fHzGEgGBkgY8/H1CgkHLhs3OS0oJQztA9sGXXMKCnNdBtsD7QwlKC05PzZAJP/Y4dQaZ2/t7W9nGtTh2P8kQDY/QzU6E/ft/fv/BTz7+zwF//v97fcTOjVDRS1MEOkC80kgDCkDAykMIEnzAukQTC1FQyxJ/dzJCFQmICTDwyQgJlQIydz9SSxDOSZZA+q/1hwwRRvBwRtFMBzWv+oDWSY5PyBIFOfv5ivc5xzKyhzn3Cvm7+cUSCA/SRMdKRAO9OvS+QwEBAz50uv0DhApHRNJQxMAJDYW4Yrc6+zLy+zr3IrhFjYkABNDQRv7AC8cCdzu/b3IyL397twJHC8A+xtBTSYC9iUcAAzf6K68vK7o3wwAHCX2AiZNRSQCBfkh/wjIxaeBgafFyAj/IfkFAiRFRR8WEvwc+O6kw6iysqjDpO74HPwSFh9FOB0P+fMLAPK9xrvExLvGvfIAC/P5Dx04KhQN/+IC+uLOqbLNzbKpzuL6AuL/DRQqLx4A5Oj07OW+mJWRkZWYvuXs9OjkAB4vKxz97Ojp6tjCp62wsK2nwtjq6ejs/RwrEgr/9+Li6dfOur64uL66ztfp4uL3/woSBx8aJS84P0VBQTU4ODVBQUU/OC8lGh8H7QD/DRsrP0hFOSkgICk5RUg/KxsN/wDt1ePz9hksKjFAORkrKxk5QDEqLBn28+PV1Nv1IjlIaX9mRV45OV5FZn9pSDki9dvU0tLvIElYUElTZGYgIGZkU0lQWEkg79LSzNHb7wwkREhQUUcqKkdRUEhEJAzv29HMvbbE3////PcLKPvr6/soC/f8///fxLa9uL7GzfP5/xQcKg0VFQ0qHBT/+fPNxr64vLi11eAPLyExF+cvL+cXMSEvD+DVtbi8rbG7xeoCNG5WTQM/PwNNVm40AurFu7Gtpqa1wufoQnNROyIpKSI7UXNC6OfCtaamsLG+08vdLCkC7QD19QDtAiks3cvTvrGwrLy+wczT7e/d9gn6+gn23e/t08zBvrysrbCsssTj4v3vAx80NB8D7/3i48SyrLCtrayt1Pr7+A0fMC4kJC4wHw34+/rUraytvMHN0vQbEC0mIRwfHxwhJi0QG/TSzcG8x9HV2ODrBvkS/PoCAvr8EvkG6+DY1dHHwNDS1dzk5OXp7AISEgLs6eXk5NzV0tDAytLc69/i3dXmB/D9/fAH5tXd4t/r3NLKy8rc2evX59naByo7OyoH2tnn1+vZ3MrLy9fl6uvzAvsDHhclJRceA/sC8+vq5dfL1NXd2uLy9gUKAA0gIA0ACgX28uLa3dXU5fDx9vf/AwIBBAEKCgEEAQID//f28fDl+AgTGR8fKyswOC4nJy44MCsrHx8ZEwj4' },
  prom(k){ const u = ESC['_' + k]; if (u) return u; const b = atob(ESC.PROM[k]), o = []; for (let n = 0; n < 3; n++) o.push(ESC.unidad(Float64Array.from({ length:576 }, (_, i) => (b.charCodeAt(n * 576 + i) << 24) >> 24))); return ESC['_' + k] = o; },
  unidad(m){ let s = 0; for (const x of m) s += x; s /= m.length; let q = 0; for (let i = 0; i < m.length; i++){ m[i] -= s; q += m[i] * m[i]; } q = Math.sqrt(q) || 1; for (let i = 0; i < m.length; i++) m[i] /= q; return m; },
  rasgos(c){
    const p = ESC.lienzo(c, 480), W = p.width, H = p.height, d = p.getContext('2d').getImageData(0, 0, W, H).data, S = 96, a = new Float64Array(S * S);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++){ const x0 = x * W / S, x1 = (x + 1) * W / S, y0 = y * H / S, y1 = (y + 1) * H / S; let s = 0, n = 0; for (let v = y0 | 0; v < y1; v++){ const wy = Math.min(v + 1, y1) - Math.max(v, y0); for (let u = x0 | 0; u < x1; u++){ const w = wy * (Math.min(u + 1, x1) - Math.max(u, x0)), i = (v * W + u) * 4; s += w * (d[i] * .299 + d[i + 1] * .587 + d[i + 2] * .114); n += w; } } a[y * S + x] = s / n; }
    const L = v => Math.min(S - 1, Math.max(0, v)), b = new Float64Array(S * S); for (let y = 0; y < S; y++) for (let x = 0; x < S; x++){ let s = 0; for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) s += a[L(y + j) * S + L(x + i)]; b[y * S + x] = s / 9; }
    const F = [0, 1, 2].map(() => new Float64Array(576)); for (let y = 0; y < S; y++) for (let x = 0; x < S; x++){ const k = (y >> 2) * 24 + (x >> 2); F[0][k] += b[y * S + x] / 16; F[1][k] += Math.abs(b[y * S + L(x + 1)] - b[y * S + L(x - 1)]) / 16; F[2][k] += Math.abs(b[L(y + 1) * S + x] - b[L(y - 1) * S + x]) / 16; }
    const o = Array.from(F[0]).sort((p, q) => p - q), h = Array.from({ length:24 }, (_, i) => Math.sin(Math.PI * (i + 1.5) / 26) ** .7);
    return F.map((m, n) => { m = m.map(v => n ? Math.sqrt(v) : Math.min(o[558], Math.max(o[17], v))); let s = 0, q = 0; for (const v of m) s += v; s /= 576; for (const v of m) q += (v - s) ** 2; q = Math.sqrt(q / 576) + 1e-6; return ESC.unidad(m.map((v, i) => (v - s) / q * h[i / 24 | 0] * h[i % 24])); });
  },
  notas(c, k){ const T = ESC.prom(k); return [0, 1, 2, 3].map(n => { const f = ESC.rasgos(ESC.girar(c, n)); let s = 0; for (let m = 0; m < 3; m++) for (let i = 0; i < 576; i++) s += f[m][i] * T[m][i]; return s / 3; }); },
  /* devuelve cuántos cuartos girar y si hay duda de que haya quedado de cabeza */
  vueltasRx(c, nombre){
    const t = U(nombre), tx = /T[OÓ]RAX/.test(t), ab = /ABD/.test(t); if (!/^(RX\b|RAYOS X|RADIOGRAF)/.test(t) || tx === ab) return { n:0 };
    const s = ESC.notas(ESC.lienzo(c, 480), tx ? 't' : 'a'), o = [0, 1, 2, 3].sort((a, b) => s[b] - s[a]); if (s[o[0]] - s[o[1]] > .08) return { n:o[0] };
    const pie = Math.max(s[0], s[2]), lado = Math.max(s[1], s[3]); return lado - pie > .12 ? { n:s[1] > s[3] ? 1 : 3, duda:true } : { n:0, duda:true };
  },

  /* ---------- acabado de escáner: papel blanco sin sombras y letra marcada; conserva el color de sellos y firmas ---------- */
  limpiar(c){
    const W = c.width, H = c.height, g = c.getContext('2d'), im = g.getImageData(0, 0, W, H), d = im.data, S = Math.max(16, Math.round(Math.max(W, H) / 44)), nx = Math.ceil(W / S), ny = Math.ceil(H / S), F = [0, 1, 2].map(() => new Float32Array(nx * ny)), h = new Uint32Array(256);
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) for (let k = 0; k < 3; k++){ h.fill(0); let n = 0; for (let y = j * S; y < Math.min(H, (j + 1) * S); y += 2) for (let x = i * S; x < Math.min(W, (i + 1) * S); x += 2){ h[d[(y * W + x) * 4 + k]]++; n++; } let s = 0, q = 255; while (q > 0 && (s += h[q]) < n * .2) q--; F[k][j * nx + i] = q; }
    for (let k = 0; k < 3; k++){ const o = Array.from(F[k]).sort((a, b) => a - b), md = o[Math.floor(o.length * .6)]; const z = F[k].map(x => Math.max(x, md * .45)); F[k] = ESC.suave(ESC.suave(z.map((x, n) => { const i = n % nx, j = (n - i) / nx; let m = x; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) if (i + a >= 0 && i + a < nx && j + b >= 0 && j + b < ny) m = Math.max(m, Math.min(z[(j + b) * nx + i + a], x * 1.35)); return m; }), nx, ny, 1), nx, ny, 1); }
    const cur = new Uint8ClampedArray(1024); for (let i = 0; i < 1024; i++){ const t = Math.min(1, Math.max(0, (i / 800 - .2) / .715)); cur[i] = 255 * Math.pow(t, 2.4); }
    const o = new Uint8ClampedArray(d.length), at = (x, y, k) => d[(y * W + x) * 4 + k];
    for (let y = 0; y < H; y++){ const v = Math.min(ny - 1, Math.max(0, y / S - .5)), j = Math.min(ny - 1, v | 0), j2 = Math.min(ny - 1, j + 1), fy = v - j, ya = y ? y - 1 : 0, yb = y < H - 1 ? y + 1 : y;
      for (let x = 0; x < W; x++){ const u = Math.min(nx - 1, Math.max(0, x / S - .5)), i = u | 0, i2 = Math.min(nx - 1, i + 1), fx = u - i, xa = x ? x - 1 : 0, xb = x < W - 1 ? x + 1 : x, n = (y * W + x) * 4;
        for (let k = 0; k < 3; k++){ const B = F[k], f = (B[j * nx + i] * (1 - fx) + B[j * nx + i2] * fx) * (1 - fy) + (B[j2 * nx + i] * (1 - fx) + B[j2 * nx + i2] * fx) * fy, p = d[n + k], q = p + .7 * (p - (at(xa, y, k) + at(xb, y, k) + at(x, ya, k) + at(x, yb, k)) / 4); o[n + k] = cur[Math.min(1023, Math.max(0, q / f * 800 | 0))]; }
        o[n + 3] = 255; } }
    im.data.set(o); g.putImageData(im, 0, 0); return c;
  },
};
