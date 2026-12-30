/* Luis Fader Arte — módulo 05: Paisaje
   Paisajes lineales con trazo orgánico: nada de cuadrados ni cortes bruscos.
   Las formas naturales se generan con ruido suave y el sombreado termina
   de forma irregular, como hecho a mano. */
(function () {
  const { path, line, polyD, paper, fill, dot, smoothD, ellipseD } = window.G;

  // ---- utilidades --------------------------------------------------------
  const f1 = n => Math.round(n * 10) / 10;
  const P = p => f1(p[0]) + ' ' + f1(p[1]);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  function R(seed) {
    let s = (seed * 2654435761) >>> 0 || 1;
    return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }
  function noise1(seed) {
    const r = R(seed), v = Array.from({ length: 256 }, r);
    return x => { const i = Math.floor(x), t = x - i, u = t * t * (3 - 2 * t); return v[i & 255] * (1 - u) + v[(i + 1) & 255] * u; };
  }
  function fbm(seed, oct = 4) {
    const ns = Array.from({ length: oct }, (_, k) => noise1(seed * 7 + k * 31));
    return x => { let a = 0, amp = 1, fr = 1, nm = 0; ns.forEach(n => { a += amp * (n(x * fr) - .5); nm += amp; amp *= .5; fr *= 2.03; }); return 2 * a / nm; };
  }
  function noise2(seed) {
    const h = (i, j) => { let n = (Math.imul(i, 374761393) + Math.imul(j, 668265263) + Math.imul(seed, 982451653)) | 0; n = Math.imul(n ^ (n >>> 13), 1274126177); n ^= n >>> 16; return (n >>> 0) / 4294967296; };
    return (x, y) => {
      const i = Math.floor(x), j = Math.floor(y), fx = x - i, fy = y - j, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
      const a = h(i, j), b = h(i + 1, j), c = h(i, j + 1), d = h(i + 1, j + 1);
      return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
    };
  }
  const plD = pts => 'M' + pts.map(P).join(' L');
  const sample = (x0, x1, step, fn) => { const o = []; for (let x = x0; x <= x1 + 1e-6; x += step) o.push([x, fn(x)]); return o; };
  const closeTo = (pts, y) => polyD(pts.concat([[pts[pts.length - 1][0], y], [pts[0][0], y]]));
  const ring = (cx, cy, rx, ry, a1 = 360) => sample(0, a1, 20, a => a).map(([a]) => [cx + Math.cos(a * Math.PI / 180) * rx, cy + Math.sin(a * Math.PI / 180) * ry]);

  // Línea a mano alzada: subdivide y desplaza un poco, conservando las esquinas
  function wob(pts, amp, seed, closed) {
    const n = fbm(seed, 3), out = []; let acc = 0;
    const m = closed ? pts.length : pts.length - 1;
    for (let i = 0; i < m; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      const k = Math.max(1, Math.round(L / 16)), nx = -(b[1] - a[1]) / L, ny = (b[0] - a[0]) / L;
      for (let j = 0; j < k; j++) {
        const t = j / k, off = j === 0 ? 0 : n((acc + t * L) / 35) * amp;
        out.push([a[0] + (b[0] - a[0]) * t + nx * off, a[1] + (b[1] - a[1]) * t + ny * off]);
      }
      acc += L;
    }
    if (!closed) out.push(pts[pts.length - 1]);
    return out;
  }
  const wobD = (pts, amp, seed, closed) => smoothD(wob(pts, amp, seed, closed), closed);
  const wline = (pts, amp, seed, o) => path(wobD(pts, amp, seed, false), o);
  const wring = (cx, cy, rx, ry, amp, seed, o) => path(smoothD(wob(ring(cx, cy, rx, ry, 340), amp, seed, true), true), o);

  // ---- zonas y sombreado de borde suave -----------------------------------
  const CTX = document.createElement('canvas').getContext('2d');
  function zone(d, minus) {
    const p = new Path2D(d), m = (minus || []).map(x => new Path2D(x));
    return (x, y) => CTX.isPointInPath(p, x, y, 'evenodd') && !m.some(q => CTX.isPointInPath(q, x, y, 'evenodd'));
  }
  const both = (a, b) => (x, y) => a(x, y) && b(x, y);
  const not = a => (x, y) => !a(x, y);

  // Corta una polilínea en tramos dentro de la zona y recorta sus extremos al azar
  function cut(pts, ok, rag, r, minPts) {
    const runs = []; let cur = [];
    for (const p of pts) { if (ok(p[0], p[1])) cur.push(p); else { if (cur.length > 1) runs.push(cur); cur = []; } }
    if (cur.length > 1) runs.push(cur);
    return runs.map(run => {
      const n = run.length, a = Math.floor(n * rag * r() * .5), b = n - 1 - Math.floor(n * rag * r() * .5);
      return run.slice(a, b + 1);
    }).filter(run => run.length >= (minPts || 3));
  }

  // Rayado con extremos irregulares. weight(x, y) en [0, 1] crea degradados suaves.
  function soft(ok, box, o) {
    const r = R(o.seed || 1), [x0, y0, x1, y1] = box;
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, Rr = Math.hypot(x1 - x0, y1 - y0) / 2;
    const sp = o.spacing || 5, st = o.step || 3, out = [];
    for (let off = -Rr; off <= Rr; off += sp * (.75 + .5 * r())) {
      const a = ((o.angle ?? 45) + (r() - .5) * (o.ajit ?? 5)) * Math.PI / 180, dx = Math.cos(a), dy = Math.sin(a);
      const px = cx - dy * off, py = cy + dx * off, thr = o.thr ?? r();
      const pts = []; for (let t = -Rr; t <= Rr; t += st) pts.push([px + dx * t, py + dy * t]);
      const okw = o.weight ? (x, y) => ok(x, y) && o.weight(x, y) > thr : ok;
      const maxN = o.maxLen ? Math.max(2, Math.round(o.maxLen / st)) : 1e9;
      for (const run of cut(pts, okw, o.ragged ?? .45, r, o.minPts)) {
        for (let i = 0; i < run.length - 1;) {
          const len = maxN > 1e8 ? run.length : Math.max(2, Math.round(maxN * (.55 + .45 * r())));
          const s = run.slice(i, i + len + 1);
          i += len + (maxN > 1e8 ? 0 : 1 + Math.floor(r() * maxN * .5));
          if (s.length < 2) continue;
          out.push(path(`M${P(s[0])} L${P(s[s.length - 1])}`, { kind: 'hatch', light: o.light, dark: o.dark, width: o.width }));
        }
      }
    }
    return out;
  }
  // Curvas de textura (ondas, estratos, ondulaciones) recortadas a una zona
  function softCurves(ok, curves, o) {
    const r = R(o.seed || 3), out = [];
    curves.forEach(c => cut(c, ok, o.ragged ?? .5, r, o.minPts || 4).forEach(run =>
      out.push(path(plD(run.filter((_, i) => i % 2 === 0 || i === run.length - 1)), { kind: o.kind || 'hatch', light: o.light, width: o.width, dur: o.dur, tip: false }))));
    return out;
  }

  // ---- elementos de la naturaleza -----------------------------------------
  function mountain(peaks, base, amp, seed) {
    const n = fbm(seed, 5);
    return x => {
      let m = 0;
      for (const p of peaks) { const d = Math.abs(x - p.x) / p.w; if (d < 1) m = Math.max(m, p.h * Math.pow(1 - d, 1.3)); }
      return base - m + n(x / 45) * amp * (.25 + m / 160);
    };
  }
  // Línea de copas de un bosque de coníferas
  function forestEdge(x0, x1, ground, seed, o) {
    const r = R(seed), trees = [];
    for (let x = x0 - 12; x < x1 + 12; x += (o.gap || 8) * (.55 + .9 * r()))
      trees.push({ x, h: o.hMin + (o.hMax - o.hMin) * Math.pow(r(), .8), s: (o.slope || 2.7) * (.75 + .5 * r()) });
    const jag = noise1(seed + 5), pts = [];
    for (let x = x0; x <= x1; x += 1.5) {
      let y = ground(x);
      for (const t of trees) { const yy = ground(t.x) - t.h + Math.abs(x - t.x) * t.s; if (yy < y) y = yy; }
      pts.push([x, Math.min(ground(x), y + (jag(x * .9) - .5) * 2.4)]);
    }
    return pts;
  }
  // Abeto como lo dibuja un ilustrador: eje, ramas en arco que cuelgan y agujas debajo.
  // Con nieve, queda una franja blanca entre la rama y las agujas.
  function spruce(x, b, h, seed, o = {}) {
    const r = R(seed), n = Math.max(8, Math.round(h / 13)), th = o.snow || 0, k = h / 300;
    const branches = [], needles = [], snowLines = [], tipsL = [], tipsR = [];
    const top = [x + (r() - .5) * 2, b - h];
    branches.push(path(`M${P([top[0], top[1] - 6])} L${P([x, b - h * .08])}`, { width: 1.3, dur: 900 }));
    for (let i = 1; i <= n; i++) {
      const t = i / n, y = b - h + h * .9 * t;
      [-1, 1].forEach(sg => {
        const w = h * .32 * Math.pow(t, .95) * (.78 + .44 * r()) + 4, dr = w * (.16 + .14 * r());
        const S = [x + sg * 1.5, y - 2], E = [x + sg * w, y + dr], C = [x + sg * w * .55, y + dr * 1.2 + 2];
        const H = [E[0] + sg * 2.5, E[1] - 2.5];
        branches.push(path(`M${P(S)} Q${P(C)} ${P(E)} L${P(H)}`, { width: 1.6, dur: 150, tip: false }));
        (sg < 0 ? tipsL : tipsR).push([E[0] + sg * 2, E[1] + 10 * k]);
        const m = Math.max(3, Math.round(w / 4.2)), snowPts = [];
        for (let j = 1; j <= m; j++) {
          const u = .1 + .9 * j / m, v = 1 - u;
          const p = [v * v * S[0] + 2 * v * u * C[0] + u * u * E[0], v * v * S[1] + 2 * v * u * C[1] + u * u * E[1]];
          const off = th ? th * (.85 + .35 * r()) * (1 - .35 * u) : .8;
          if (th) snowPts.push([p[0], p[1] + off]);
          const dark = sg > 0 ? 1.25 : .9;
          const len = (6 + 10 * (1 - u * .5)) * (.7 + .6 * r()) * Math.max(.7, k) * dark;
          const dx = sg * (.25 + .3 * r()), q0 = [p[0], p[1] + off], q1 = [p[0] + dx * len, p[1] + off + len];
          needles.push(line(q0[0], q0[1], q1[0], q1[1], { kind: 'hatch', width: 1, dark: true }));
          if (sg > 0 && r() < .55) needles.push(line(q0[0] - 1.5, q0[1] + len * .25, q0[0] - 1.5 + dx * len * .7, q0[1] + len, { kind: 'hatch', width: .95, dark: true }));
        }
        if (th && snowPts.length > 1) snowLines.push(path(smoothD([[S[0], S[1] + th * .8]].concat(snowPts)), { width: .9, dur: 120, tip: false }));
      });
    }
    const tw = Math.max(3, h * .02);
    branches.push(line(x - tw, b - h * .06, x - tw, b, { width: 1.3 }), line(x + tw, b - h * .06, x + tw, b, { width: 1.3 }));
    const sil = polyD([[top[0], top[1] - 6], ...tipsR, [x + tw, b], [x - tw, b], ...tipsL.reverse()]);
    return { sil, branches, needles, snowLines, x, b, h };
  }
  function rock(cx, cy, rw, rh, seed) {
    const r = R(seed), pts = [];
    for (let i = 0; i <= 10; i++) {
      const a = Math.PI + Math.PI * i / 10, k = .8 + .35 * r();
      pts.push([cx + Math.cos(a) * rw * k, cy + Math.sin(a) * rh * k * (i === 0 || i === 10 ? 0 : 1)]);
    }
    const facet = [[cx - rw * .1, cy - rh * .85], [cx + rw * .05, cy - rh * .3], [cx + rw * .35, cy]];
    return { d: polyD(pts.concat([[cx - rw * .8, cy + 2]])), outline: pts, facet, cx, cy, rw, rh };
  }
  function tuft(x, y, h, seed) {
    const r = R(seed); let d = '';
    for (let i = 0; i < 5; i++) {
      const bx = x + (i - 2) * 2.2, lean = (i - 2) * h * .25 + (r() - .5) * h * .3, hh = h * (.6 + .5 * r());
      d += `M${f1(bx)} ${f1(y)} Q${f1(bx + lean * .3)} ${f1(y - hh * .6)} ${f1(bx + lean)} ${f1(y - hh)} `;
    }
    return path(d.trim(), { width: 1.1, dur: 200, tip: false });
  }
  function cumulus(x, y, w, h, seed) {
    const r = R(seed), n = Math.round(w / 26) + 3;
    let d = `M${f1(x)} ${f1(y)}`;
    for (let i = 1; i <= n; i++) {
      const t = i / n, ex = x + w * t, ey = i === n ? y : y - h * Math.pow(Math.sin(Math.PI * t), .8) * (.7 + .4 * r());
      const rad = (w / n) * (.55 + .5 * r());
      d += ` A${f1(rad)} ${f1(rad)} 0 0 1 ${f1(ex)} ${f1(ey)}`;
    }
    d += ` C${f1(x + w * .75)} ${f1(y + 5)} ${f1(x + w * .3)} ${f1(y + 3)} ${f1(x)} ${f1(y)} Z`;
    return d;
  }
  const gull = (x, y, s) => path(`M${x} ${y} q${6 * s} ${-7 * s} ${13 * s} ${-2 * s} q${3 * s} ${-1 * s} ${5 * s} ${2 * s} q${3 * s} ${-5 * s} ${12 * s} ${-4 * s}`, { width: 1.4, dur: 350 });

  // =======================================================================
  // 1 · El mar y la isla
  // =======================================================================
  function buildMar() {
    const HZ = 300;
    const islN = noise1(41);
    const isl = mountain([{ x: 330, h: 58, w: 118 }, { x: 420, h: 42, w: 96 }, { x: 497, h: 27, w: 70 }], HZ, 4, 17);
    const islF = x => { const y = isl(x); return HZ - y > 5 ? y - 2.4 * Math.abs(Math.sin(x * .33 + islN(x * .1) * 6)) : Math.min(HZ, y); };
    const ISL = sample(212, 566, 2, islF);
    const islD = closeTo(ISL, HZ + 1);

    function palm(bx, h, lean, seed) {
      const by = islF(bx) + 3, r = R(seed);
      const C = t => { const u = 1 - t; return [u * u * bx + 2 * u * t * (bx + lean * .1) + t * t * (bx + lean), u * u * by + 2 * u * t * (by - h * .55) + t * t * (by - h)]; };
      const left = [], right = [], rings = [];
      for (let i = 0; i <= 12; i++) {
        const t = i / 12, p = C(t), q = C(Math.min(1, t + .02)), p0 = C(Math.max(0, t - .02));
        const L = Math.hypot(q[0] - p0[0], q[1] - p0[1]) || 1, nx = -(q[1] - p0[1]) / L, ny = (q[0] - p0[0]) / L, w = 3.4 - 1.6 * t;
        left.push([p[0] + nx * w, p[1] + ny * w]); right.push([p[0] - nx * w, p[1] - ny * w]);
        if (i > 0 && i < 12) rings.push(line(p[0] + nx * w, p[1] + ny * w, p[0] - nx * w + 1, p[1] - ny * w + 1.5, { kind: 'hatch', width: .9 }));
      }
      const T = C(1), fronds = [], leaves = [];
      [-172, -148, -122, -95, -62, -35, -10].forEach(deg => {
        const a = (deg + (r() - .5) * 10) * Math.PI / 180, L = 34 + 12 * r();
        const E = [T[0] + Math.cos(a) * L, T[1] + Math.sin(a) * L + L * .45], Cc = [T[0] + Math.cos(a) * L * .55, T[1] + Math.sin(a) * L * .55 - L * .25];
        fronds.push(path(`M${P(T)} Q${P(Cc)} ${P(E)}`, { width: 2, dur: 260 }));
        for (let k = 2; k <= 9; k++) {
          const t = k / 10, u = 1 - t;
          const p = [u * u * T[0] + 2 * u * t * Cc[0] + t * t * E[0], u * u * T[1] + 2 * u * t * Cc[1] + t * t * E[1]];
          const len = (1 - t) * 11 + 4, side = Math.cos(a) < 0 ? -1 : 1;
          leaves.push(line(p[0], p[1], p[0] + side * len * .35, p[1] + len, { kind: 'hatch', width: 1.1, dark: true }));
        }
      });
      return { trunk: [path(smoothD(left), { width: 1.9 }), path(smoothD(right), { width: 1.9 })], rings, fronds, leaves };
    }
    const p1 = palm(296, 88, -20, 5), p2 = palm(348, 70, 15, 9);

    const hullD = 'M520 415 C548 440, 630 441, 662 411 L520 415 Z';
    const mainD = 'M586 298 L586 405 C565 405, 545 407, 528 409 C548 380, 572 340, 586 298 Z';
    const jibD = 'M590 307 C612 340, 636 378, 654 410 C635 407, 615 405, 592 405 Z';
    const notBoat = not(zone('M505 285 L668 285 L668 450 L505 450 Z'));

    const r = R(77), waveCurves = [];
    for (let t = 0; t <= 1.0001; t += 1 / 22) {
      const y = HZ + 6 + 255 * Math.pow(t, 1.7), s = 3 + 30 * t, count = Math.round(14 + 10 * (1 - t));
      for (let c = 0; c < count; c++) {
        const x = 30 + r() * 740, pts = [], len = s * (1.4 + 1.4 * r()), amp = s * (.06 + .08 * r()), dbl = r() < .35;
        for (let k = 0; k <= 10; k++) {
          const u = k / 10, hump = dbl ? Math.abs(Math.sin(u * Math.PI * 2)) : Math.sin(u * Math.PI);
          pts.push([x + u * len, y - hump * amp + (u - .5) * amp * .4]);
        }
        waveCurves.push(pts);
      }
    }
    const sea = (x, y) => y > HZ + 3 && y < 560 && x > 30 && x < 770;
    const glitter = [], rg = R(12);
    for (let y = HZ + 6; y < 395; y += 5 + (y - HZ) * .04) {
      const w = 6 + (y - HZ) * .45;
      for (let k = 0; k < 3; k++) { const x = 712 + (rg() - .5) * 2 * w, l = 3 + rg() * 9 * (1 + (y - HZ) / 80); glitter.push(line(x, y, x + l, y + (rg() - .5), { kind: 'hatch', width: 1.6 })); }
    }
    const c1 = cumulus(80, 160, 250, 70, 3), c2 = cumulus(380, 100, 130, 38, 8);

    return [
      { t: { es: 'El horizonte es la única línea casi recta del paisaje: mar y cielo se juntan a la altura de tus ojos. Trázala a mano alzada, sin regla.',
             ru: 'Горизонт — единственная почти прямая линия в пейзаже: море и небо встречаются на уровне глаз. Проводите её от руки, без линейки.' },
        draw: [wline([[30, HZ], [770, HZ]], .7, 2, { width: 1.8 })] },
      { t: { es: 'La isla: su contorno sube y baja de forma irregular, como las rocas y los árboles. Arriba, pequeñas ondulaciones sugieren la vegetación.',
             ru: 'Остров: его контур неровно поднимается и опускается, как скалы и деревья. Мелкие волны наверху передают растительность.' },
        draw: [path(plD(ISL), { width: 2.3 }), wline([[222, HZ + 3], [380, HZ + 4], [556, HZ + 2]], 1, 4, { width: 1.1 })] },
      { t: { es: 'Las palmeras: troncos curvos que se afinan hacia arriba, con anillos. Cada hoja es un arco del que cuelgan las hojitas.',
             ru: 'Пальмы: изогнутые стволы, сужающиеся кверху, с кольцами. Каждый лист — дуга, с которой свисают маленькие листочки.' },
        draw: [p1.trunk, p2.trunk, p1.rings, p2.rings, p1.fronds, p2.fronds, p1.leaves, p2.leaves] },
      { t: { es: 'El velero está más cerca, por eso es más grande. El casco es curvo, el mástil vertical y las velas se hinchan con el viento: sus bordes no son rectos.',
             ru: 'Парусник ближе, поэтому крупнее. Корпус изогнутый, мачта вертикальная, а паруса наполнены ветром — их края не прямые.' },
        draw: [paper([hullD, mainD, jibD].join(' ')), path('M520 415 C548 440, 630 441, 662 411', { width: 2.6 }), wline([[520, 415], [662, 411]], .6, 8, { width: 2.2 }),
               line(588, 413, 588, 284, { width: 2.4 }), path(mainD, { width: 2.2 }), path(jibD, { width: 2.2 }),
               path('M588 284 L602 288 L588 292', { width: 1.2 })] },
      { t: { es: 'El cielo: un sol bajo, nubes de algodón con la base plana y unas gaviotas. Las nubes nunca son círculos perfectos.',
             ru: 'Небо: низкое солнце, ватные облака с плоским низом и несколько чаек. Облака никогда не бывают идеальными кругами.' },
        draw: [wring(712, 205, 30, 30, .8, 3, { width: 1.6 }), path(c1, { width: 1.6 }), path(c2, { width: 1.5 }),
               wline([[500, 245], [600, 243], [680, 247]], 1, 6, { width: 1, kind: 'hatch' }), wline([[740, 252], [785, 250]], 1, 7, { width: 1, kind: 'hatch' }),
               gull(230, 225, 1), gull(275, 248, .8), gull(470, 205, .6)] },
      { t: { es: 'El agua: pequeñas ondas que crecen al acercarse a nosotros. Bajo el sol, destellos brillantes. Bajo el barco, su reflejo roto por el oleaje.',
             ru: 'Вода: маленькие волны, которые растут по мере приближения к нам. Под солнцем — блики. Под лодкой — её отражение, разбитое волнами.' },
        draw: [softCurves(both(sea, both(notBoat, not(zone(islD)))), waveCurves, { seed: 4, ragged: .2, light: true }), glitter,
               ...[0, 1, 2, 3, 4].map(k => wline([[528 + k * 4, 426 + k * 7], [600, 428 + k * 7], [655 - k * 5, 425 + k * 7]], 2.5, 20 + k, { kind: 'hatch', width: 1.4, dark: true }))] },
      { t: { es: 'Sombra suave: la luz viene de la derecha, así que el lado izquierdo de la isla, de las nubes y del casco es más oscuro. El rayado termina irregular, sin bordes duros.',
             ru: 'Мягкая тень: свет справа, поэтому левая сторона острова, облаков и корпуса темнее. Штрих заканчивается неровно, без жёстких краёв.' },
        draw: [soft(zone(islD), [212, 238, 566, 302], { spacing: 2.8, angle: 70, seed: 6, dark: true, weight: x => clamp(1.2 - (x - 212) / 260, 0, 1) }),
               soft(zone(c1), [80, 80, 330, 165], { spacing: 6, angle: -25, seed: 7, light: true, weight: (x, y) => clamp((y - 110) / 50 + (200 - x) / 300, 0, 1) }),
               soft(zone(c2), [380, 55, 510, 105], { spacing: 6, angle: -25, seed: 8, light: true, weight: (x, y) => clamp((y - 80) / 25, 0, 1) }),
               soft(zone(hullD), [520, 410, 662, 442], { spacing: 2.4, angle: 80, seed: 9, dark: true, ragged: .15 }),
               soft(zone(mainD), [528, 298, 586, 410], { spacing: 4.5, angle: 75, seed: 10, weight: x => clamp((600 - x) / 60, 0, 1) })] }
    ];
  }

  // =======================================================================
  // 2 · Lago, bosque y montañas
  // =======================================================================
  function buildLago() {
    const BASE = 300, SH = 336;
    // Cordillera principal: picos asimétricos, una ladera más empinada que la otra
    const PK = [{ x: 105, h: 92, wl: 100, wr: 70 }, { x: 190, h: 150, wl: 120, wr: 118 }, { x: 265, h: 108, wl: 62, wr: 78 }, { x: 345, h: 228, wl: 112, wr: 178 },
      { x: 428, h: 150, wl: 58, wr: 72 }, { x: 530, h: 168, wl: 118, wr: 102 }, { x: 598, h: 124, wl: 52, wr: 62 }, { x: 655, h: 196, wl: 110, wr: 170 }, { x: 738, h: 140, wl: 62, wr: 70 }];
    const contrib = (p, x) => { const d = x < p.x ? (p.x - x) / p.wl : (x - p.x) / p.wr; return d < 1 ? p.h * Math.pow(1 - d, x < p.x ? 1.1 : 1.5) : 0; };
    const owner = x => { let bi = 0, bv = -1; PK.forEach((p, i) => { const v = contrib(p, x); if (v > bv) { bv = v; bi = i; } }); return bi; };
    const jg = fbm(23, 5), jg2 = noise1(24), jg3 = fbm(25, 3);
    const M = x => { const m = contrib(PK[owner(x)], x); return BASE - m + jg(x / 30) * (4 + m * .08) + jg3(x / 80) * m * .07 + (jg2(x / 4) - .5) * (1.2 + m * .016); };
    const MT = sample(25, 775, 2.5, M), mtD = closeTo(MT, SH), okM = zone(mtD);
    // Cordillera lejana: solo asoma por encima de la principal
    const PF = [{ x: 75, h: 118, wl: 90, wr: 130 }, { x: 440, h: 168, wl: 130, wr: 120 }, { x: 760, h: 140, wl: 120, wr: 90 }];
    const jf = fbm(77, 4), MF = x => BASE - Math.max(...PF.map(p => contrib(p, x))) + jf(x / 40) * 6;
    const farSegs = []; let cur = [];
    for (let x = 25; x <= 775; x += 3) { const y = MF(x); if (y < M(x) - 2) cur.push([x, y]); else { if (cur.length > 3) farSegs.push(cur); cur = []; } }
    if (cur.length > 3) farSegs.push(cur);
    const farD = closeTo(sample(25, 775, 3, MF), BASE);

    // Relieve: aristas que irradian desde cada cumbre (ruido en coordenadas polares)
    const n2 = noise2(91), sF = (u, v) => .62 * n2(u, v) + .38 * n2(u * 2.1 + 7, v * 2.1), K = 9;
    const polar = (x, y) => { const i = owner(x), p = PK[i], dy = Math.max(1, y - (BASE - p.h)); return { i, p, a: Math.atan2(x - p.x, dy + 25), dy }; };
    const dark = (x, y) => {
      const { p, a, dy } = polar(x, y), u = a * K, v = dy / 95, e = .04;
      const du = (sF(u + e, v) - sF(u - e, v)) / (2 * e);
      let d = (x > p.x ? .78 : .1) - du * .9;
      const snowD = p.h * .45 + (n2(a * 5 + 3, 1.7) - .5) * 46;
      if (dy < snowD) d = (d - .42) * 1.4;
      return clamp(d, 0, 1);
    };
    const ribs = [];
    PK.forEach((p, i) => {
      const top = BASE - p.h, starts = [];
      for (let a = -1.3; a <= 1.3; a += .01) {
        const v = .25, s0 = sF((a - .01) * K, v), s1 = sF(a * K, v), s2 = sF((a + .01) * K, v);
        if (s1 > s0 && s1 >= s2 && s1 > .42) starts.push(a);
      }
      starts.forEach((a0, k) => {
        let a = a0; const pts = [], rj = R(i * 31 + k + 1), maxDy = 40 + rj() * p.h * 1.0;
        for (let dy = 4; dy < maxDy; dy += 5) {
          let best = a, bv = -1;
          for (let da = -.05; da <= .0501; da += .0125) { const v = sF((a + da) * K, dy / 95); if (v > bv) { bv = v; best = a + da; } }
          a = best;
          const x = p.x + Math.tan(a) * (dy + 25), y = top + dy;
          if (y <= M(x) + 1.5) { if (pts.length) break; else continue; }
          if (owner(x) !== i || y > BASE + 8) break;
          pts.push([x + (rj() - .5) * 2.2, y]);
        }
        if (pts.length > 3) ribs.push(path(plD(pts), { width: 1.25, dur: 240, tip: false }));
      });
    });
    const mtTone = [];
    PK.forEach((p, i) => [0, 1].forEach(side => {
      const okS = (x, y) => okM(x, y) && owner(x) === i && (x > p.x) === !!side;
      const box = [p.x - p.wl - 5, BASE - p.h - 5, p.x + p.wr + 5, SH];
      mtTone.push(...soft(okS, box, { spacing: 2.6, angle: side ? 68 : 112, seed: 100 + i * 2 + side, maxLen: 20, ragged: .2, thr: .38, weight: dark }));
      mtTone.push(...soft((x, y) => okS(x, y) && dark(x, y) < .38, box, { spacing: 6.5, angle: side ? 68 : 112, seed: 300 + i * 2 + side, maxLen: 9, ragged: .5, light: true, weight: (x, y) => dark(x, y) * 3 + (y - (BASE - p.h)) / p.h * .5 - .25 }));
      mtTone.push(...soft(okS, box, { spacing: 3.4, angle: side ? 150 : 30, seed: 200 + i * 2 + side, maxLen: 10, ragged: .3, thr: .72, weight: dark }));
    }));
    const ground = x => SH - 6 - 10 * Math.sin(x / 140) - 6 * Math.sin(x / 47 + 1);
    const FE = forestEdge(25, 775, ground, 7, { hMin: 22, hMax: 62, gap: 6, slope: 3.6 });
    const feD = closeTo(FE, SH + 1);
    const shN = fbm(9, 3), shore = sample(25, 775, 6, x => SH + shN(x / 50) * 2);
    const REF = FE.map(([x, y]) => [x, 2 * SH - y]), refD = closeTo(REF, SH);
    const MREF = MT.map(([x, y]) => [x, 2 * SH - y]);
    const lake = (x, y) => y > SH + 2 && y < 466 && x > 28 && x < 772;
    const brk = noise1(55);

    const ripC = [], r2 = R(61);
    for (let t = 0; t <= 1.0001; t += 1 / 16) {
      const y = SH + 8 + 125 * Math.pow(t, 1.4), cnt = 6 + Math.round(5 * t);
      for (let c = 0; c < cnt; c++) { const x = 30 + r2() * 720, l = 18 + 50 * t * r2(); ripC.push(sample(x, x + l, 3, xx => y + Math.sin(xx / 9) * .6)); }
    }
    const bkN = fbm(13, 4), bank = sample(25, 775, 5, x => 476 + bkN(x / 60) * 9);
    const rocks = [rock(262, 490, 42, 22, 1), rock(310, 494, 22, 12, 2), rock(605, 486, 34, 17, 3)];
    const big1 = spruce(112, 585, 330, 3), big2 = spruce(208, 568, 230, 8);
    const tufts = [], rt = R(71);
    for (let i = 0; i < 24; i++) { const x = 262 + i * 20 + rt() * 10; tufts.push(tuft(x, 476 + bkN(x / 60) * 9 + 8 + rt() * 34, 10 + rt() * 9, i)); }
    const reeds = [];
    for (let i = 0; i < 9; i++) {
      const x = 668 + i * 9 + rt() * 4, y = 484 + rt() * 6, h = 55 + rt() * 35, lean = (rt() - .3) * 12;
      reeds.push(path(`M${f1(x)} ${f1(y)} Q${f1(x + lean * .3)} ${f1(y - h * .6)} ${f1(x + lean)} ${f1(y - h)}`, { width: 1.2, dur: 220, tip: false }));
      if (i % 2 === 0) reeds.push(fill(ellipseD(x + lean * .85, y - h * .82, 2.4, 7)));
    }

    return [
      { t: { es: 'Dos cordilleras: la lejana, apenas una línea fina; la cercana, con picos asimétricos (una ladera más empinada que la otra) y la cresta llena de pequeños dientes de roca.',
             ru: 'Две гряды: дальняя — едва заметная тонкая линия; ближняя — с несимметричными вершинами (один склон круче другого) и гребнем, полным мелких скальных зубцов.' },
        draw: [...farSegs.map(sg => path(plD(sg), { width: 1, dur: 900 })), path(plD(MT), { width: 1.7, dur: 3200 })] },
      { t: { es: 'Las aristas bajan desde las cumbres y se ramifican, como las raíces de un árbol. Entre ellas quedan los barrancos: son el esqueleto de la montaña.',
             ru: 'Рёбра спускаются от вершин и ветвятся, как корни дерева. Между ними — ущелья: это скелет горы.' },
        draw: [ribs] },
      { t: { es: 'Luz y sombra por caras: la luz viene de la izquierda, así que a la derecha de cada arista hay sombra. Arriba la nieve queda blanca y solo asoman las rocas oscuras. La cordillera lejana, casi sin tono.',
             ru: 'Свет и тень по граням: свет слева, поэтому справа от каждого ребра — тень. Наверху снег остаётся белым, проступают только тёмные скалы. Дальняя гряда — почти без тона.' },
        draw: [mtTone, soft(both(zone(farD, [mtD]), (x, y) => y < BASE), [25, 100, 775, BASE], { spacing: 6, angle: 70, seed: 9, maxLen: 10, light: true, weight: x => MF(x + 4) - MF(x - 4) > 0 ? .8 : .1 })] },
      { t: { es: 'El bosque se dibuja como una masa: una línea de copas puntiagudas, cada una de distinta altura. No dibujes cada árbol.',
             ru: 'Лес рисуем массой: линия острых верхушек, каждая своей высоты. Не нужно рисовать каждое дерево.' },
        draw: [paper(feD), path(plD(FE), { width: 1.4, dur: 2400 }), path(plD(shore), { width: 1.5 })] },
      { t: { es: 'El bosque está más cerca que las montañas, por eso es la mancha más oscura. Trazos verticales y densos.',
             ru: 'Лес ближе гор, поэтому это самое тёмное пятно. Вертикальные плотные штрихи.' },
        draw: [soft(zone(feD), [25, 250, 775, SH], { spacing: 3.4, angle: 92, seed: 11, ragged: .2 }),
               soft(zone(feD), [25, 250, 775, SH], { spacing: 4, angle: 72, seed: 12, ragged: .4, maxLen: 10, weight: (x, y) => clamp((y - 285) / 40, 0, 1) })] },
      { t: { es: 'El lago refleja todo como un espejo, pero roto por pequeñas ondas: el bosque invertido con trazos verticales, las montañas muy suaves, y rayitas horizontales encima.',
             ru: 'Озеро отражает всё, как зеркало, но разбитое мелкой рябью: перевёрнутый лес вертикальными штрихами, горы — совсем светло, а сверху горизонтальные штрихи.' },
        draw: [soft(both(zone(refD), lake), [25, SH, 775, 420], { spacing: 3, angle: 90, seed: 13, ragged: .3, weight: (x, y) => .25 + .75 * brk(y * .35) }),
               soft(both(zone(closeTo(MREF, SH), [refD]), lake), [25, SH, 775, 470], { spacing: 7, angle: 90, seed: 14, light: true, weight: (x, y) => .2 + .8 * brk(y * .3 + 9) }),
               softCurves(lake, ripC, { seed: 15, ragged: .3 })] },
      { t: { es: 'La orilla de delante: una línea irregular, rocas con sus caras y matas de hierba. Junto al agua, unos juncos.',
             ru: 'Ближний берег: неровная линия, камни с гранями и пучки травы. У воды — камыши.' },
        draw: [paper(closeTo(bank, 600)), path(plD(bank), { width: 1.8 }),
               ...rocks.flatMap((k, i) => [paper(k.d), path(smoothD(k.outline), { width: 2.2 }), path(smoothD(k.facet), { width: 1.1 }),
                 ...soft(zone(k.d), [k.cx - k.rw * 1.2, k.cy - k.rh * 1.3, k.cx + k.rw * 1.2, k.cy + 2], { spacing: 2.6, angle: 70, seed: 20 + i, dark: true, weight: x => clamp((x - k.cx) / 25 + .5, 0, 1) })]),
               tufts, reeds] },
      { t: { es: 'Delante, dos abetos grandes: el eje, las ramas como arcos que cuelgan y las agujas en trazos cortos debajo. Son lo más cercano, así que van con más contraste y detalle.',
             ru: 'Впереди две большие ели: ось, ветки-дуги и хвоя короткими штрихами под ними. Они ближе всего, поэтому контрастнее и детальнее.' },
        draw: [paper(big2.sil), big2.branches, paper(big1.sil), big1.branches,
               big2.needles.filter(e => { const m = e.d.match(/M([\d.-]+) ([\d.-]+)/); return !zone(big1.sil)(+m[1], +m[2]); }), big1.needles] }
    ];
  }

  // =======================================================================
  // 3 · El desierto
  // =======================================================================
  function buildDesierto() {
    const HZ = 340;
    const mesaPts = wob([[30, HZ], [66, 333], [80, 318], [86, 300], [93, 268], [99, 250], [108, 241], [124, 238], [150, 236], [172, 240], [184, 237], [200, 239], [214, 236], [224, 238], [231, 246], [237, 262], [243, 288], [252, 306], [266, 322], [292, 334], [325, HZ]], 3, 5);
    const buttePts = wob([[470, HZ], [492, 331], [502, 303], [508, 290], [546, 289], [553, 302], [561, 326], [592, 337], [625, HZ]], 2, 6);
    const mesaD = closeTo(mesaPts, HZ + 1), butteD = closeTo(buttePts, HZ + 1);
    const okMesa = zone(mesaD), okButte = zone(butteD);
    const strata = [];
    [250, 263, 278, 296, 314].forEach((y, i) => strata.push(sample(30, 330, 4, x => y + Math.sin(x / 37 + i) * 1.5)));
    [300, 316].forEach((y, i) => strata.push(sample(470, 625, 4, x => y + Math.sin(x / 31 + i) * 1.2)));

    const midD = 'M30 405 C140 380, 250 362, 330 365 C400 368, 460 392, 540 404 C620 414, 700 398, 772 388';
    const crestY = x => 441 + (x - 380) * .075 + 5 * Math.sin((x - 380) / 110);
    const crestPts = [[50, 565], [120, 522], [190, 478], [280, 452], [380, 441]].concat(sample(400, 772, 12, crestY));
    const bigD = smoothD(crestPts);
    const slipD = smoothD(crestPts.slice(0, 5)) + ' L380 600 L50 600 Z';
    const dune = zone(bigD + ' L772 600 L50 600 Z');

    const cactusD = 'M591 548 C590 520, 591 495, 590 478 C584 480, 572 478, 566 470 C560 462, 558 448, 559 425 C559 410, 577 410, 577 424 ' +
      'C577 444, 579 455, 590 458 C590 430, 590 410, 591 392 C592 368, 626 368, 627 392 C627 420, 627 440, 627 486 ' +
      'C634 484, 640 478, 641 466 L641 446 C641 432, 659 432, 659 446 C659 470, 658 490, 650 498 C645 504, 636 506, 627 506 L628 548';
    const cactusZ = cactusD + ' L591 548 Z';
    const ribs = ['M600 546 C599 470, 600 410, 600 377', 'M609 546 C609 470, 609 410, 609 372', 'M618 546 C618 470, 618 410, 617 377',
      'M568 466 C566 450, 567 432, 568 416', 'M650 492 C650 470, 650 452, 650 438'];
    function shrub(x, y, seed) {
      const r = R(seed); let d = '';
      for (let i = 0; i < 9; i++) {
        const a = (-160 + i * 17 + (r() - .5) * 12) * Math.PI / 180, L = 12 + r() * 14;
        d += `M${x} ${y} Q${f1(x + Math.cos(a) * L * .5)} ${f1(y + Math.sin(a) * L * .5 - 2)} ${f1(x + Math.cos(a) * L)} ${f1(y + Math.sin(a) * L)} `;
      }
      return path(d.trim(), { width: 1.5, dur: 300, tip: false });
    }
    function camel(x, y, s) {
      const pts = [[3, 0], [3, -8], [1, -11], [4, -15], [9, -20], [14, -16], [18, -14], [21, -17], [24, -21], [28, -22], [29, -20], [25, -19], [22, -12], [21, -8], [21, 0], [19, 0], [19, -7], [7, -7], [6, 0]];
      return fill(polyD(pts.map(([a, b]) => [x + a * s, y + b * s])));
    }
    const ripC = [];
    for (let k = 0; k < 13; k++) ripC.push(sample(370, 772, 4, x => crestY(Math.max(380, x)) + 14 + k * 11 * (1 + k * .06) + 3.5 * Math.sin(x / 26 + k * .7)));
    for (let k = 0; k < 6; k++) ripC.push(sample(340, 772, 4, x => 402 + k * 7 - (x - 340) * .01 + 2 * Math.sin(x / 22 + k)));
    const midZ = zone(midD + ' L772 440 L30 440 Z');

    return [
      { t: { es: 'Al fondo, mesetas de roca: cimas planas y paredes casi verticales. El horizonte queda bajo para que el cielo sea grande.',
             ru: 'Вдали — скалистые столовые горы: плоские вершины и почти отвесные стены. Горизонт низкий, чтобы небо было большим.' },
        draw: [path(smoothD(mesaPts), { width: 1.3 }), path(smoothD(buttePts), { width: 1.2 }),
               wline([[325, HZ], [470, HZ]], .6, 3, { width: 1.2 }), wline([[625, HZ], [772, HZ]], .6, 4, { width: 1.2 })] },
      { t: { es: 'Las dunas son curvas largas y suaves. La duna grande tiene una cresta afilada: es la línea más importante del dibujo.',
             ru: 'Дюны — длинные плавные кривые. У большой дюны острый гребень — это главная линия рисунка.' },
        draw: [path(midD, { width: 1.4 }), path(bigD, { width: 2.4 })] },
      { t: { es: 'Un sol enorme y bajo, a la derecha, y unas franjas de calima en el aire caliente.',
             ru: 'Огромное низкое солнце справа и несколько полос марева в горячем воздухе.' },
        draw: [wring(690, 175, 36, 36, .8, 5, { width: 1.6 }),
               wline([[560, 222], [660, 220], [760, 224]], 1, 1, { kind: 'hatch' }), wline([[420, 236], [520, 238]], 1, 2, { kind: 'hatch', light: true }),
               wline([[600, 250], [700, 249]], 1, 3, { kind: 'hatch', light: true })] },
      { t: { es: 'El saguaro: un tronco redondeado con brazos que suben haciendo curvas suaves. Las costillas verticales siguen su forma. Añade matorrales secos.',
             ru: 'Сагуаро: округлый ствол и ветви, плавно изгибающиеся вверх. Вертикальные рёбра повторяют форму. Добавьте сухие кустики.' },
        draw: [paper(cactusZ), path(cactusD, { width: 2.6 }), ...ribs.map(d => path(d, { width: 1.4, dur: 400, tip: false })),
               shrub(200, 528, 1), shrub(470, 548, 2), shrub(742, 526, 3)] },
      { t: { es: 'Sombras: el sol está a la derecha, así que la ladera empinada de la duna, el lado izquierdo del cactus y las paredes de roca que miran a la izquierda quedan oscuros.',
             ru: 'Тени: солнце справа, поэтому крутой склон дюны, левая сторона кактуса и стены скал, обращённые влево, в тени.' },
        draw: [soft(zone(slipD), [50, 440, 380, 600], { spacing: 4, angle: 72, seed: 1, ragged: .5, weight: (x, y) => clamp(1.1 - (y - 450) / 170 + (380 - x) / 900, 0, 1) }),
               soft(okMesa, [30, 230, 330, HZ], { spacing: 4.5, angle: 92, seed: 2, maxLen: 20, light: true, weight: x => clamp((140 - x) / 70, 0, 1) }),
               soft(okButte, [470, 285, 625, HZ], { spacing: 4.5, angle: 92, seed: 3, maxLen: 18, light: true, weight: x => clamp((525 - x) / 40, 0, 1) }),
               soft(zone(cactusZ), [555, 365, 662, 550], { spacing: 2.2, angle: 88, seed: 4, ragged: .15, dark: true, thr: .3, weight: x => clamp((614 - x) / 14, 0, 1) + (x > 638 && x < 648 ? .8 : 0) + (x < 572 ? .8 : 0) }),
               soft(zone(cactusZ), [555, 365, 662, 550], { spacing: 4, angle: 84, seed: 14, ragged: .4, maxLen: 16 }),
               soft(zone(ellipseD(540, 553, 58, 7), [cactusZ]), [480, 544, 600, 562], { spacing: 2.5, angle: 10, seed: 5, dark: true })] },
      { t: { es: 'El viento dibuja ondulaciones en la arena: líneas paralelas que siguen la forma de la duna y se cortan de vez en cuando.',
             ru: 'Ветер рисует на песке рябь: параллельные линии, которые повторяют форму дюны и иногда прерываются.' },
        draw: [softCurves(both(dune, not(zone(cactusZ))), ripC.slice(0, 13), { seed: 6, ragged: .6, width: 1.1 }),
               softCurves(midZ, ripC.slice(13), { seed: 7, ragged: .7, light: true }),
               softCurves(okMesa, strata.slice(0, 5), { seed: 8, ragged: .5, width: .9 }), softCurves(okButte, strata.slice(5), { seed: 9, ragged: .5, width: .9 })] },
      { t: { es: 'Para terminar, una caravana muy pequeña sobre la duna del fondo: muestra lo inmenso que es el desierto.',
             ru: 'И в конце — крошечный караван на дальней дюне: он показывает, как огромна пустыня.' },
        draw: [camel(112, 389, .9), camel(146, 384, .9), camel(180, 380, .85), wline([[100, 391], [205, 380]], .5, 9, { kind: 'hatch', light: true })] }
    ];
  }

  // =======================================================================
  // 4 · Siberia en invierno
  // =======================================================================
  function buildSiberia() {
    const hill = x => 300 - 14 * Math.sin(x / 160 + .5) - 6 * Math.sin(x / 61);
    const FE = forestEdge(25, 775, hill, 19, { hMin: 14, hMax: 42, gap: 5, slope: 3.8 });
    const feD = closeTo(FE, 312);
    const fhN = fbm(3, 3), farHill = sample(25, 775, 5, x => 250 - 22 * Math.sin(x / 210 + 2) + fhN(x / 60) * 6);

    const W = n => wob(n, .9, 31);
    const houseSil = polyD([[280, 357], [385, 250], [492, 357], [462, 357], [462, 452], [308, 452], [308, 357]]);
    const okHouse = zone(houseSil);
    const roofD = smoothD(wob([[288, 356], [385, 268], [482, 356]], .8, 3));
    const snowTop = 'M279 358 C278 346, 286 340, 296 333 C330 305, 360 278, 385 252 C410 278, 440 305, 474 333 C484 340, 492 346, 491 358';
    const snowBottom = 'M279 358 C284 364, 292 362, 296 357 C320 336, 350 310, 384 280 C418 310, 450 336, 474 357 C478 362, 486 364, 491 358';
    const win = [[362, 375], [408, 375], [408, 417], [362, 417]];
    const winZ = polyD([[350, 350], [420, 350], [420, 426], [350, 426]]);
    const logs = [364, 377, 391, 404, 418, 431, 444].map((y, i) => path(smoothD(wob([[308, y], [462, y + (i % 2) * .8]], 1, 40 + i)), { width: 1.7, dur: 380, minus: [winZ] }));
    const wallTone = soft(zone(polyD([[310, 358], [460, 358], [460, 450], [310, 450]]), [winZ]), [308, 356, 462, 452], { spacing: 3.2, angle: 82, seed: 44, maxLen: 11, ragged: .4, dark: true, weight: (x, y) => .45 + .4 * clamp((y - 358) / 90, 0, 1) });
    const gableTone = soft(zone(polyD([[300, 356], [385, 284], [470, 356]]), [ellipseD(385, 322, 11, 11)]), [296, 280, 474, 358], { spacing: 3, angle: 82, seed: 45, maxLen: 9, dark: true, weight: (x, y) => clamp(1 - (y - 290) / 70, .25, .9) });
    const ends = [];
    [357, 370, 384, 397, 411, 424, 438].forEach((y, i) => [303, 467].forEach((x, j) => {
      const rr = R(i * 7 + j + 1), rad = 5.5 + rr() * 1.5;
      ends.push(path(smoothD(wob(ring(x, y + 1, rad, rad * .92, 330), .5, i + j + 1, true), true), { width: 1.5, dur: 160, tip: false }));
    }));
    const chim = [[420, 284], [437, 284], [437, 318], [420, 303]];
    const fence = [];
    [[492, 452, 34], [520, 458, 36], [548, 464, 38], [576, 470, 40]].forEach(([x, b, h]) => {
      fence.push(paper(polyD([[x - 3.5, b], [x - 3.5, b - h], [x + 3.5, b - h], [x + 3.5, b]])), path(smoothD(W([[x - 3.5, b], [x - 3.5, b - h]])), { width: 1.4, dur: 200 }),
        path(smoothD(W([[x + 3.5, b - h], [x + 3.5, b]])), { width: 1.4, dur: 200 }),
        path(`M${x - 6} ${b - h + 1} C${x - 5} ${b - h - 7}, ${x + 5} ${b - h - 7}, ${x + 6} ${b - h + 1}`, { width: 1.4, dur: 200 }));
    });
    const posts = polyD([[488, 400], [584, 400], [584, 480], [488, 480]]);
    fence.push(wline([[466, 432], [580, 448]], .8, 51, { width: 1.3, minus: [] }), wline([[466, 444], [580, 460]], .8, 52, { width: 1.3 }));

    const s1 = spruce(132, 548, 330, 21, { snow: 6 }), s2 = spruce(668, 532, 285, 25, { snow: 5.5 });
    const ok1 = zone(s1.sil), ok2 = zone(s2.sil);
    const bn = fbm(61, 3), bx = y => 238 + bn(y / 70) * 7, bw = y => 3 + 5 * (y - 150) / 330;
    const ys = sample(150, 480, 15, y => y).map(p => p[0]);
    const bL = ys.map(y => [bx(y) - bw(y), y]), bR = ys.map(y => [bx(y) + bw(y), y]);
    const birchSil = polyD(bL.concat(bR.slice().reverse()));
    const okBirch = zone(birchSil);
    const rb = R(63), branches = [], twigs = [], marks = [];
    const grow = (x, y, ang, len, w, depth) => {
      if (depth === 0 || len < 6) return;
      const a = ang * Math.PI / 180, bend = (rb() - .5) * 14;
      const ex = x + Math.cos(a) * len, ey = y + Math.sin(a) * len;
      const cx = x + Math.cos((ang + bend) * Math.PI / 180) * len * .5, cy = y + Math.sin((ang + bend) * Math.PI / 180) * len * .5;
      (depth > 2 ? branches : twigs).push(path(`M${f1(x)} ${f1(y)} Q${f1(cx)} ${f1(cy)} ${f1(ex)} ${f1(ey)}`, { width: w, dur: depth > 2 ? 260 : 90, tip: false, kind: depth > 2 ? 'main' : 'hatch' }));
      const k = 2 + (rb() < .4 ? 1 : 0);
      for (let i = 0; i < k; i++) grow(ex, ey, ang + (i - (k - 1) / 2) * (24 + rb() * 14) + (rb() - .5) * 10 + (depth < 3 ? 10 : 0), len * (.62 + rb() * .15), Math.max(.7, w * .7), depth - 1);
    };
    [[196, 1], [222, -1], [250, 1], [280, -1], [312, 1], [345, -1]].forEach(([y, s]) => grow(bx(y) + s * bw(y) * .8, y, s > 0 ? -38 - rb() * 15 : -142 + rb() * 15, 30 + rb() * 16, 1.4, 4));
    grow(bx(150), 150, -88, 26, 1.4, 4);
    for (let i = 0; i < 16; i++) {
      const y = 170 + i * 19 + rb() * 8, s = rb() < .5 ? -1 : 1, x = bx(y) + s * bw(y) * .2, l = bw(y) * (.6 + rb() * .9);
      marks.push(path(`M${f1(x - l * .5)} ${f1(y)} q${f1(l * .5)} -1.5 ${f1(l)} 0`, { width: 2.2, dur: 120, tip: false, kind: 'hatch' }));
    }
    [[200, 1], [262, 1], [300, -1]].forEach(([y, s]) => { const x = bx(y) + s * bw(y) * .6; marks.push(fill(polyD([[x - 3, y - 5], [x + 4, y - 2], [x + 2, y + 6], [x - 4, y + 3]]))); });

    const drifts = [
      sample(25, 300, 6, x => 512 + 6 * Math.sin(x / 50)), sample(330, 775, 6, x => 520 + 7 * Math.sin(x / 70 + 1)),
      sample(25, 280, 6, x => 470 + 4 * Math.sin(x / 40 + 2)), sample(600, 775, 6, x => 478 + 5 * Math.sin(x / 45))
    ];
    const prints = [];
    for (let i = 0; i < 9; i++) {
      const t = i / 8, cx = 384 - 30 * t * t + (i % 2 ? 6 : -6) * (1 + t), cy = 462 + 95 * t, s = .7 + .8 * t;
      prints.push(fill(ellipseD(cx, cy, 3 * s, 1.6 * s)));
    }
    const groundOk = (x, y) => y > 300 && !ok1(x, y) && !ok2(x, y) && !okHouse(x, y) && !okBirch(x, y);

    return [
      { t: { es: 'A lo lejos, colinas suaves y la taiga: una franja de abetos puntiagudos que sube y baja con el terreno.',
             ru: 'Вдали — пологие холмы и тайга: полоса острых елей, которая поднимается и опускается вместе с рельефом.' },
        draw: [path(plD(farHill), { width: 1.1 }), paper(feD), path(plD(FE), { width: 1.4, dur: 2400 })] },
      { t: { es: 'La taiga es oscura contra la nieve: sombréala con trazos verticales. Las colinas del fondo, apenas un toque.',
             ru: 'Тайга тёмная на фоне снега: заштрихуйте её вертикальными штрихами. Дальние холмы — едва касаясь.' },
        draw: [soft(zone(feD), [25, 250, 775, 312], { spacing: 3.6, angle: 92, seed: 3, ragged: .25 }),
               soft(zone(closeTo(farHill, 300), [feD]), [25, 220, 775, 300], { spacing: 8, angle: 100, seed: 4, light: true, maxLen: 14, weight: (x, y) => clamp((y - 240) / 50, 0, 1) })] },
      { t: { es: 'La isba: las paredes y el techo a dos aguas. Aunque es una casa, dibújala a mano alzada: la madera nunca es perfectamente recta.',
             ru: 'Изба: стены и двускатная крыша. Хоть это и дом, рисуйте от руки: дерево никогда не бывает идеально ровным.' },
        draw: [paper(houseSil), path(smoothD(W([[308, 356], [308, 452]])), { width: 2.4 }), path(smoothD(W([[462, 356], [462, 452]])), { width: 2.4 }),
               path(roofD, { width: 2.2 }), path(smoothD(W([[300, 356], [470, 356]])), { width: 1.8 })] },
      { t: { es: 'Encima, una capa gruesa y blanda de nieve que sobresale del borde. La casa es de troncos: líneas horizontales y extremos redondos en las esquinas. La ventana lleva un marco tallado. Da tono a la madera, más oscuro bajo el alero: así la casa destaca sobre la nieve.',
             ru: 'Сверху — толстый мягкий слой снега, нависающий над краем. Изба из брёвен: горизонтальные линии и круглые торцы на углах. Окно — с резным наличником. Добавьте тон дереву, темнее под свесом крыши: так изба выделяется на снегу.' },
        draw: [path(snowTop, { width: 2.2 }), path(snowBottom, { width: 1.7 }),
               ...[300, 312, 458, 470].map((x, i) => path(`M${x - 2} 361 L${x} ${370 + (i % 2) * 6} L${x + 2} 361`, { width: 1, dur: 120, tip: false })),
               wring(385, 322, 9, 9, .5, 2, { width: 1.3 }),
               logs, ends, path(smoothD(W(win.concat([win[0]]))), { width: 1.6 }), line(385, 375, 385, 417, { width: 1.2 }), line(362, 395, 408, 395, { width: 1.2 }),
               path('M352 375 C360 362, 373 357, 385 349 C397 357, 410 362, 418 375', { width: 1.5 }), path('M357 371 C366 364, 376 361, 385 356 C394 361, 404 364, 413 371', { width: 1 }),
               path('M352 421 L418 421 M356 421 q4 6 8 0 q4 6 8 0 q4 6 8 0 q4 6 8 0 q4 6 8 0 q4 6 8 0 q4 6 8 0 q4 6 8 0', { width: 1.1 }),
               soft(zone(polyD(win)), [362, 375, 408, 417], { spacing: 2, angle: 60, seed: 9, dark: true, ragged: .1 }), wallTone, gableTone] },
      { t: { es: 'La chimenea con su gorro de nieve y el humo, que sube y se lo lleva el viento. Junto a la casa, una cerca medio enterrada en la nieve.',
             ru: 'Труба со снежной шапкой и дым, который поднимается и уходит по ветру. Рядом с избой — забор, наполовину утонувший в снегу.' },
        draw: [paper(polyD(chim)), path(smoothD(W(chim.concat([chim[0]]))), { width: 1.5 }), path('M416 286 C417 276, 440 276, 441 286', { width: 1.5 }),
               path('M428 274 C418 250, 446 238, 440 216 C434 194, 470 186, 478 164 C486 142, 520 136, 545 120', { width: 1.4 }),
               path('M436 270 C430 252, 452 244, 448 224 C444 206, 476 196, 486 176', { width: 1, kind: 'hatch' }), fence] },
      { t: { es: 'Los abetos: primero el eje; después cada rama como un arco que cuelga, más larga cuanto más abajo. Ninguna rama es igual a otra.',
             ru: 'Ели: сначала ствол-ось, потом каждая ветка — провисающая дуга, чем ниже, тем длиннее. Ни одна ветка не похожа на другую.' },
        draw: [paper(s1.sil), s1.branches, paper(s2.sil), s2.branches] },
      { t: { es: 'Debajo de cada rama, las agujas: trazos cortos que caen. Deja una franja blanca encima de la rama: es la nieve. Aquí el blanco del papel trabaja por ti.',
             ru: 'Под каждой веткой — хвоя: короткие падающие штрихи. Оставьте белую полоску над веткой — это снег. Здесь белая бумага работает за вас.' },
        draw: [s1.snowLines, s2.snowLines, s1.needles, s2.needles] },
      { t: { es: 'El abedul: tronco blanco que se afina hacia arriba, con marcas oscuras horizontales y ramas finas que cuelgan.',
             ru: 'Берёза: белый ствол, сужающийся кверху, с тёмными поперечными чёрточками и тонкими свисающими ветками.' },
        draw: [paper(birchSil), path(smoothD(bL), { width: 2 }), path(smoothD(bR), { width: 2 }), branches, twigs, marks] },
      { t: { es: 'La nieve del suelo: montones suaves, apenas unas líneas. Las huellas llevan hasta la casa y las sombras sobre la nieve son muy claras.',
             ru: 'Снег на земле: мягкие сугробы, всего несколько линий. Следы ведут к избе, а тени на снегу очень светлые.' },
        draw: [softCurves(groundOk, drifts, { seed: 3, ragged: .5, width: 1.2, kind: 'main', dur: 700 }),
               path('M300 452 C330 448, 350 455, 384 450 C420 446, 440 452, 470 450', { width: 1.3 }), prints,
               soft(groundOk, [140, 538, 330, 562], { spacing: 4.5, angle: 8, seed: 8, light: true, weight: (x, y) => clamp(1 - Math.abs(y - 550) / 12 - (x - 140) / 260, 0, 1) }),
               soft(groundOk, [668, 528, 790, 552], { spacing: 4.5, angle: 8, seed: 9, light: true, weight: (x, y) => clamp(1 - Math.abs(y - 536) / 12, 0, 1) }),
               soft(groundOk, [462, 450, 600, 476], { spacing: 4.5, angle: 8, seed: 10, light: true, weight: (x, y) => clamp(1 - (x - 462) / 140 - Math.abs(y - 462) / 16, 0, 1) })] },
      { t: { es: 'Un sol de invierno, pálido y bajo, y unos copos sueltos. ¡Listo: un paisaje siberiano!',
             ru: 'Бледное низкое зимнее солнце и редкие снежинки. Готово — сибирский пейзаж!' },
        draw: [wring(660, 95, 22, 22, .6, 4, { width: 1.3 }),
               path(smoothD(wob(ring(660, 95, 34, 34, 330), .8, 5)), { kind: 'hatch', light: true }),
               ...(() => { const r = R(99), o = []; for (let i = 0; i < 40; i++) { const x = 30 + r() * 740, y = 40 + r() * 230; if (!ok1(x, y) && !ok2(x, y) && Math.hypot(x - 660, y - 95) > 40 && !(x > 400 && x < 560 && y > 110 && y < 280)) o.push(dot(x, y, { r: 1.6 + r() })); } return o; })()] }
    ];
  }

  // Los pasos se construyen la primera vez que se necesitan
  const lazy = (o, build) => { let s = null; Object.defineProperty(o, 'steps', { get: () => s || (s = build()), enumerable: true, configurable: true }); return o; };

  window.MODULES.push({
    id: 'paisaje', n: '05', title: { es: 'Paisaje', ru: 'Пейзаж' },
    desc: { es: 'Mar, montañas, desierto y la nieve de Siberia: paisajes lineales paso a paso.',
            ru: 'Море, горы, пустыня и сибирский снег — линейные пейзажи шаг за шагом.' }
  });
  window.LESSONS.push(
    lazy({ id: 'mar-isla', n: 7, module: 'paisaje', title: { es: 'El mar y la isla', ru: 'Море и остров' },
      intro: { es: 'El mar, una isla con palmeras, un velero, el sol y las nubes. En la naturaleza casi nada es recto: deja que la línea respire.',
               ru: 'Море, остров с пальмами, парусник, солнце и облака. В природе почти ничего не бывает прямым — пусть линия дышит.' } }, buildMar),
    lazy({ id: 'lago-montanas', n: 8, module: 'paisaje', title: { es: 'Lago, bosque y montañas', ru: 'Озеро, лес и горы' },
      intro: { es: 'Tres planos: montañas al fondo, bosque en el medio y lago delante. Lo lejano es claro y simple; lo cercano, oscuro y detallado.',
               ru: 'Три плана: горы вдали, лес посередине и озеро впереди. Далёкое — светлое и простое, близкое — тёмное и детальное.' } }, buildLago),
    lazy({ id: 'desierto', n: 7, module: 'paisaje', title: { es: 'El desierto', ru: 'Пустыня' },
      intro: { es: 'Mesetas de roca, dunas, un saguaro y un sol enorme. Aquí todo depende de las curvas largas y del cielo grande.',
               ru: 'Скалистые столовые горы, дюны, кактус-сагуаро и огромное солнце. Здесь всё решают длинные кривые и большое небо.' } }, buildDesierto),
    lazy({ id: 'siberia', n: 10, module: 'paisaje', title: { es: 'Siberia en invierno', ru: 'Сибирь зимой' },
      intro: { es: 'La taiga nevada, una isba de troncos con humo en la chimenea, abetos cargados de nieve y un abedul. Con nieve, se dibuja dejando blanco.',
               ru: 'Заснеженная тайга, бревенчатая изба с дымом из трубы, ели под снегом и берёза. Снег рисуют, оставляя бумагу белой.' } }, buildSiberia)
  );
})();
