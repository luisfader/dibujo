/* Luis Fader Arte — ayudantes de geometría para las lecciones.
   Todas las lecciones se dibujan en un lienzo de 800 × 600. */
(function () {
  const r1 = n => Math.round(n * 10) / 10;
  const P = (x, y) => r1(x) + ' ' + r1(y);
  const S = Math.SQRT1_2;

  // ---- elementos básicos -------------------------------------------------
  // kind: main (línea firme) · guide (línea guía) · hidden (arista oculta)
  //       hatch (rayado) · leader (línea de etiqueta)
  function path(d, o) { return Object.assign({ type: 'path', kind: 'main', d }, o || {}); }
  function line(x1, y1, x2, y2, o) { return path(`M${P(x1, y1)} L${P(x2, y2)}`, o); }

  function polyD(pts, closed = true) {
    return 'M' + pts.map(p => P(p[0], p[1])).join(' L') + (closed ? ' Z' : '');
  }
  function poly(pts, closed, o) { return path(polyD(pts, closed), o); }
  function rectD(x, y, w, h) { return polyD([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]); }
  function rect(x, y, w, h, o) { return path(rectD(x, y, w, h), o); }

  function ellipseD(cx, cy, rx, ry) {
    return `M${P(cx - rx, cy)} A${r1(rx)} ${r1(ry)} 0 1 0 ${P(cx + rx, cy)} A${r1(rx)} ${r1(ry)} 0 1 0 ${P(cx - rx, cy)} Z`;
  }
  function circleD(cx, cy, r) { return ellipseD(cx, cy, r, r); }
  function ellipse(cx, cy, rx, ry, o) { return path(ellipseD(cx, cy, rx, ry), o); }
  function circle(cx, cy, r, o) { return path(circleD(cx, cy, r), o); }
  // mitad delantera (de abajo) y trasera (de arriba) de una elipse
  function ellipseFront(cx, cy, rx, ry, o) {
    return path(`M${P(cx - rx, cy)} A${r1(rx)} ${r1(ry)} 0 0 0 ${P(cx + rx, cy)}`, o);
  }
  function ellipseBack(cx, cy, rx, ry, o) {
    return path(`M${P(cx - rx, cy)} A${r1(rx)} ${r1(ry)} 0 0 1 ${P(cx + rx, cy)}`, o);
  }

  // ---- curvas suaves (Catmull-Rom → Bézier) ------------------------------
  function segs(pts, closed) {
    const n = pts.length;
    const get = i => closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))];
    const last = closed ? n : n - 1;
    let s = '';
    for (let i = 0; i < last; i++) {
      const p0 = get(i - 1), p1 = get(i), p2 = get(i + 1), p3 = get(i + 2);
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
      const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      s += ` C${P(c1[0], c1[1])} ${P(c2[0], c2[1])} ${P(p2[0], p2[1])}`;
    }
    return s;
  }
  function smoothD(pts, closed) { return 'M' + P(pts[0][0], pts[0][1]) + segs(pts, closed) + (closed ? ' Z' : ''); }
  function smooth(pts, closed, o) { return path(smoothD(pts, closed), o); }

  // ---- sombreado ---------------------------------------------------------
  // Rayado de líneas paralelas que cubre "box"; se recorta con o.clip / o.minus.
  function hatch(box, spacing, angle, o) {
    const [x0, y0, x1, y1] = box;
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    const R = Math.hypot(x1 - x0, y1 - y0) / 2;
    const a = angle * Math.PI / 180, dx = Math.cos(a), dy = Math.sin(a);
    const out = [];
    let flip = false;
    for (let off = -R + spacing / 2; off <= R; off += spacing) {
      const px = cx - dy * off, py = cy + dx * off;
      const A = [px - dx * R, py - dy * R], B = [px + dx * R, py + dy * R];
      const [s, e] = flip ? [B, A] : [A, B];
      flip = !flip;
      out.push(path(`M${P(s[0], s[1])} L${P(e[0], e[1])}`, Object.assign({ kind: 'hatch' }, o || {})));
    }
    return out;
  }

  // Esfera con luz desde arriba a la izquierda.
  // k > 0: la curva entra en la zona de sombra; k < 0: entra en la zona de luz.
  function poles(cx, cy, r) { return [[cx + r * S, cy - r * S], [cx - r * S, cy + r * S]]; }
  function crescentD(cx, cy, r, k) {
    const [p1, p2] = poles(cx, cy, r);
    const ry = Math.max(0.01, Math.abs(k)) * r, sw = k >= 0 ? 0 : 1;
    return `M${P(p1[0], p1[1])} A${r1(r)} ${r1(r)} 0 0 1 ${P(p2[0], p2[1])} A${r1(r)} ${r1(ry)} -45 0 ${sw} ${P(p1[0], p1[1])} Z`;
  }
  function terminatorD(cx, cy, r, k) {
    const [p1, p2] = poles(cx, cy, r);
    const ry = Math.max(0.01, Math.abs(k)) * r, sw = k >= 0 ? 0 : 1;
    return `M${P(p2[0], p2[1])} A${r1(r)} ${r1(ry)} -45 0 ${sw} ${P(p1[0], p1[1])}`;
  }
  // Rayado que sigue la forma redonda (arcos como meridianos).
  function formHatch(cx, cy, r, k0, k1, n, o) {
    const out = [];
    for (let i = 0; i < n; i++) {
      const k = k0 + (k1 - k0) * (i / (n - 1));
      out.push(path(terminatorD(cx, cy, r, k), Object.assign({ kind: 'hatch' }, o || {})));
    }
    return out;
  }

  // ---- puntos, etiquetas y rellenos --------------------------------------
  function dot(x, y, o) { return Object.assign({ type: 'dot', kind: 'dot', x, y }, o || {}); }
  // text: 'A' o { es, en, ru }. o.to = [x, y] dibuja una línea hasta el detalle.
  function label(x, y, text, o) {
    o = o || {};
    const lbl = Object.assign({ type: 'label', kind: 'label', x, y, text }, o);
    if (!o.to) return lbl;
    const from = o.from || [x, y + 26];
    return [lbl, line(from[0], from[1], o.to[0], o.to[1], { kind: 'leader', tip: false })];
  }
  function fill(d, o) { return Object.assign({ type: 'fill', kind: 'fill', d }, o || {}); }
  function paper(d, o) { return Object.assign({ type: 'fill', kind: 'paper', d }, o || {}); }

  window.G = {
    path, line, poly, polyD, rect, rectD, ellipse, ellipseD, circle, circleD,
    ellipseFront, ellipseBack, segs, smooth, smoothD, hatch, crescentD, terminatorD,
    formHatch, dot, label, fill, paper
  };
})();
