/* Luis Fader Arte — módulo 05: Paisaje */
(function () {
  const {
    line, poly, polyD, rect, rectD, ellipse, ellipseD, circle, circleD, hatch, dot, label, fill, paper, path
  } = window.G;

  // ---- ayudantes de paisaje ---------------------------------------------
  const r1 = n => Math.round(n * 10) / 10;
  function rng(seed) { let s = seed; return () => (s = (s * 9301 + 49297) % 233280) / 233280; }
  const FRAME = rectD(40, 40, 720, 520);
  const frame = () => rect(40, 40, 720, 520);

  // Silueta de bosque: zigzag de copas sobre una base
  function forestPts(x0, x1, base, hMin, hMax, n, seed) {
    const R = rng(seed), step = (x1 - x0) / n, pts = [[x0, base - hMin * 0.4]];
    for (let k = 0; k < n; k++) {
      const h = hMin + (hMax - hMin) * R();
      pts.push([x0 + (k + 0.5) * step, base - h]);
      pts.push([x0 + (k + 1) * step, base - h * (0.3 + 0.15 * R())]);
    }
    return pts;
  }
  const closeDown = (pts, base) => polyD(pts.concat([[pts[pts.length - 1][0], base], [pts[0][0], base]]));

  // Abeto / pino: tres pisos de ramas
  function pinePts(x, b, h) {
    return [[x - .35 * h, b], [x - .12 * h, b - .35 * h], [x - .25 * h, b - .35 * h], [x - .06 * h, b - .65 * h],
      [x - .16 * h, b - .65 * h], [x, b - h], [x + .16 * h, b - .65 * h], [x + .06 * h, b - .65 * h],
      [x + .25 * h, b - .35 * h], [x + .12 * h, b - .35 * h], [x + .35 * h, b]];
  }
  const pineD = (x, b, h) => polyD(pinePts(x, b, h));
  function pine(x, b, h, o) {
    return [paper(pineD(x, b, h)), path(pineD(x, b, h), o),
      line(x - 5, b, x - 5, b + h * .06, o), line(x + 5, b, x + 5, b + h * .06, o)];
  }
  // Nieve sobre las ramas: gorros ondulados
  function scallop(a, b, d, n) {
    let s = '';
    for (let j = 1; j <= n; j++) {
      const p = [a[0] + (b[0] - a[0]) * j / n, a[1] + (b[1] - a[1]) * j / n];
      const q = [a[0] + (b[0] - a[0]) * (j - .5) / n, a[1] + (b[1] - a[1]) * (j - .5) / n + d];
      s += ` Q${r1(q[0])} ${r1(q[1])} ${r1(p[0])} ${r1(p[1])}`;
    }
    return s;
  }
  function snowCaps(x, b, h) {
    const d = h * .06, P = pinePts(x, b, h), out = [];
    const cap = (S, E) => {
      const E2 = [E[0], E[1] + d], S2 = [S[0] + (E[0] - S[0]) * .12, S[1] + (E[1] - S[1]) * .12 + d * .2];
      return `M${r1(S[0])} ${r1(S[1])} L${r1(E[0])} ${r1(E[1])} L${r1(E2[0])} ${r1(E2[1])}` + scallop(E2, S2, d * .7, 3) + ' Z';
    };
    [[0, 1], [2, 3], [10, 9], [8, 7]].forEach(([s, e]) => {
      const d1 = cap(P[s], P[e]); out.push(paper(d1), path(d1, { width: 1.6 }));
    });
    const L = P[4], A = P[5], Rr = P[6];
    const top = `M${r1(L[0])} ${r1(L[1])} L${r1(A[0])} ${r1(A[1])} L${r1(Rr[0])} ${r1(Rr[1])}` +
      scallop(Rr, L, d * .9, 4) + ' Z';
    out.push(paper(top), path(top, { width: 1.6 }));
    return out;
  }
  // Ondas de agua: rayitas horizontales, más juntas cerca del horizonte
  function ripples(x0, x1, y0, y1, rows, seed, o) {
    const R = rng(seed), out = [];
    for (let r = 0; r < rows; r++) {
      const t = r / (rows - 1), y = y0 + (y1 - y0) * Math.pow(t, 1.5), len = 12 + 46 * t;
      const count = 4 + Math.floor(R() * 3);
      for (let c = 0; c < count; c++) {
        const x = x0 + R() * (x1 - x0 - len);
        out.push(line(x, y, x + len, y + (R() - .5) * 2, Object.assign({ kind: 'hatch' }, o || {})));
      }
    }
    return out;
  }
  function cloudD(x, y, w) {
    const f = n => r1(n);
    return `M${f(x)} ${f(y)} A${f(w * .16)} ${f(w * .16)} 0 0 1 ${f(x + w * .26)} ${f(y - w * .14)}` +
      ` A${f(w * .22)} ${f(w * .22)} 0 0 1 ${f(x + w * .66)} ${f(y - w * .16)}` +
      ` A${f(w * .19)} ${f(w * .19)} 0 0 1 ${f(x + w)} ${f(y)} Z`;
  }
  const bird = (x, y, s = 1) => path(`M${x} ${y} Q${x + 8 * s} ${y - 8 * s} ${x + 16 * s} ${y} Q${x + 24 * s} ${y - 8 * s} ${x + 32 * s} ${y}`, { width: 1.8, dur: 400 });
  function rays(cx, cy, r0, r1_, n, o) {
    return Array.from({ length: n }, (_, i) => {
      const a = i * 2 * Math.PI / n;
      return line(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0, cx + Math.cos(a) * r1_, cy + Math.sin(a) * r1_, Object.assign({ tip: false, dur: 220 }, o || {}));
    });
  }
  function flake(x, y, s = 7) {
    let d = '';
    for (let i = 0; i < 3; i++) {
      const a = i * Math.PI / 3, dx = Math.cos(a) * s, dy = Math.sin(a) * s;
      d += `M${r1(x - dx)} ${r1(y - dy)} L${r1(x + dx)} ${r1(y + dy)} `;
    }
    return path(d.trim(), { width: 1.4, dur: 260, tip: false });
  }

  // ---------------------------------------------------------------------
  // 1 · El mar y la isla
  // ---------------------------------------------------------------------
  const islandD = 'M250 330 C280 290, 330 268, 380 274 C425 280, 455 302, 485 330';
  const hull = [[490, 400], [640, 400], [615, 425], [515, 425]];
  const sail1 = [[568, 320], [568, 395], [625, 395]];
  const sail2 = [[561, 332], [561, 395], [515, 395]];
  const palmLeaves = ['M375 180 C350 165, 325 170, 305 192', 'M375 180 C360 158, 340 150, 320 153',
    'M375 180 C395 160, 420 158, 442 170', 'M375 180 C400 172, 425 182, 440 204', 'M375 180 C378 160, 386 148, 400 140'];

  const mar = {
    id: 'mar-isla', module: 'paisaje',
    title: { es: 'El mar y la isla', ru: 'Море и остров' },
    intro: { es: 'Un paisaje sencillo: el mar, una isla con una palmera, un barquito de vela, el sol y las nubes.',
             ru: 'Простой пейзаж: море, остров с пальмой, парусная лодочка, солнце и облака.' },
    steps: [
      { t: { es: 'Dibuja el marco y la línea del horizonte, donde el mar se junta con el cielo. Debe quedar bien recta: el mar siempre es horizontal.',
             ru: 'Нарисуй рамку и линию горизонта, где море встречается с небом. Она должна быть ровной: море всегда горизонтально.' },
        draw: [frame(), line(40, 330, 760, 330)] },
      { t: { es: 'Sobre el horizonte, la isla: una colina suave, más alta en el centro.',
             ru: 'На горизонте — остров: плавный холм, выше в середине.' },
        draw: [path(islandD)] },
      { t: { es: 'La palmera: un tronco curvo con dos líneas y, arriba, las hojas como arcos que caen.',
             ru: 'Пальма: изогнутый ствол из двух линий, а наверху листья — как падающие дуги.' },
        draw: [path('M360 277 C365 240, 362 210, 372 180'), path('M368 277 C373 240, 370 210, 378 181'),
               ...palmLeaves.map(d => path(d, { width: 2.2 }))] },
      { t: { es: 'El barquito está más cerca, por eso es más grande y está más abajo que el horizonte. Primero el casco, después el mástil y las velas.',
             ru: 'Лодочка ближе к нам, поэтому она крупнее и стоит ниже горизонта. Сначала корпус, потом мачта и паруса.' },
        draw: [paper(polyD(hull) + ' ' + polyD(sail1) + ' ' + polyD(sail2)), poly(hull, true),
               line(565, 400, 565, 312), poly(sail1, true), poly(sail2, true)] },
      { t: { es: 'El sol: un círculo y rayos cortos, todos dirigidos hacia el centro.',
             ru: 'Солнце: круг и короткие лучи, все направлены к центру.' },
        draw: [circle(620, 140, 38), rays(620, 140, 50, 70, 12)] },
      { t: { es: 'Las nubes tienen la base casi plana y la parte de arriba redondeada, como algodón. Las gaviotas son dos arcos.',
             ru: 'У облаков почти плоское дно и круглая верхушка, как вата. Чайки — это две дуги.' },
        draw: [path(cloudD(110, 160, 180)), path(cloudD(330, 115, 120)), bird(250, 220), bird(300, 245, .8), bird(470, 200, .7)] },
      { t: { es: 'El agua: rayitas horizontales, pequeñas y juntas cerca del horizonte, más largas cerca de nosotros. Añade el reflejo del sol y la sombra de la isla y del barco.',
             ru: 'Вода: горизонтальные штрихи — маленькие и частые у горизонта, длиннее ближе к нам. Добавь отражение солнца и тень на острове и лодке.' },
        draw: [ripples(50, 750, 342, 548, 13, 7, { minus: [polyD(hull), rectD(480, 395, 170, 45)] }),
               ...[350, 362, 376, 392].map((y, i) => line(605 - i * 4, y, 635 + i * 4, y, { kind: 'hatch' })),
               path('M505 434 Q520 430 535 434 Q550 438 565 434 Q580 430 595 434 Q610 438 622 434', { kind: 'hatch' }),
               hatch([250, 265, 480, 332], 5, 60, { clip: islandD + ' Z', minus: [rectD(372, 0, 400, 600)] }),
               hatch([490, 400, 640, 425], 4, 80, { clip: polyD(hull) })] }
    ]
  };

  // ---------------------------------------------------------------------
  // 2 · Lago, bosque y montañas
  // ---------------------------------------------------------------------
  const MT = [[40, 300], [150, 190], [220, 240], [330, 120], [430, 230], [500, 170], [600, 260], [680, 200], [760, 280]];
  const SNOW1 = [[300, 152], [330, 120], [362, 155], [345, 168], [330, 150], [315, 165]];
  const SNOW2 = [[477, 190], [500, 170], [524, 192], [512, 200], [500, 188], [488, 198]];
  const faces = [[1, 2], [3, 4], [5, 6], [7, 8]].map(([p, v]) => {
    const P = MT[p], V = MT[v];
    return polyD([P, V, [V[0], 330], [P[0] + (V[0] - P[0]) * .3, 330]]);
  }).join(' ');
  const FOREST = forestPts(40, 760, 330, 35, 80, 28, 11);
  const forestD = closeDown(FOREST, 330);
  const REFL = FOREST.map(([x, y]) => [x, 660 - y]);
  const reflD = closeDown(REFL, 330);
  const shoreD = 'M40 470 C200 450, 300 490, 450 470 C580 455, 680 480, 760 465';
  const pine1 = [118, 538, 215], pine2 = [205, 542, 155];

  const lago = {
    id: 'lago-montanas', module: 'paisaje',
    title: { es: 'Lago, bosque y montañas', ru: 'Озеро, лес и горы' },
    intro: { es: 'Tres planos: las montañas al fondo, el bosque en el medio y el lago delante. Aprenderemos que lo lejano se dibuja más claro.',
             ru: 'Три плана: горы вдали, лес посередине и озеро впереди. Узнаем, почему далёкое рисуют светлее.' },
    steps: [
      { t: { es: 'Marco y orilla lejana del lago: una línea horizontal un poco por debajo del centro.',
             ru: 'Рамка и дальний берег озера — горизонтальная линия чуть ниже середины.' },
        draw: [frame(), line(40, 330, 760, 330)] },
      { t: { es: 'Las montañas: una línea quebrada con picos de distintas alturas. Evita que todos los picos sean iguales.',
             ru: 'Горы — ломаная линия с вершинами разной высоты. Не делай все вершины одинаковыми.' },
        draw: [poly(MT, false)] },
      { t: { es: 'Marca la nieve en los picos más altos con una línea en zigzag. Sombrea suave el lado derecho: las montañas lejanas son claras y con poco contraste.',
             ru: 'Отметь снег на самых высоких вершинах зигзагом. Слегка заштрихуй правые склоны: далёкие горы светлые и мало контрастные.' },
        draw: [path('M300 152 L315 165 L330 150 L345 168 L362 155', { width: 1.8 }),
               path('M477 190 L488 198 L500 188 L512 200 L524 192', { width: 1.8 }),
               hatch([140, 110, 760, 335], 7, 65, { clip: faces, minus: [polyD(SNOW1), polyD(SNOW2)], light: true })] },
      { t: { es: 'El bosque se dibuja como una masa: una línea en zigzag de copas de árboles a lo largo de la orilla. No dibujes cada árbol.',
             ru: 'Лес рисуем массой: зигзаг из верхушек деревьев вдоль берега. Не нужно рисовать каждое дерево.' },
        draw: [paper(forestD), poly(FOREST, false, { width: 2 })] },
      { t: { es: 'El bosque está más cerca que las montañas, así que lo sombreamos más oscuro.',
             ru: 'Лес ближе, чем горы, поэтому штрихуем его темнее.' },
        draw: [hatch([40, 240, 760, 332], 5, 75, { clip: forestD }), hatch([40, 240, 760, 332], 7, -20, { clip: forestD })] },
      { t: { es: 'La orilla cercana es una curva suave. En el agua, rayitas horizontales.',
             ru: 'Ближний берег — плавная кривая. На воде — горизонтальные штрихи.' },
        draw: [path(shoreD), ripples(60, 740, 340, 455, 9, 3)] },
      { t: { es: 'El reflejo: el bosque se repite al revés debajo de la orilla, como en un espejo. Usa trazos verticales.',
             ru: 'Отражение: лес повторяется вверх ногами под берегом, как в зеркале. Используй вертикальные штрихи.' },
        draw: [hatch([40, 330, 760, 420], 4.5, 90, { clip: reflD })] },
      { t: { es: 'Delante, dos pinos grandes y hierba. Lo que está más cerca es más grande, más oscuro y con más detalle.',
             ru: 'Впереди — две большие сосны и трава. Чем ближе предмет, тем он крупнее, темнее и детальнее.' },
        draw: [pine(...pine2), pine(...pine1),
               hatch([140, 380, 270, 550], 5, 75, { clip: pineD(...pine2), minus: [pineD(...pine1)] }),
               hatch([35, 320, 200, 545], 5, 75, { clip: pineD(...pine1) }),
               ...Array.from({ length: 14 }, (_, i) => {
                 const x = 300 + i * 32, y = 540 + (i % 3) * 6;
                 return path(`M${x} ${y} q3 -14 8 -20 M${x + 6} ${y} q1 -10 -4 -16`, { width: 1.4, dur: 220, tip: false });
               })] }
    ]
  };

  // ---------------------------------------------------------------------
  // 3 · El desierto
  // ---------------------------------------------------------------------
  const nearDuneD = 'M40 480 C150 430, 230 405, 300 405 C380 405, 500 440, 560 460 C640 485, 700 470, 760 450';
  const duneShadowD = 'M40 480 C150 430, 230 405, 300 405 C320 440, 330 490, 315 560 L40 560 Z';
  const cactusD = 'M602 545 L602 470 L580 470 C568 470, 566 462, 566 452 L566 420 C566 404, 586 404, 586 420 L586 450 L602 450 ' +
    'L602 400 C602 378, 638 378, 638 400 L638 470 L656 470 L656 440 C656 424, 676 424, 676 440 L676 472 C676 484, 670 490, 660 490 L638 490 L638 545';
  const pyrA = [[150, 360], [235, 280], [320, 360]], pyrB = [[320, 360], [360, 322], [400, 360]];

  const desierto = {
    id: 'desierto', module: 'paisaje',
    title: { es: 'El desierto', ru: 'Пустыня' },
    intro: { es: 'Arena, dunas, pirámides a lo lejos, un cactus y un sol enorme. Aquí el cielo ocupa mucho espacio.',
             ru: 'Песок, дюны, пирамиды вдали, кактус и огромное солнце. Здесь небо занимает много места.' },
    steps: [
      { t: { es: 'Marco y horizonte, esta vez un poco más abajo: queremos un cielo grande y caluroso.',
             ru: 'Рамка и горизонт — на этот раз чуть ниже: нам нужно большое жаркое небо.' },
        draw: [frame(), line(40, 360, 760, 360)] },
      { t: { es: 'Pirámides a lo lejos: triángulos sobre el horizonte. La arista del medio separa la cara de luz de la cara de sombra.',
             ru: 'Пирамиды вдали — треугольники на горизонте. Ребро посередине разделяет освещённую и теневую грани.' },
        draw: [poly(pyrA, false), line(235, 280, 262, 360), poly(pyrB, false), line(360, 322, 372, 360)] },
      { t: { es: 'Las dunas son curvas largas y suaves. La duna cercana tiene una cresta: una línea afilada donde cambia la luz.',
             ru: 'Дюны — длинные плавные кривые. У ближней дюны есть гребень — острая линия, где меняется свет.' },
        draw: [path('M400 360 C440 336, 500 322, 560 330 C630 342, 690 336, 760 345'), path(nearDuneD),
               path('M300 405 C320 440, 330 490, 315 560')] },
      { t: { es: 'Un sol grande y bajo, a la derecha. Toda la luz viene de ahí.',
             ru: 'Большое низкое солнце справа. Весь свет идёт оттуда.' },
        draw: [circle(600, 190, 55), rays(600, 190, 68, 84, 16, { width: 1.6 })] },
      { t: { es: 'El cactus en primer plano: tronco redondeado y dos brazos que suben. Las líneas verticales le dan volumen.',
             ru: 'Кактус на переднем плане: округлый ствол и две поднятые вверх ветки. Вертикальные линии придают ему объём.' },
        draw: [paper(cactusD + ' Z'), path(cactusD), line(614, 392, 614, 545, { width: 1.2 }), line(626, 392, 626, 545, { width: 1.2 })] },
      { t: { es: 'Sombras: como el sol está a la derecha, los lados izquierdos quedan oscuros y las sombras caen hacia la izquierda.',
             ru: 'Тени: солнце справа, поэтому левые стороны тёмные, а тени падают влево.' },
        draw: [hatch([150, 280, 262, 360], 5, 70, { clip: polyD([pyrA[0], pyrA[1], [262, 360]]) }),
               hatch([320, 322, 372, 360], 4, 70, { clip: polyD([pyrB[0], pyrB[1], [372, 360]]) }),
               hatch([40, 400, 335, 560], 7, 70, { clip: duneShadowD, light: true }),
               hatch([560, 375, 680, 550], 4.5, 80, { clip: cactusD + ' Z', minus: [rectD(612, 0, 26, 600), rectD(656, 0, 6, 600)] }),
               hatch([460, 535, 610, 560], 4, 15, { clip: ellipseD(540, 548, 75, 9), minus: [cactusD + ' Z'] })] },
      { t: { es: 'Por último, el viento dibuja ondas en la arena: curvas pequeñas y paralelas.',
             ru: 'И наконец, ветер рисует на песке волны — маленькие параллельные кривые.' },
        draw: [80, 100, 120].map((x, i) => path(`M${x + 300} ${505 + i * 18} q30 -10 60 0 t60 0 t60 0`, { width: 1.3 }))
          .concat([path('M70 525 q25 -8 50 0 t50 0', { width: 1.3 }), path('M120 545 q25 -8 50 0 t50 0', { width: 1.3 })]) }
    ]
  };

  // ---------------------------------------------------------------------
  // 4 · Siberia en invierno
  // ---------------------------------------------------------------------
  const TAIGA = forestPts(40, 760, 300, 18, 46, 40, 5);
  const taigaD = closeDown(TAIGA, 300);
  const houseSil = polyD([[282, 352], [385, 258], [488, 352], [460, 352], [460, 450], [310, 450], [310, 352]]);
  const chimney = [[420, 278], [438, 278], [438, 316], [420, 300]];
  const sp1 = [140, 520, 230], sp2 = [640, 520, 210];
  const birchSil = polyD([[231, 480], [230, 182], [245, 182], [247, 480]]);
  const winD = rectD(354, 358, 62, 64);

  const siberia = {
    id: 'siberia', module: 'paisaje',
    title: { es: 'Siberia en invierno', ru: 'Сибирь зимой' },
    intro: { es: 'Un paisaje típico de Siberia: la taiga nevada, una isba de troncos con humo en la chimenea, abetos con nieve y un abedul.',
             ru: 'Типичный сибирский пейзаж: заснеженная тайга, бревенчатая изба с дымом из трубы, ели в снегу и берёза.' },
    steps: [
      { t: { es: 'Marco y, a lo lejos, la taiga: una franja de bosque en zigzag. En la nieve casi todo es blanco, así que dibuja poco.',
             ru: 'Рамка, а вдали — тайга: полоса леса зигзагом. В снегу почти всё белое, поэтому линий немного.' },
        draw: [frame(), paper(taigaD), poly(TAIGA, false, { width: 1.8 })] },
      { t: { es: 'La isba: un rectángulo para la casa y un triángulo para el techo.',
             ru: 'Изба: прямоугольник для сруба и треугольник для крыши.' },
        draw: [paper(houseSil), rect(310, 352, 150, 98), poly([[290, 352], [385, 270], [480, 352]], true)] },
      { t: { es: 'Sobre el techo, una capa gruesa de nieve. La casa está hecha de troncos: líneas horizontales y los extremos redondos en las esquinas. Añade la ventana con su marco tallado.',
             ru: 'На крыше — толстый слой снега. Изба сложена из брёвен: горизонтальные линии и круглые торцы на углах. Добавь окно с резным наличником.' },
        draw: [path('M282 352 C281 343, 287 338, 293 335 L385 259 L477 335 C483 338, 489 343, 488 352'),
               circle(385, 322, 10),
               ...[364, 378, 392, 406, 420, 434].map(y => line(310, y, 460, y, { width: 1.5, dur: 300, minus: [winD] })),
               ...[357, 371, 385, 399, 413, 427, 441].flatMap(y => [circle(304, y, 6, { width: 1.4, dur: 160, tip: false }), circle(466, y, 6, { width: 1.4, dur: 160, tip: false })]),
               rect(362, 375, 46, 40), line(385, 375, 385, 415), line(362, 392, 408, 392),
               poly([[354, 375], [385, 359], [416, 375]], false), line(354, 419, 416, 419)] },
      { t: { es: 'La chimenea, con un poco de nieve encima, y el humo que sube en espiral. ¡Adentro hace calor!',
             ru: 'Труба с шапкой снега и дым, который поднимается спиралью. Внутри тепло!' },
        draw: [paper(polyD(chimney)), poly(chimney, true), path('M416 279 Q429 270 442 279', { width: 2 }),
               path('M429 268 C408 245, 452 228, 426 204 C400 180, 444 160, 416 128 C400 110, 420 90, 410 70', { width: 1.6 })] },
      { t: { es: 'Los abetos: tres pisos de ramas que se ensanchan hacia abajo.',
             ru: 'Ели: три яруса веток, которые расширяются книзу.' },
        draw: [pine(...sp1), pine(...sp2)] },
      { t: { es: 'Los abetos son oscuros: sombréalos, un poco más del lado derecho, contrario al sol.',
             ru: 'Ели тёмные: заштрихуй их, чуть плотнее справа — с противоположной от солнца стороны.' },
        draw: [hatch([55, 285, 225, 525], 4.5, 75, { clip: pineD(...sp1) }),
               hatch([140, 285, 225, 525], 6, -20, { clip: pineD(...sp1), minus: [rectD(0, 0, 140, 600)] }),
               hatch([565, 305, 715, 525], 4.5, 75, { clip: pineD(...sp2) }),
               hatch([640, 305, 715, 525], 6, -20, { clip: pineD(...sp2), minus: [rectD(0, 0, 640, 600)] })] },
      { t: { es: 'Sobre cada rama hay nieve: dibuja su borde ondulado y deja ese espacio blanco. El blanco del papel es la nieve.',
             ru: 'На каждой ветке лежит снег: нарисуй его волнистый край и оставь это место белым. Белая бумага — это снег.' },
        draw: [snowCaps(...sp1), snowCaps(...sp2)] },
      { t: { es: 'El abedul, el árbol de Rusia: tronco blanco con manchas oscuras y ramas finas.',
             ru: 'Берёза — символ России: белый ствол с тёмными пятнами и тонкими ветками.' },
        draw: [paper(birchSil), path('M232 480 C230 400, 234 300, 231 182'), path('M246 480 C244 400, 248 300, 244 182'),
               ...['M238 300 C255 270, 270 255, 290 240', 'M238 250 C222 225, 210 215, 195 205', 'M239 210 C250 190, 262 180, 275 170',
                   'M262 262 L275 240', 'M218 220 L212 200'].map(d => path(d, { width: 1.4 })),
               ...[[232, 440, 10], [238, 405, 8], [231, 365, 12], [240, 330, 7], [232, 285, 10], [237, 240, 8], [232, 205, 6]]
                 .map(([x, y, w]) => fill(polyD([[x, y], [x + w, y - 2], [x + w - 2, y + 3], [x + 1, y + 4]])))] },
      { t: { es: 'La nieve del suelo: un camino hacia la casa, más ancho cerca de nosotros, montones suaves y sombras azuladas, muy claras, hacia la derecha.',
             ru: 'Снег на земле: тропинка к дому, шире ближе к нам, мягкие сугробы и очень светлые тени вправо.' },
        draw: [path('M370 452 C360 500, 330 540, 300 560'), path('M405 452 C410 500, 430 540, 460 560'),
               path('M40 540 C180 525, 300 548, 420 535 C540 522, 650 545, 760 532', { width: 1.6 }),
               path('M200 468 C260 455, 330 460, 400 456 C470 452, 540 462, 600 470', { width: 1.6, minus: [birchSil] }),
               hatch([460, 448, 560, 480], 5, 20, { clip: polyD([[460, 450], [545, 463], [535, 474], [460, 462]]), light: true }),
               hatch([220, 515, 360, 535], 5, 20, { clip: ellipseD(270, 525, 60, 7), light: true }),
               hatch([700, 515, 760, 535], 5, 20, { clip: ellipseD(735, 525, 40, 7), minus: [pineD(...sp2)], light: true }),
               hatch([40, 250, 760, 302], 5, 75, { clip: taigaD, minus: [houseSil, birchSil, pineD(...sp1), pineD(...sp2), polyD(chimney)] })] },
      { t: { es: 'Un sol de invierno, bajo y pálido, y copos de nieve que caen. ¡Listo, un paisaje siberiano!',
             ru: 'Низкое бледное зимнее солнце и падающие снежинки. Готово — сибирский пейзаж!' },
        draw: [circle(160, 135, 26, { width: 1.8 }),
               ...[[90, 90], [270, 95], [330, 70], [480, 110], [560, 80], [620, 150], [700, 100], [530, 210], [110, 230],
                   [720, 230], [480, 215], [300, 190], [600, 260], [90, 330]].map(([x, y]) => flake(x, y))] }
    ]
  };

  window.MODULES.push({
    id: 'paisaje', n: '05', title: { es: 'Paisaje', ru: 'Пейзаж' },
    desc: { es: 'Mar, montañas, desierto y la nieve de Siberia: paisajes sencillos paso a paso.',
            ru: 'Море, горы, пустыня и сибирский снег — простые пейзажи шаг за шагом.' }
  });
  window.LESSONS.push(mar, lago, desierto, siberia);
})();
