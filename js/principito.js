/* Luis Fader Arte — El Principito y la rosa (lección a color).
   Siluetas, colores y rayado tomados del dibujo de Luis Fader (img/principito.webp).
   Datos en principito-data.js. */
(function () {
  const { path, smoothD, line, circle, fill, polyD } = window.G;
  const D = window.PRINCIPITO;
  const pts = a => { const o = []; for (let i = 0; i < a.length; i += 2) o.push([a[i], a[i + 1]]); return o; };
  const T = (x, y) => [20 + x * 0.3666, 48 + y * 0.3666];
  const g = (o) => Object.assign({ kind: 'guide' }, o);
  const E = D.geo;
  const shape = (k, o) => path(polyD(pts(E[k])), g(o));
  const circ = k => circle(E[k][0], E[k][1], E[k][2], g());
  const rot = ([cx, cy, rx, ry, deg]) => { const a = deg * Math.PI / 180, q = [];
    for (let i = 0; i < 24; i++) { const t = i / 24 * Math.PI * 2, x = Math.cos(t) * rx, y = Math.sin(t) * ry; q.push([cx + x * Math.cos(a) - y * Math.sin(a), cy + x * Math.sin(a) + y * Math.cos(a)]); }
    return path(smoothD(q, true), g()); };
  const outline = (k, w = 2.2, o) => D[k].poly.map(p => path(smoothD(pts(p), true), Object.assign({ width: w, color: D[k].ink }, o)));
  const color = (k, fo = .85) => D[k].poly.map(p => fill(polyD(pts(p)), { color: D[k].fill, fo }));
  const hatch = (k, o) => D[k].hatch.map(h => path(h.length > 4 ? smoothD(pts(h)) : `M${h[0]} ${h[1]} L${h[2]} ${h[3]}`,
    Object.assign({ kind: 'hatch', width: 1, color: D[k].ink, dur: 180, lag: 14, tip: false }, o)));
  const scarfFold = () => path('M320 276 C347 267 372 253 396 255 Q410 256 418 265',
    { width: 1.3, color: D.bufanda.ink });

  window.MODULES.push({
    id: 'color', n: '07', title: { es: 'Color', ru: 'Цвет' },
    desc: { es: 'Practica la línea, el rayado y las aguadas con lápices de colores, rotuladores y acuarela.', ru: 'Освойте линию, штриховку и заливку с помощью цветных карандашей, фломастеров и акварели.' }
  });
  const sky = () => D.cielo.hatch.map(h => line(h[0], h[1], h[2], h[3], { kind: 'hatch', light: true, width: 1.1, color: D.cielo.ink, dur: 160, lag: 8, tip: false,
    minus: ['pelo', 'cara', 'oreja', 'bufanda', 'abrigo', 'zapatos', 'piernas', 'rosa', 'caliz', 'hojas'].flatMap(k => D[k].poly.map(p => polyD(pts(p)))) }));

  window.LESSONS.push({
    id: 'principito', module: 'color',
    title: { es: 'El Principito y la rosa', ru: 'Маленький принц и роза' },
    intro: {
      es: 'Un dibujo a color: el Principito, de espaldas, mira su rosa. Primero lo construiremos con formas geométricas simples (círculo, rectángulos y triángulos), después dibujaremos el contorno, el color de base y el rayado. Necesitas un lápiz y lápices de colores o rotuladores: naranja, amarillo, verde, rosa, rojo, granate y azul claro.',
      ru: 'Цветной рисунок: Маленький принц, сидя спиной к нам, смотрит на свою розу. Сначала построим его из простых геометрических фигур (круг, прямоугольники и треугольники), затем нарисуем контур, базовый цвет и штриховку. Понадобятся карандаш и цветные карандаши или фломастеры: оранжевый, жёлтый, зелёный, розовый, красный, бордовый и голубой.'
    },
    reference: 'img/principito.webp',
    steps: [
      { t: { es: 'El pequeño planeta: dos líneas suaves y curvas que se cruzan detrás del personaje. Es el suelo donde está sentado.',
             ru: 'Маленькая планета: две плавные изогнутые линии, которые сходятся за персонажем. Это земля, на которой он сидит.' },
        draw: D.suelo.hatch.map(h => path(smoothD(pts(h)), { width: 1.4, color: D.suelo.ink })) },
      { t: { es: 'La cabeza es un círculo. Colócalo arriba, un poco a la izquierda del centro de la hoja.',
             ru: 'Голова — это круг. Расположите его вверху, чуть левее центра листа.' },
        draw: [circ('cabeza')] },
      { t: { es: 'El eje del cuerpo: una línea inclinada que baja desde la cabeza hacia la derecha. El Principito está recostado, por eso no es vertical. Marca también la línea de los hombros.',
             ru: 'Ось тела: наклонная линия, идущая от головы вниз вправо. Маленький принц полулежит, поэтому она не вертикальная. Наметьте также линию плеч.' },
        draw: [shape('eje'), shape('cuello')] },
      { t: { es: 'El cuerpo es un rectángulo inclinado que sigue ese eje: desde los hombros hasta la cintura.',
             ru: 'Туловище — наклонный прямоугольник вдоль этой оси: от плеч до талии.' },
        draw: [shape('cuerpo')] },
      { t: { es: 'El brazo apoyado en el suelo es otro rectángulo, largo y estrecho, que baja desde el hombro izquierdo.',
             ru: 'Рука, опирающаяся о землю, — ещё один прямоугольник, длинный и узкий, спускающийся от левого плеча.' },
        draw: [shape('brazo')] },
      { t: { es: 'La mano es un pequeño triángulo al final del brazo, con la punta hacia la izquierda.',
             ru: 'Кисть — маленький треугольник на конце руки, остриём влево.' },
        draw: [shape('mano')] },
      { t: { es: 'Las piernas, acostadas en el suelo, son un rectángulo que sale de la cintura hacia la derecha.',
             ru: 'Ноги, лежащие на земле, — прямоугольник, идущий от талии вправо.' },
        draw: [shape('muslos')] },
      { t: { es: 'Las piernas levantadas forman un triángulo: la punta abajo en las rodillas y dos lados que suben hacia los pies.',
             ru: 'Поднятые ноги образуют треугольник: вершина внизу, у коленей, и две стороны, поднимающиеся к ступням.' },
        draw: [shape('piernas')] },
      { t: { es: 'Los piecitos son dos triángulos: el de atrás apunta a la derecha; el de delante, más grande, apunta hacia abajo.',
             ru: 'Ступни — два треугольника: задний смотрит вправо, передний, побольше, — вниз.' },
        draw: [shape('pie1'), shape('pie2')] },
      { t: { es: 'Marca una curva corta para la vuelta de la bufanda alrededor del cuello. Sus dos puntas forman triángulos largos y finos hacia la derecha.',
             ru: 'Короткой дугой наметьте виток шарфа вокруг шеи. Его два конца образуют длинные узкие треугольники справа.' },
        draw: [path('M312 275 Q376 241 412 256', g()), shape('buf1'), shape('buf2')] },
      { t: { es: 'La rosa: un círculo para la flor, una línea ondulada para el tallo y cuatro óvalos para las hojas.',
             ru: 'Роза: круг для цветка, волнистая линия для стебля и четыре овала для листьев.' },
        draw: [circ('rosa'), path(smoothD(pts(E.tallo)), g()), ...E.hojas.map(rot)] },
      { t: { es: 'Ahora el contorno, sobre las formas: la mejilla, la nariz pequeña y la oreja, dentro del círculo de la cabeza.',
             ru: 'Теперь контур поверх фигур: щека, маленький нос и ухо внутри круга головы.' },
        draw: [...outline('cara', 1.8), ...outline('oreja', 1.5)] },
      { t: { es: 'El pelo: mechones en punta, como llamas, que sobresalen del círculo en todas direcciones.',
             ru: 'Волосы: острые пряди, как языки пламени, выходящие за круг во все стороны.' },
        draw: outline('pelo', 2) },
      { t: { es: 'El abrigo envuelve el rectángulo del cuerpo, el del brazo y el de las piernas: redondea las esquinas. Marca el cinturón en diagonal y la mano.',
             ru: 'Пальто облегает прямоугольники туловища, руки и ног — скруглите углы. Наметьте пояс по диагонали и кисть.' },
        draw: [...outline('abrigo', 2.4), ...outline('cinturon', 1.8), ...outline('manos', 1.6)] },
      { t: { es: 'Une la vuelta de la bufanda que rodea el cuello con sus dos puntas. Completa las piernas levantadas y las botas.',
             ru: 'Соедините виток шарфа вокруг шеи с двумя концами. Затем дорисуйте поднятые ноги и сапожки.' },
        draw: [...outline('bufanda', 2), scarfFold(), ...outline('piernas', 1.6), ...outline('zapatos', 2.2)] },
      { t: { es: 'La rosa: pétalos en espiral, el cáliz, el tallo y las hojas con el borde dentado. Después borra las formas geométricas.',
             ru: 'Роза: лепестки спиралью, чашечка, стебель и листья с зубчатым краем. Затем сотрите геометрические фигуры.' },
        draw: [...outline('rosa'), ...outline('caliz', 1.8), ...hatch('tallo', { kind: 'main', width: 2.2, dur: 260, lag: 40 }), ...outline('hojas', 1.6)] },
      { t: { es: 'El color de base, suave y parejo: rojo para la rosa, verde claro para las hojas y rosa para la piel. Pinta sin apretar.',
             ru: 'Базовый цвет — мягко и ровно: красный для розы, светло-зелёный для листьев и розовый для кожи. Закрашивайте без нажима.' },
        erase: ['guide'],
        draw: [...color('rosa'), ...color('caliz'), ...color('hojas'), ...color('cara', .7), ...color('oreja', .7), ...color('manos', .7), ...color('piernas', .6)] },
      { t: { es: 'Pinta el pelo de naranja y toda la bufanda de amarillo dorado, incluida la vuelta del cuello. Usa verde para el abrigo, ocre para el cinturón y granate para las botas.',
             ru: 'Раскрасьте волосы оранжевым, а весь шарф, включая виток вокруг шеи, — золотисто-жёлтым. Для пальто возьмите зелёный, для пояса — охру, для сапожек — бордовый.' },
        draw: [...color('pelo'), ...color('bufanda'), ...color('abrigo'), ...color('cinturon'), ...color('zapatos', .9)] },
      { t: { es: 'El rayado da textura y sombra: con el mismo color un poco más fuerte, traza líneas siguiendo cada forma. En el pelo van hacia las puntas; en el abrigo caen de arriba abajo; en las botas se cruzan.',
             ru: 'Штриховка даёт фактуру и тень: тем же цветом, чуть сильнее, ведите линии по форме. На волосах — к кончикам прядей, на пальто — сверху вниз, на сапожках — перекрёстно.' },
        draw: ['rosa', 'caliz', 'hojas', 'cara', 'manos', 'piernas', 'pelo', 'bufanda', 'abrigo', 'cinturon', 'zapatos'].flatMap(k =>
          hatch(k, k === 'pelo' || k === 'bufanda' ? { clip: polyD(pts(D[k].poly[0])) } : undefined)) },
      { t: { es: 'El cielo: trazos horizontales largos y sueltos en azul claro, sin pintar encima del personaje. ¡Firma tu dibujo y listo!',
             ru: 'Небо: длинные свободные горизонтальные штрихи голубым, не заходя на персонажа. Подпишите рисунок — готово!' },
        draw: [...sky(), ...hatch('firma', { kind: 'main', width: 1.6, dur: 200, lag: 60 })] }
    ]
  });
})();
