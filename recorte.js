'use strict';
/* Recorte de placas: busca los 4 bordes de la radiografía en la foto, la endereza y la deja llenando el cuadro.
   Todo ocurre en el teléfono. Las esquinas van de 0 a 1 en este orden: arriba-izq, arriba-der, abajo-der, abajo-izq. */
const REC = {
  esPlaca:s => /^(RX\b|RAYOS X|RADIOGRAF)/.test(U(s)),
  TODO:[[0, 0], [1, 0], [1, 1], [0, 1]],

  async detectar(blob){
    const img = await cargarImg(blob), chica = REC.gris(img, 220), r = REC.buscar(chica.L, chica.W, chica.H);
    if (!r) return null; const g = REC.gris(img, 760); r.q = REC.afinar(g.L, g.W, g.H, r.q); return r;
  },

  gris(img, max){
    const k = max / Math.max(img.naturalWidth, img.naturalHeight), W = Math.round(img.naturalWidth * k), H = Math.round(img.naturalHeight * k);
    /* se achica por pasos: así cada punto promedia a sus vecinos y no se pierde un borde fino */
    let c = document.createElement('canvas'), w = img.naturalWidth, h = img.naturalHeight, src = img;
    do{ w = Math.max(W, Math.round(w / 2)); h = Math.max(H, Math.round(h / 2)); const n = document.createElement('canvas'); n.width = w; n.height = h; n.getContext('2d').drawImage(src, 0, 0, w, h); src = c = n; }while (w > W || h > H);
    const d = c.getContext('2d').getImageData(0, 0, W, H).data, L = new Float32Array(W * H);
    for (let i = 0; i < L.length; i++) L[i] = d[i * 4] * .3 + d[i * 4 + 1] * .59 + d[i * 4 + 2] * .11;
    return { L, W, H };
  },

  campo(L, W, H, ancho){
    const gx = new Float32Array(W * H), gy = new Float32Array(W * H), at = (x, y) => L[y * W + x];
    for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++){
      gx[y * W + x] = (at(x + 1, y - 1) + 2 * at(x + 1, y) + at(x + 1, y + 1) - at(x - 1, y - 1) - 2 * at(x - 1, y) - at(x - 1, y + 1)) / 4;
      gy[y * W + x] = (at(x - 1, y + 1) + 2 * at(x, y + 1) + at(x + 1, y + 1) - at(x - 1, y - 1) - 2 * at(x, y - 1) - at(x + 1, y - 1)) / 4;
    }
    const mags = Array.from(gx, (v, i) => Math.max(Math.abs(v), Math.abs(gy[i]))).sort((a, b) => a - b), tope = Math.min(70, Math.max(14, mags[Math.floor(mags.length * .95)]));
    /* fuerza de un borde: qué parte del trazo tiene un salto de luz, y si va siempre en el mismo sentido */
    const fuerza = (x1, y1, x2, y2, vert, N) => {
      let s = 0, a = 0; const g = vert ? gx : gy;
      for (let i = 0; i < N; i++){
        const t = (i + .5) / N, x = Math.round(x1 + (x2 - x1) * t), y = Math.round(y1 + (y2 - y1) * t); let m = 0;
        for (let o = -ancho; o <= ancho; o++){ const X = vert ? x + o : x, Y = vert ? y : y + o; if (X < 0 || Y < 0 || X >= W || Y >= H) continue; const v = g[Y * W + X]; if (Math.abs(v) > Math.abs(m)) m = v; }
        m = Math.max(-1, Math.min(1, m / tope)); s += m; a += Math.abs(m);
      }
      return (Math.abs(s) + a) / (2 * N);
    };
    return { fuerza, at };
  },

  /* con más detalle, corre cada lado unos puntos hasta calzar justo en el borde */
  afinar(L, W, H, q){
    const { fuerza } = REC.campo(L, W, H, 0), P = q.map(p => [p[0] * W - .5, p[1] * H - .5]), R = 7, lado = (a, b, v) => {
      if (v ? (a[0] < 2 && b[0] < 2) || (a[0] > W - 3 && b[0] > W - 3) : (a[1] < 2 && b[1] < 2) || (a[1] > H - 3 && b[1] > H - 3)) return [a, b];
      let m = -1, r = [a, b]; for (let i = -R; i <= R; i++) for (let j = -R; j <= R; j++){ const A = v ? [a[0] + i, a[1]] : [a[0], a[1] + i], B = v ? [b[0] + j, b[1]] : [b[0], b[1] + j], f = fuerza(A[0], A[1], B[0], B[1], v, 90) - (Math.abs(i) + Math.abs(j)) * .002; if (f > m){ m = f; r = [A, B]; } }
      return r;
    };
    const ar = lado(P[0], P[1], false), de = lado(P[1], P[2], true), ab = lado(P[3], P[2], false), iz = lado(P[0], P[3], true);
    const x = ([a, b], [c, d]) => { const t = ((a[0] - c[0]) * (c[1] - d[1]) - (a[1] - c[1]) * (c[0] - d[0])) / ((a[0] - b[0]) * (c[1] - d[1]) - (a[1] - b[1]) * (c[0] - d[0])); return [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]; };
    const n = [x(ar, iz), x(ar, de), x(ab, de), x(ab, iz)], M = 2.5; // se entra un pelo para no dejar un filo de fondo
    return n.map(([X, Y], i) => [Math.min(1, Math.max(0, (X + .5 + (i === 0 || i === 3 ? M : -M)) / W)), Math.min(1, Math.max(0, (Y + .5 + (i < 2 ? M : -M)) / H))]).map((p, i) => [q[i][0] <= .005 ? 0 : q[i][0] >= .995 ? 1 : p[0], q[i][1] <= .005 ? 0 : q[i][1] >= .995 ? 1 : p[1]]);
  },

  buscar(L, W, H){
    const { fuerza, at } = REC.campo(L, W, H, 1);
    /* mejores rectas para cada lado; "borde de la foto" también vale, por si la placa sale cortada */
    const rectas = (vert, final) => {
      const A = vert ? W : H, B = vert ? H : W, incl = Math.round(B * .16), l = [];
      for (let p = final ? Math.floor(A * .5) : 2; p <= (final ? A - 3 : Math.ceil(A * .5)); p++) for (let i = -incl; i <= incl; i += 2){
        const q = p + i; if (q < 0 || q > A - 1) continue;
        l.push([p, q, vert ? fuerza(p, 0, q, B - 1, true, 40) : fuerza(0, p, B - 1, q, false, 40)]);
      }
      l.sort((a, b) => b[2] - a[2]); const r = [];
      for (const x of l){ if (r.length >= 9) break; if (r.every(y => Math.abs(x[0] - y[0]) + Math.abs(x[1] - y[1]) > 9)) r.push(x); }
      r.push([final ? A - 1 : 0, final ? A - 1 : 0, 0, true]); return r;
    };
    const izq = rectas(true, false), der = rectas(true, true), arr = rectas(false, false), aba = rectas(false, true);
    const cruce = (v, h) => { const mv = (v[1] - v[0]) / (H - 1), mh = (h[1] - h[0]) / (W - 1), y = (h[0] + mh * v[0]) / (1 - mh * mv); return [v[0] + mv * y, y]; };
    const luz = (a, b, dx, dy) => { let s = 0, n = 0; for (let i = 1; i < 12; i++){ const x = Math.round(a[0] + (b[0] - a[0]) * i / 12 + dx), y = Math.round(a[1] + (b[1] - a[1]) * i / 12 + dy); if (x >= 0 && y >= 0 && x < W && y < H){ s += at(x, y); n++; } } return n ? s / n : null; };
    let mejor = null;
    for (const i of izq) for (const d of der) for (const a of arr) for (const b of aba){
      const reales = 4 - [i, d, a, b].filter(x => x[3]).length; if (reales < 3) continue; // con dos, un hueso largo pasa por borde de placa
      const q = [cruce(i, a), cruce(d, a), cruce(d, b), cruce(i, b)]; if (q.some(p => p[0] < -3 || p[1] < -3 || p[0] > W + 2 || p[1] > H + 2)) continue;
      const an = Math.min(q[1][0] - q[0][0], q[2][0] - q[3][0]), al = Math.min(q[3][1] - q[0][1], q[2][1] - q[1][1]); if (an < W * .3 || al < H * .3) continue;
      const area = Math.abs(q.reduce((s, p, n) => { const r = q[(n + 1) % 4]; return s + p[0] * r[1] - r[0] * p[1]; }, 0)) / 2 / (W * H); if (area < .16) continue;
      const lados = [[q[0], q[1], a, false, 0, -4], [q[1], q[2], d, true, 4, 0], [q[3], q[2], b, false, 0, 4], [q[0], q[3], i, true, -4, 0]];
      /* los bordes de una placa son rectos y nítidos; costillas, diafragma o pelvis no llegan a esta exigencia. En la duda no se corta */
      let f = 1, min = 1; for (const [p1, p2, r, v] of lados) if (!r[3]){ const x = fuerza(p1[0], p1[1], p2[0], p2[1], v, 28); f *= x; min = Math.min(min, x); }
      f = Math.pow(f, 1 / reales); if (min < (reales === 4 ? .4 : .55) || f < .7) continue;
      let nota = f * (.65 + .35 * area) * (reales === 4 ? 1 : .92);
      if (mejor && nota * 1.2 <= mejor.nota) continue;
      /* placa sobre negatoscopio o ventana: afuera hay luz blanca y adentro no */
      let bonos = 0; const fu = []; for (const [p1, p2, r, v, dx, dy] of lados) if (!r[3]){ const fuera = luz(p1, p2, dx * 1.5, dy * 1.5), den = luz(p1, p2, -dx, -dy); if (fuera !== null) fu.push(fuera); if (fuera > 185 && fuera - den > 35) bonos++; }
      /* alrededor de la placa debe verse el mismo fondo; si un lado da a otra cosa, ese "borde" está dentro de la placa */
      const med = [...fu].sort((a, b) => a - b)[fu.length >> 1]; if (fu.some(x => Math.abs(x - med) > 55)) continue;
      nota *= 1 + .05 * bonos;
      /* en una esquina de verdad el borde termina; si sigue de largo, se estaría cortando la placa por dentro */
      const sigue = (r, v, p, o) => {
        if (r[3]) return false; const n = Math.hypot(p[0] - o[0], p[1] - o[1]), ux = (p[0] - o[0]) / n, uy = (p[1] - o[1]) / n;
        const libre = Math.min(ux ? ((ux > 0 ? W - 2 - p[0] : 1 - p[0]) / ux) : 1e9, uy ? ((uy > 0 ? H - 2 - p[1] : 1 - p[1]) / uy) : 1e9), tramo = (l, m) => l >= 10 && l <= libre + 1 && fuerza(p[0] + ux * 4, p[1] + uy * 4, p[0] + ux * l, p[1] + uy * l, v, 20) > m;
        return tramo(.14 * n + 4, .55) || tramo(Math.min(libre, .35 * n), .42);
      };
      if (sigue(a, false, q[0], q[1]) || sigue(a, false, q[1], q[0]) || sigue(b, false, q[3], q[2]) || sigue(b, false, q[2], q[3]) || sigue(i, true, q[0], q[3]) || sigue(i, true, q[3], q[0]) || sigue(d, true, q[1], q[2]) || sigue(d, true, q[2], q[1])) continue;
      if (!mejor || nota > mejor.nota) mejor = { nota, f, area, q };
    }
    if (!mejor) return null;
    const lim = v => Math.min(1, Math.max(0, v));
    return { nota:mejor.nota, area:mejor.area, q:mejor.q.map(p => [lim((p[0] + .5) / W), lim((p[1] + .5) / H)]) };
  },

  /* endereza lo que queda entre las 4 esquinas */
  async aplicar(blob, q){
    const img = await cargarImg(blob), W = img.naturalWidth, H = img.naturalHeight, c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d'); g.drawImage(img, 0, 0); const s = g.getImageData(0, 0, W, H).data, p = q.map(([x, y]) => [x * (W - 1), y * (H - 1)]), dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
    let w = Math.max(dist(p[0], p[1]), dist(p[3], p[2])), h = Math.max(dist(p[0], p[3]), dist(p[1], p[2])); const k = Math.min(1, 2200 / Math.max(w, h)); w = Math.max(2, Math.round(w * k)); h = Math.max(2, Math.round(h * k));
    const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = p, sx = x0 - x1 + x2 - x3, sy = y0 - y1 + y2 - y3, dx1 = x1 - x2, dx2 = x3 - x2, dy1 = y1 - y2, dy2 = y3 - y2, det = dx1 * dy2 - dx2 * dy1;
    const G = (sx * dy2 - dx2 * sy) / det, I = (dx1 * sy - sx * dy1) / det, a = x1 - x0 + G * x1, b = x3 - x0 + I * x3, d = y1 - y0 + G * y1, e = y3 - y0 + I * y3;
    c.width = w; c.height = h; const o = g.createImageData(w, h), t = o.data; let n = 0;
    for (let y = 0; y < h; y++){ const v = y / (h - 1);
      for (let x = 0; x < w; x++, n += 4){
        const u = x / (w - 1), z = G * u + I * v + 1, X = Math.min(W - 1.001, Math.max(0, (a * u + b * v + x0) / z)), Y = Math.min(H - 1.001, Math.max(0, (d * u + e * v + y0) / z));
        const xi = X | 0, yi = Y | 0, fx = X - xi, fy = Y - yi, j = (yi * W + xi) * 4, m = j + W * 4, A = (1 - fx) * (1 - fy), B = fx * (1 - fy), C = (1 - fx) * fy, D = fx * fy;
        t[n] = s[j] * A + s[j + 4] * B + s[m] * C + s[m + 4] * D; t[n + 1] = s[j + 1] * A + s[j + 5] * B + s[m + 1] * C + s[m + 5] * D; t[n + 2] = s[j + 2] * A + s[j + 6] * B + s[m + 2] * C + s[m + 6] * D; t[n + 3] = 255;
      } }
    g.putImageData(o, 0, 0); return c;
  },

  /* pantalla para mover las esquinas. Devuelve las esquinas, o null si se cierra sin cambios */
  editar(url, q0, blob, hoja){
    return new Promise(res => {
      let q = (q0 || [[.08, .08], [.92, .08], [.92, .92], [.08, .92]]).map(p => p.map(v => Math.min(1, Math.max(0, v)))), id = -1, ult = null;
      const r = document.createElement('div'); r.id = 'recorte'; r.setAttribute('role', 'dialog'); r.setAttribute('aria-label', 'Ajustar recorte');
      r.innerHTML = `<div class="rt"><button class="ib" data-r="x" aria-label="Cerrar sin cambios">${ic('x')}</button><p><b>Ajusta el recorte</b><small>Arrastra las esquinas hasta los bordes</small></p></div><div class="rz"><div class="rm"><img src="${url}" alt="" draggable="false"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path class="ve"/><path class="li"/></svg>${[0, 1, 2, 3].map(n => `<i data-n="${n}"></i>`).join('')}</div></div><div class="rb"><button class="btn tr" data-r="todo">Foto completa</button><button class="btn tr" data-r="auto">Automático</button><button class="btn am" data-r="ok">${ic('ok')}Listo</button></div>`;
      document.body.append(r); const m = r.querySelector('.rm'), im = r.querySelector('img');
      const pinta = () => { const p = 'M' + q.map(([x, y]) => `${x * 100} ${y * 100}`).join('L') + 'Z'; r.querySelector('.ve').setAttribute('d', 'M0 0H100V100H0Z' + p); r.querySelector('.li').setAttribute('d', p); r.querySelectorAll('i').forEach((e, n) => { e.style.left = q[n][0] * 100 + '%'; e.style.top = q[n][1] * 100 + '%'; e.classList.toggle('on', n === id); }); };
      const talla = () => { const z = r.querySelector('.rz'), k = Math.min((z.clientWidth - 44) / im.naturalWidth, (z.clientHeight - 44) / im.naturalHeight); m.style.width = im.naturalWidth * k + 'px'; m.style.height = im.naturalHeight * k + 'px'; };
      const fin = v => { removeEventListener('resize', talla); r.remove(); REC.cerrar = null; res(v); }; REC.cerrar = () => fin(null);
      im.onload = talla; if (im.complete && im.naturalWidth) talla(); addEventListener('resize', talla); pinta();
      /* se toma la esquina más cercana y se mueve sin taparla con el dedo */
      const z = r.querySelector('.rz');
      z.addEventListener('pointerdown', e => { if (id >= 0) return; const b = m.getBoundingClientRect(); id = q.map((p, n) => [Math.hypot(b.left + p[0] * b.width - e.clientX, b.top + p[1] * b.height - e.clientY), n]).sort((a, c) => a[0] - c[0])[0][1]; ult = [e.pointerId, e.clientX, e.clientY]; try{ z.setPointerCapture(e.pointerId); }catch(x){} pinta(); });
      z.addEventListener('pointermove', e => { if (id < 0 || e.pointerId !== ult[0]) return; const b = m.getBoundingClientRect(), der = id === 1 || id === 2, aba = id > 1, ox = q[id === 0 ? 1 : id === 1 ? 0 : id === 2 ? 3 : 2][0], oy = q[3 - id][1], lim = (v, a, c) => Math.min(c, Math.max(a, v));
        q[id][0] = lim(q[id][0] + (e.clientX - ult[1]) / b.width, der ? ox + .1 : 0, der ? 1 : ox - .1); q[id][1] = lim(q[id][1] + (e.clientY - ult[2]) / b.height, aba ? oy + .1 : 0, aba ? 1 : oy - .1); ult = [e.pointerId, e.clientX, e.clientY]; pinta(); });
      const suelta = e => { if (ult && e.pointerId === ult[0]){ id = -1; pinta(); } }; z.addEventListener('pointerup', suelta); z.addEventListener('pointercancel', suelta);
      r.addEventListener('click', async e => { const b = e.target.closest('[data-r]'); if (!b) return; const a = b.dataset.r;
        if (a === 'x') fin(null); if (a === 'ok') fin(q); if (a === 'todo'){ q = REC.TODO.map(p => [...p]); pinta(); }
        if (a === 'auto'){ const x = hoja ? ESC.hoja(await cargarImg(blob)) || await REC.detectar(blob) : await REC.detectar(blob); if (x){ q = x.q.map(p => p.map(v => Math.min(1, Math.max(0, v)))); pinta(); } else toast('No se distingue el borde. Mueve las esquinas.'); } });
    });
  },
};
