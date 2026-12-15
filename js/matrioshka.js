/* Luis Fader Arte — La matrioshka (lección a color).
   Formas tomadas del dibujo de Luis Fader (img/matrioshka.webp).
   Primero el dibujo lineal; después, el color.
   Las coordenadas están en píxeles de la foto recortada (1000 × 1610) y se pasan al lienzo con T(). */
(function () {
  const { path, smoothD, polyD, segs, line, circle, circleD, fill, dot } = window.G;
  const s = 0.366;
  const T = (x, y) => [400 + (x - 497) * s, 18 + (y - 40) * s];
  const tp = a => a.map(p => T(p[0], p[1]));
  const sD = (a, closed) => smoothD(tp(a), closed);
  const g = o => Object.assign({ kind: 'guide' }, o);
  const sm = (a, closed, w, o) => path(sD(a, closed), Object.assign({ width: w }, o || {}));
  const cD = (x, y, r) => circleD(...T(x, y), r * s);
  const ring = (x, y, r, o) => circle(...T(x, y), r * s, o);

  // ---- colores (los del dibujo original) ----
  const C = {
    ink: '#3b2f2a', piel: '#f5cdb6', mejilla: '#f27a9a', labio: '#d93a2c', pelo: '#262222',
    ojo: '#4fa37a', panuelo: '#f2b12e', cuerpo: '#f7e29c', rojo: '#e5372a', base: '#c41f3a',
    rosa: '#f2766c', naranja: '#f0501f', hoja: '#1f9a5c', azul: '#4f96bf', nudo: '#f4d84a'
  };

  // ---- formas ----
  const silueta = [[205, 1428], [130, 1335], [82, 1225], [55, 1100], [50, 980], [65, 860], [100, 745], [150, 645], [193, 572],
    [183, 470], [186, 355], [202, 250], [238, 160], [300, 96], [400, 60], [497, 52], [597, 60], [697, 98], [762, 165], [795, 265],
    [805, 390], [805, 500], [800, 572], [850, 645], [900, 745], [935, 860], [950, 980], [945, 1100], [918, 1225], [870, 1335], [795, 1428]];
  const base = [[205, 1428], [190, 1460], [186, 1505], [205, 1548], [340, 1566], [500, 1572], [660, 1566], [812, 1548], [834, 1505], [830, 1460], [795, 1428]];
  const baseTop = [[205, 1428], [500, 1468], [795, 1428]];
  const cara = [490, 390, 240];
  const caraD = cD(...cara);
  // el pañuelo amarillo rodea la cara y baja como una capa que cubre los hombros, hasta las mangas
  const capaIzq = [[472, 660], [400, 668], [300, 690], [200, 722], [140, 745], [94, 768]];
  const capaDer = [[542, 660], [614, 668], [714, 690], [814, 722], [874, 745], [906, 768]];
  const panuelo = silueta.slice(6, 25).concat(capaDer.slice().reverse(), capaIzq);
  const panuelo2 = sD(silueta.slice(6, 25), false) + segs(tp([[900, 745]].concat(capaDer.slice().reverse(), capaIzq, [[100, 745]])), false) + ' Z';
  const pelo = [[245, 455], [236, 360], [255, 268], [300, 200], [370, 160], [450, 142], [530, 140], [610, 160], [680, 205], [718, 270],
    [730, 335], [726, 380], [702, 345], [668, 300], [625, 268], [580, 264], [540, 286], [495, 298], [450, 286], [410, 262], [372, 262],
    [338, 300], [306, 338], [278, 384], [266, 455]];
  // ojos de muñeca: grandes y redondeados, con iris grande, dos brillos y pestañas rizadas
  const espejo = a => a.map(([x, y]) => [974 - x, y]);
  const ojoI = [[300, 418], [318, 389], [358, 373], [401, 381], [428, 408], [406, 438], [364, 450], [322, 442]];
  const ojoD = espejo(ojoI);
  const parpadoI = [[430, 409], [402, 380], [358, 371], [316, 388], [298, 416], [283, 401]], parpadoD = espejo(parpadoI);
  const cejaI = [[298, 340], [330, 323], [370, 320], [406, 333]], cejaD = espejo(cejaI);
  const pestanaI = [[[302, 408], [289, 399], [283, 386]], [[311, 396], [298, 382], [296, 366]], [[324, 386], [314, 368], [314, 352]],
    [[341, 378], [336, 360], [342, 346]], [[316, 441], [306, 450], [300, 460]], [[332, 447], [326, 457], [324, 467]]];
  const pestanaD = pestanaI.map(espejo);
  const iris = [[364, 413, 36], [610, 413, 36]];
  const ojoDs = [ojoI, ojoD].map(o => sD(o, true));
  const ojoTrazos = (w) => [cl(ojoI, w * .8), cl(ojoD, w * .8), ln(parpadoI, w * 1.4), ln(parpadoD, w * 1.4)];
  const irisTrazos = () => iris.map(([x, y, r], i) => ring(x, y, r, { width: 1.5, clip: ojoDs[i] }));
  const brillos = () => iris.flatMap(([x, y]) => [dot(...T(x, y + 1), { r: 5.6 }),
    dot(...T(x + 13, y - 12), { r: 2.6, color: '#fff' }), dot(...T(x - 11, y + 13), { r: 1.4, color: '#fff' })]);
  const pestanas = (w) => [...pestanaI, ...pestanaD].map(a => ln(a, w, { dur: 160, lag: 40, tip: false }));
  const labioSup = [[406, 543], [438, 551], [468, 549], [486, 556], [504, 549], [534, 551], [566, 542]];
  const labioInf = [[406, 543], [440, 572], [486, 584], [532, 572], [566, 542]];
  const boca = [[416, 553], [450, 567], [486, 571], [522, 567], [556, 552]];
  // hoyuelos: la sonrisa sube en las comisuras
  const hoyuelos = [[[396, 532], [399, 542], [408, 549]], [[576, 531], [573, 541], [564, 548]]];
  const nudo = [507, 643, 38];
  const solapaI = [[472, 656], [400, 668], [338, 690], [342, 740], [355, 782], [410, 735]];
  const solapaD = [[542, 656], [612, 668], [676, 690], [674, 740], [664, 786], [606, 735]];
  const mangaI = [[255, 700], [232, 860], [186, 1040]], mangaD = [[745, 700], [770, 860], [814, 1040]];
  const punoI = [[186, 1040], [120, 1062], [56, 1088]], punoD = [[814, 1040], [880, 1062], [944, 1088]];
  const delantal = [[56, 1112], [112, 1238], [262, 1348], [500, 1402], [738, 1350], [888, 1240], [944, 1112]];
  // silueta completa (cuerpo + base): recorta los colores para que no se salgan
  const todoD = sD(silueta, false) + segs(tp(base.slice().reverse()), false) + ' Z';
  // región roja: del delantal hacia abajo
  const rojo = delantal.concat([[918, 1225], [870, 1335], [795, 1428], [830, 1460], [834, 1505], [812, 1548], [660, 1566], [500, 1572],
    [340, 1566], [205, 1548], [186, 1505], [190, 1460], [205, 1428], [130, 1335], [82, 1225]]);

  // mano: dedos hacia abajo, de x0 a x1, desde la altura y0
  // mano: cuatro dedos hacia abajo, de x0 a x1; el borde de arriba sigue el puño (pendiente k)
  function mano(x0, x1, y0, k, dir) {
    const n = 4, w = (x1 - x0) / n, p = [[x0, y0]];
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w, L = 128 - Math.abs(i - 1.5) * 12 + (dir > 0 ? i : n - 1 - i) * 6;
      p.push([a + 3, y0 + L * .6], [a + w * .3, y0 + L - 3], [a + w * .65, y0 + L - 2], [a + w - 3, y0 + L * .6]);
      if (i < n - 1) p.push([a + w, y0 + L * .35]);
    }
    p.push([x1, y0]);
    return p.map(([x, y]) => [x, y + (x - x0) * k]);
  }
  const manoI = mano(62, 192, 1086, -.33, 1), manoD = mano(808, 938, 1040, .36, -1);
  const manoCerr = m => { const a = m[0], b = m[m.length - 1]; return m.concat([[b[0], b[1] - 8], [a[0], a[1] - 8]]); };

  // espiral (rizos del pañuelo y de las mangas)
  function espiral(cx, cy, r, vueltas = 1.8, giro = 0) {
    const p = [], n = 28;
    for (let i = 0; i <= n; i++) {
      const t = i / n, a = giro + t * vueltas * Math.PI * 2, rr = r * (.15 + .85 * t);
      p.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
    }
    return p;
  }
  const rizos = [[432, 92, 24], [497, 78, 26], [562, 92, 24], [230, 268, 26], [738, 248, 26],
    [95, 850, 24], [92, 940, 24], [895, 850, 24], [905, 940, 24]];

  // rosa: espiral central y anillos de pétalos en forma de C
  function rosa(cx, cy, R, giro) {
    const out = [espiral(cx, cy, R * .22, 1.5, giro)];
    [[.45, 3, .3], [.7, 4, .9], [.95, 5, 1.7]].forEach(([k, n, off]) => {
      for (let j = 0; j < n; j++) {
        const a0 = giro + off + j * Math.PI * 2 / n, span = Math.PI * 2 / n * 1.08, q = [];
        for (let i = 0; i <= 10; i++) {
          const t = i / 10, a = a0 + span * t, rr = R * k * (1 + .16 * Math.sin(Math.PI * t));
          q.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
        }
        out.push(q);
      }
    });
    return out;
  }
  function borde(cx, cy, R, giro) {
    const q = [];
    for (let i = 0; i < 40; i++) { const a = giro + i / 40 * Math.PI * 2; q.push([cx + Math.cos(a) * R * (1 + .06 * Math.sin(5 * a)), cy + Math.sin(a) * R * (1 + .06 * Math.sin(5 * a))]); }
    return q;
  }
  const rosaA = [420, 1065, 175, .4], rosaB = [680, 1015, 150, 1.2];

  // hoja: de la base a la punta, con su nervio
  function hoja(bx, by, tx, ty, w) {
    const dx = tx - bx, dy = ty - by, L = Math.hypot(dx, dy), nx = -dy / L * w, ny = dx / L * w;
    const m = t => [bx + dx * t, by + dy * t];
    const [ax, ay] = m(.45), [cx2, cy2] = m(.75);
    return { forma: [[bx, by], [ax + nx, ay + ny], [cx2 + nx * .6, cy2 + ny * .6], [tx, ty], [cx2 - nx * .6, cy2 - ny * .6], [ax - nx, ay - ny]],
      nervio: [[bx, by], m(.5), m(.85)] };
  }
  const hojas = [[300, 905, 250, 820, 32], [505, 885, 485, 800, 30], [530, 880, 560, 805, 26], [745, 880, 748, 795, 30],
    [240, 1080, 170, 980, 38], [235, 1320, 185, 1170, 50], [420, 1300, 385, 1365, 30], [475, 1300, 535, 1350, 32],
    [600, 1255, 645, 1355, 40], [815, 1115, 820, 1050, 22], [395, 668, 370, 720, 20], [420, 668, 455, 705, 16],
    [600, 668, 625, 715, 20], [580, 668, 545, 705, 16]].map(h => hoja(...h));
  const gotas = [[262, 800, 13], [258, 855, 10], [395, 885, 24], [447, 885, 9], [622, 848, 22], [672, 852, 15],
    [540, 1275, 18], [312, 1300, 22], [722, 1255, 18]];
  const florSolapa = [[[340, 735], [372, 712], [395, 735], [372, 760]], [[668, 735], [636, 712], [613, 735], [636, 760]]];

  // ---- trazos ----
  const ln = (a, w, o) => sm(a, false, w, o);
  const cl = (a, w, o) => sm(a, true, w, o);
  const color = (d, c, o) => fill(d, Object.assign({ color: c, fo: .85, clip: todoD }, o || {}));
  const many = (arr, w, o) => arr.map(a => ln(a, w, Object.assign({ dur: 220, lag: 40, tip: false }, o || {})));

  window.LESSONS.push({
    id: 'matrioshka', module: 'color',
    title: { es: 'La matrioshka', ru: 'Матрёшка' },
    intro: {
      es: 'Una matrioshka, la muñeca rusa de madera, con pañuelo amarillo y rosas en el delantal. Primero la dibujaremos solo con líneas: formas simples, contorno y detalles. Después la pintaremos. Necesitas un lápiz HB, una goma, un rotulador fino negro y lápices de colores o acuarela: amarillo, ocre, rosa, rojo, naranja, verde, azul y negro.',
      ru: 'Матрёшка — русская деревянная кукла — в жёлтом платке и с розами на фартуке. Сначала нарисуем её только линиями: простые фигуры, контур и детали. Затем раскрасим. Понадобятся карандаш HB, ластик, тонкий чёрный маркер и цветные карандаши или акварель: жёлтый, охра, розовый, красный, оранжевый, зелёный, синий и чёрный.'
    },
    reference: 'img/matrioshka.webp',
    steps: [
      // ---------- 1. Dibujo lineal ----------
      { t: { es: 'Dibujo lineal. Traza un eje vertical en el centro de la hoja. La matrioshka es simétrica: todo lo que dibujes a un lado se repite al otro.',
             ru: 'Линейный рисунок. Проведите вертикальную ось посередине листа. Матрёшка симметрична: всё, что вы рисуете с одной стороны, повторяется с другой.' },
        draw: [line(...T(497, 30), ...T(497, 1590), g())] },
      { t: { es: 'La cabeza es un círculo grande arriba. El cuerpo, un óvalo todavía más grande, ancho y redondo como un huevo, que empieza debajo de la cabeza.',
             ru: 'Голова — большой круг вверху. Туловище — ещё больший овал, широкий и круглый, как яйцо, который начинается под головой.' },
        draw: [ring(495, 345, 300, g()), path(sD(borde(500, 1015, 450, 0).map(([x, y]) => [x, 1015 + (y - 1015) * .93]), true), g())] },
      { t: { es: 'Abajo, la base: un rectángulo bajo con las esquinas redondeadas. Es más estrecho que el cuerpo.',
             ru: 'Внизу — подставка: низкий прямоугольник со скруглёнными углами. Он уже, чем туловище.' },
        draw: [path(polyD(tp([[190, 1430], [810, 1430], [810, 1570], [190, 1570]])), g())] },
      { t: { es: 'Ahora el contorno: una sola línea suave que baja por la cabeza, se estrecha un poco en el cuello y se abre en el cuerpo redondo.',
             ru: 'Теперь контур: одна плавная линия по голове, немного сужающаяся у шеи и расширяющаяся в круглое туловище.' },
        draw: [ln(silueta, 2.4, { dur: 2600 })] },
      { t: { es: 'Redondea la base y marca con una curva suave dónde empieza.',
             ru: 'Скруглите подставку и плавной дугой отметьте, где она начинается.' },
        draw: [ln(base, 2.4, { dur: 1400 }), ln(baseTop, 1.4)] },
      { t: { es: 'La cara es un círculo dentro de la cabeza. Todo lo que la rodea es el pañuelo.',
             ru: 'Лицо — круг внутри головы. Всё, что вокруг него, — платок.' },
        draw: [ring(...cara, { width: 2 })] },
      { t: { es: 'El pelo negro: un casquete sobre la frente, con un rizo grande a la izquierda y mechones que bajan junto a las mejillas.',
             ru: 'Чёрные волосы: «шапочка» надо лбом, большой завиток слева и пряди, спускающиеся к щекам.' },
        draw: [cl(pelo, 2, { dur: 1800 }), ln(espiral(332, 262, 42, 1.6, 2.6), 1.6)] },
      { t: { es: 'Los ojos de muñeca son grandes y redondeados, a la altura de la mitad de la cara. Remarca el párpado de arriba con una línea más gruesa que termina en una colita hacia afuera.',
             ru: 'Кукольные глаза большие и округлые, на середине лица. Верхнее веко обведите линией потолще, с маленьким хвостиком наружу.' },
        draw: ojoTrazos(1.8) },
      { t: { es: 'El iris es un círculo grande que toca el párpado de arriba. Pinta la pupila negra y deja dos brillos blancos: uno grande arriba y uno pequeño abajo. Así la mirada cobra vida.',
             ru: 'Радужка — большой круг, касающийся верхнего века. Закрасьте чёрный зрачок и оставьте два белых блика: большой сверху и маленький снизу. Так взгляд оживает.' },
        draw: [...irisTrazos(), ...brillos()] },
      { t: { es: 'Las pestañas: cuatro arriba, rizadas hacia afuera, más largas en el rabillo del ojo; dos cortitas abajo. Encima, unas cejas finas y altas, en arco.',
             ru: 'Ресницы: четыре сверху, загнутые наружу, длиннее у внешнего уголка, и две коротенькие снизу. Над глазами — тонкие высокие брови дугой.' },
        draw: [...pestanas(1.4), ln(cejaI, 1.5), ln(cejaD, 1.5)] },
      { t: { es: 'La nariz son solo dos puntitos. La boca, pequeña y sonriente: las comisuras suben y terminan en dos hoyuelos. Marca dos círculos para las mejillas.',
             ru: 'Нос — всего две точки. Ротик маленький и улыбающийся: уголки поднимаются и заканчиваются ямочками. Наметьте два круга для щёк.' },
        draw: [dot(...T(466, 508), { r: 2.4 }), dot(...T(497, 510), { r: 2.4 }), ln(labioSup, 1.7), ln(labioInf, 1.7), ln(boca, 1.3), ...hoyuelos.map(h => ln(h, 1.3, { tip: false })),
               ring(350, 510, 45, g()), ring(618, 505, 45, g())] },
      { t: { es: 'Bajo la barbilla, el nudo del pañuelo: un círculo pequeño con dos solapas en punta a los lados. Desde el nudo, el borde del pañuelo baja hacia los lados y cubre los hombros, como una capa, hasta las mangas.',
             ru: 'Под подбородком — узел платка: маленький круг и два острых уголка по сторонам. От узла край платка спускается в стороны и, как накидка, укрывает плечи до самых рукавов.' },
        draw: [ring(...nudo, { width: 1.8 }), cl(solapaI, 1.7), cl(solapaD, 1.7), ln(capaIzq, 1.8, { dur: 1100 }), ln(capaDer, 1.8, { dur: 1100 })] },
      { t: { es: 'Las mangas bajan por los lados del cuerpo y terminan en un puño. Debajo asoman las manos: cuatro dedos que apoyan sobre la barriga.',
             ru: 'Рукава спускаются по бокам туловища и заканчиваются манжетой. Под ними — кисти рук: четыре пальца лежат на животике.' },
        draw: [ln(mangaI, 1.8), ln(mangaD, 1.8), ln(punoI, 1.6), ln(punoD, 1.6), ln(manoI, 1.6, { dur: 1200 }), ln(manoD, 1.6, { dur: 1200 })] },
      { t: { es: 'El delantal: una curva grande que cruza el cuerpo de un lado a otro, por debajo de las manos. Lo de abajo será la falda roja.',
             ru: 'Фартук: большая дуга поперёк туловища, под руками. Всё, что ниже, станет красной юбкой.' },
        draw: [ln(delantal, 2, { dur: 1800 })] },
      { t: { es: 'Dos rosas en el delantal. Empieza cada una con un círculo; después dibuja una espiral en el centro y pétalos en forma de C alrededor.',
             ru: 'Две розы на фартуке. Начните каждую с круга, затем нарисуйте спираль в центре и лепестки в форме буквы С вокруг.' },
        draw: [ring(rosaA[0], rosaA[1], rosaA[2], g()), ring(rosaB[0], rosaB[1], rosaB[2], g()),
               ...many(rosa(...rosaA), 1.5, { dur: 260, lag: 70 }), ...many(rosa(...rosaB), 1.5, { dur: 260, lag: 70 })] },
      { t: { es: 'Hojas alrededor de las rosas y en las solapas, con su nervio central. Añade unas gotas redondas aquí y allá.',
             ru: 'Листья вокруг роз и на уголках платка, с центральной жилкой. Добавьте тут и там круглые капельки.' },
        draw: [...hojas.flatMap(h => [cl(h.forma, 1.5, { dur: 380, lag: 60 }), ln(h.nervio, 1, { dur: 200, lag: 20, tip: false })]),
               ...gotas.map(([x, y, r]) => ring(x, y, r, { width: 1.3, dur: 220, lag: 30 })),
               ...florSolapa.map(f => cl(f, 1.4))] },
      { t: { es: 'Borra las formas de ayuda. Termina con rizos en espiral en el pañuelo y en las mangas. ¡El dibujo lineal está listo!',
             ru: 'Сотрите вспомогательные линии. В конце нарисуйте завитки-спирали на платке и рукавах. Линейный рисунок готов!' },
        erase: ['guide'],
        draw: rizos.map(([x, y, r], i) => ln(espiral(x, y, r, 1.7, i), 1.1, { dur: 300, lag: 70, tip: false })) },

      // ---------- 2. Color ----------
      { t: { es: 'Ahora el color. Empieza por la piel: un rosa muy claro en la cara y las manos. Deja blancos los ojos.',
             ru: 'Теперь цвет. Начните с кожи: очень светлый розовый на лице и руках. Белки глаз оставьте белыми.' },
        draw: [color(caraD, C.piel, { minus: [sD(ojoI, true), sD(ojoD, true), cD(...nudo)] }), color(sD(manoCerr(manoI), true), C.piel), color(sD(manoCerr(manoD), true), C.piel)] },
      { t: { es: 'Mejillas rosadas y bien redondas, labios rojos e iris verdes. Respeta los brillos blancos de los ojos.',
             ru: 'Щёки — розовые и круглые, губы — красные, радужки — зелёные. Блики в глазах оставьте белыми.' },
        draw: [color(cD(350, 510, 45), C.mejilla, { fo: .75 }), color(cD(618, 505, 45), C.mejilla, { fo: .75 }),
               color(sD(labioSup.concat(labioInf.slice(1, -1).reverse()), true), C.labio),
               ...iris.map(([x, y, r], i) => color(cD(x, y, r), C.ojo, { clip: ojoDs[i] })), ...brillos()] },
      { t: { es: 'El pelo, negro. Deja un brillo claro sobre el rizo: con un lápiz blanco o sin pintar esa línea.',
             ru: 'Волосы — чёрные. На завитке оставьте светлый блик: белым карандашом или не закрашивая эту линию.' },
        draw: [color(sD(pelo, true), C.pelo, { fo: .92 }), ln(espiral(332, 262, 42, 1.6, 2.6), 5, { color: '#f3ede2', tip: false })] },
      { t: { es: 'El pañuelo, amarillo intenso: en la cabeza y en la capa que cubre los hombros, hasta el borde. El resto del cuerpo, amarillo pálido, casi crema.',
             ru: 'Платок — насыщенно-жёлтый: на голове и на накидке, которая укрывает плечи, до самого края. Остальное туловище — бледно-жёлтое, почти кремовое.' },
        draw: [color(panuelo2, C.panuelo, { minus: [caraD, cD(...nudo), sD(solapaI, true), sD(solapaD, true)] }),
               color(sD(silueta.slice(0, 9).concat([[358, 590], [622, 590]], silueta.slice(22)), true), C.cuerpo, { fo: .6, minus: [caraD, panuelo2, cD(...nudo), sD(manoCerr(manoI), true), sD(manoCerr(manoD), true)] })] },
      { t: { es: 'La falda, roja, desde el delantal hasta abajo. La base, de un rojo más oscuro, casi granate.',
             ru: 'Юбка — красная, от фартука до низа. Подставка — более тёмного красного, почти бордового цвета.' },
        draw: [color(sD(rojo, true), C.rojo, { minus: [sD(manoCerr(manoI), true), sD(manoCerr(manoD), true)] }),
               color(sD(base, true), C.base, { fo: .7 })] },
      { t: { es: 'Las rosas: una rosa y otra naranja. Deja finas líneas claras entre los pétalos para que se vea su forma.',
             ru: 'Розы: одна розовая, другая оранжевая. Между лепестками оставьте тонкие светлые линии, чтобы была видна их форма.' },
        draw: [color(sD(borde(rosaA[0], rosaA[1], rosaA[2], rosaA[3]), true), C.rosa),
               color(sD(borde(rosaB[0], rosaB[1], rosaB[2], rosaB[3]), true), C.naranja),
               ...rosa(...rosaA).concat(rosa(...rosaB)).map(a => ln(a, 2.2, { color: '#f6c9a8', dur: 200, lag: 30, tip: false }))] },
      { t: { es: 'Hojas verdes, gotas azules, el nudo del mismo amarillo intenso que el pañuelo y unas flores naranjas en las solapas.',
             ru: 'Листья — зелёные, капельки — синие, узел — такого же насыщенно-жёлтого цвета, как платок, а на уголках платка — оранжевые цветочки.' },
        draw: [...hojas.map(h => color(sD(h.forma, true), C.hoja, { dur: 300 })),
               ...gotas.map(([x, y, r]) => color(cD(x, y, r), C.azul, { dur: 300 })),
               color(cD(...nudo), C.panuelo), ...florSolapa.map(f => color(sD(f, true), C.naranja))] },
      { t: { es: 'Para terminar, repasa con el rotulador negro los ojos, las pestañas y el pelo. ¡Firma tu matrioshka!',
             ru: 'В завершение обведите чёрным маркером глаза, ресницы и волосы. Подпишите свою матрёшку!' },
        draw: [...ojoTrazos(2.2), ...irisTrazos(), ...brillos(), ...pestanas(1.7), ln(cejaI, 1.6), ln(cejaD, 1.6),
               ln([[700, 1530], [730, 1500], [750, 1528], [775, 1498], [800, 1520]], 1.4, { dur: 400 })] }
    ]
  });
})();
