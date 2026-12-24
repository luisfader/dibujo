/* Luis Fader Arte — contenido de las lecciones.
   Cada lección tiene pasos; cada paso tiene un texto (es / ru; el inglés está en js/en.js),
   lo que se dibuja ("draw") y, si hace falta, lo que se borra ("erase"). */
(function () {
  const {
    line, poly, polyD, rect, rectD, ellipse, ellipseD, circle, circleD, ellipseFront,
    ellipseBack, segs, smooth, smoothD, hatch, crescentD, terminatorD, formHatch,
    dot, label, fill, paper, path
  } = window.G;

  const MODULES = [
    { id: 'formas', n: '01', title: { es: 'Formas', ru: 'Формы' },
      desc: { es: 'Línea, cubo, esfera y cilindro: la base de todo dibujo.', ru: 'Линия, куб, шар и цилиндр — основа любого рисунка.' } },
    { id: 'teoria', n: '02', title: { es: 'Teoría', ru: 'Теория' },
      desc: { es: 'Luz y sombra, perspectiva y composición.', ru: 'Свет и тень, перспектива и композиция.' } },
    { id: 'figura-fondo', n: '03', title: { es: 'Figura y fondo', ru: 'Фигура и фон' },
      desc: { es: 'Aprende a ver la forma y el espacio que la rodea.', ru: 'Учимся видеть форму и пространство вокруг неё.' } },
    { id: 'naturaleza-muerta', n: '04', title: { es: 'Naturaleza muerta', ru: 'Натюрморт' },
      desc: { es: 'Juntamos todo: objetos reales sobre la mesa.', ru: 'Собираем всё вместе: настоящие предметы на столе.' } }
  ];

  // ---------------------------------------------------------------------
  // Formas geométricas compartidas
  // ---------------------------------------------------------------------
  const APPLE = [[400, 195], [450, 172], [510, 185], [545, 240], [548, 320], [525, 395], [480, 440], [430, 452],
    [400, 442], [370, 452], [320, 440], [275, 395], [252, 320], [255, 240], [290, 185], [350, 172]];
  const appleD = smoothD(APPLE, true);

  const APPLE2 = APPLE.map(([x, y]) => [540 + (x - 400) * 0.5, 410 + (y - 310) * 0.5]);
  const apple2D = smoothD(APPLE2, true);

  const JL = [[260, 140], [272, 185], [250, 235], [218, 300], [212, 370], [232, 425], [260, 460]];
  const JR = JL.map(([x, y]) => [660 - x, y]);
  const jarD = 'M260 140' + segs(JL) + ' A70 18 0 0 0 400 460' + segs(JR.slice().reverse()) + ' A70 20 0 0 0 260 140 Z';
  // asa: banda entre sus dos líneas, para que el fondo no se vea a través de ella
  const asaD = 'M392.2 200 C455 180, 507 228, 491 282 C483 310, 466 326, 447.7 330 L444.5 310 C456 306, 465 298, 471 281 C484 240, 450 204, 402.3 220 Z';

  const RL = [[270, 80], [282, 130], [298, 185], [292, 212], [300, 228], [336, 262], [306, 282], [318, 300],
    [306, 314], [316, 330], [302, 348], [314, 384], [292, 410], [282, 450], [276, 490], [262, 520]];
  const RR = RL.map(([x, y]) => [800 - x, y]);
  const vaseD = 'M270 80' + segs(RL) + ' L538 520' + segs(RR.slice().reverse()) + ' Z';
  const facesD = 'M200 80 L270 80' + segs(RL) + ' L200 520 Z M600 80 L530 80' + segs(RR) + ' L600 520 Z';

  const leafD = 'M400 135 C470 190, 520 270, 490 360 C470 410, 430 440, 400 455 C370 440, 330 410, 310 360 C280 270, 330 190, 400 135 Z';

  const cylBodyD = 'M290 170 A110 35 0 0 0 510 170 L510 450 A110 42 0 0 1 290 450 Z';
  const glassD = 'M453.3 262 A30 9 0 0 1 513.3 262 L513.3 372 A30 9 0 0 1 453.3 372 Z';

  const sun = (x, y) => [
    circle(x, y, 16, { kind: 'guide' }),
    ...Array.from({ length: 8 }, (_, i) => {
      const a = i * Math.PI / 4;
      return line(x + Math.cos(a) * 24, y + Math.sin(a) * 24, x + Math.cos(a) * 34, y + Math.sin(a) * 34, { kind: 'guide', tip: false });
    })
  ];

  const LESSONS = [
    // =====================================================================
    // 01 · FORMAS
    // =====================================================================
    {
      id: 'linea', module: 'formas',
      title: { es: 'La línea: del punto A al punto B', ru: 'Линия: от точки A к точке B' },
      intro: { es: 'Todo dibujo está hecho de líneas. Antes de dibujar objetos, entrenemos la mano: líneas rectas y curvas que van de un punto a otro.',
               ru: 'Любой рисунок состоит из линий. Прежде чем рисовать предметы, потренируем руку: прямые и кривые линии от одной точки к другой.' },
      steps: [
        { t: { es: 'Marca dos puntos: A y B. Son el principio y el final de tu línea.',
               ru: 'Поставьте две точки: A и B. Это начало и конец вашей линии.' },
          draw: [dot(120, 110), label(120, 85, 'A'), dot(680, 110), label(680, 85, 'B')] },
        { t: { es: 'Une A con B con un solo movimiento. Mira al punto B, no a la punta del lápiz, y mueve todo el brazo desde el hombro.',
               ru: 'Соедините A и B одним движением. Смотрите на точку B, а не на кончик карандаша, и ведите рукой от плеча.' },
          draw: [line(120, 110, 680, 110)] },
        { t: { es: 'Línea vertical: de C hacia abajo hasta D. Si te resulta más cómodo, gira la hoja.',
               ru: 'Вертикальная линия: от C вниз до D. Если так удобнее, поверните лист.' },
          draw: [dot(120, 190), label(95, 198, 'C'), dot(120, 520), label(95, 528, 'D'), line(120, 190, 120, 520)] },
        { t: { es: 'Línea diagonal: de E a F. Mantén la misma velocidad de principio a fin.',
               ru: 'Диагональная линия: от E к F. Держите одинаковую скорость от начала до конца.' },
          draw: [dot(220, 520), label(220, 555, 'E'), dot(440, 190), label(440, 170, 'F'), line(220, 520, 440, 190)] },
        { t: { es: 'Línea curva: también va de un punto a otro, pero el brazo dibuja un arco suave. Repite cada tipo de línea diez veces en tu hoja.',
               ru: 'Кривая линия: тоже идёт от точки к точке, но рука описывает плавную дугу. Повторите каждый вид линии десять раз на своём листе.' },
          draw: [dot(500, 520), label(500, 555, 'G'), dot(690, 190), label(690, 170, 'H'),
                 path('M500 520 C720 500, 500 240, 690 190')] }
      ]
    },
    {
      id: 'cubo', module: 'formas',
      title: { es: 'Del cuadrado al cubo', ru: 'От квадрата к кубу' },
      intro: { es: 'El cubo nos enseña a mostrar tres dimensiones en una hoja plana.',
               ru: 'Куб учит показывать три измерения на плоском листе.' },
      steps: [
        { t: { es: 'Dibuja un cuadrado: será la cara frontal del cubo.',
               ru: 'Нарисуйте квадрат — это будет передняя грань куба.' },
          draw: [rect(250, 250, 200, 200)] },
        { t: { es: 'Dibuja otro cuadrado igual, un poco más arriba y a la derecha. Con líneas suaves: es una guía.',
               ru: 'Нарисуйте такой же квадрат чуть выше и правее. Лёгкими линиями — это вспомогательное построение.' },
          draw: [rect(350, 170, 200, 200, { kind: 'guide' })] },
        { t: { es: 'Une cada esquina del primer cuadrado con la esquina correspondiente del segundo. Ya tienes una caja transparente.',
               ru: 'Соедините каждый угол первого квадрата с соответствующим углом второго. Получилась прозрачная коробка.' },
          draw: [line(250, 250, 350, 170, { kind: 'guide' }), line(450, 250, 550, 170, { kind: 'guide' }),
                 line(450, 450, 550, 370, { kind: 'guide' }), line(250, 450, 350, 370, { kind: 'guide' })] },
        { t: { es: 'Algunas aristas quedan detrás del cubo. Las marcamos con línea discontinua: no se ven, pero sabemos que están.',
               ru: 'Некоторые рёбра находятся за кубом. Отметим их пунктиром: их не видно, но мы знаем, что они есть.' },
          draw: [line(350, 170, 350, 370, { kind: 'hidden' }), line(350, 370, 550, 370, { kind: 'hidden' }),
                 line(250, 450, 350, 370, { kind: 'hidden' })] },
        { t: { es: 'Repasa con línea firme solo las aristas visibles y borra las guías.',
               ru: 'Обведите уверенной линией только видимые рёбра, а вспомогательные линии сотрите.' },
          erase: ['guide'],
          draw: [line(250, 250, 350, 170), line(350, 170, 550, 170), line(450, 250, 550, 170),
                 line(550, 170, 550, 370), line(450, 450, 550, 370)] },
        { t: { es: 'Luz desde arriba a la izquierda: la cara superior queda clara, la frontal en medio tono y la derecha en sombra. Añade la sombra proyectada en el suelo.',
               ru: 'Свет сверху слева: верхняя грань светлая, передняя — в полутоне, правая — в тени. Добавьте падающую тень на плоскость.' },
          erase: ['hidden'],
          draw: [
            hatch([250, 250, 450, 450], 12, 80, { clip: rectD(250, 250, 200, 200), light: true }),
            hatch([440, 160, 560, 460], 6, 80, { clip: polyD([[450, 250], [550, 170], [550, 370], [450, 450]]) }),
            hatch([440, 160, 560, 460], 9, -15, { clip: polyD([[450, 250], [550, 170], [550, 370], [450, 450]]) }),
            hatch([440, 360, 680, 490], 4.5, 25, { clip: polyD([[450, 450], [550, 370], [670, 400], [570, 480]]) })
          ] }
      ]
    },
    {
      id: 'esfera', module: 'formas',
      title: { es: 'El círculo y la esfera', ru: 'Круг и шар' },
      intro: { es: 'Primero construimos un círculo regular y luego le damos volumen con la sombra.',
               ru: 'Сначала построим ровный круг, а затем придадим ему объём с помощью тени.' },
      steps: [
        { t: { es: 'Para que el círculo salga redondo, empieza con un cuadrado ligero. El círculo cabrá justo dentro.',
               ru: 'Чтобы круг получился ровным, начните с лёгкого квадрата. Круг впишется точно в него.' },
          draw: [rect(250, 150, 300, 300, { kind: 'guide' })] },
        { t: { es: 'Traza una cruz por el centro. Los cuatro puntos donde toca los lados ya son puntos del círculo.',
               ru: 'Проведите крест через центр. Четыре точки касания сторон квадрата уже лежат на круге.' },
          draw: [line(400, 150, 400, 450, { kind: 'guide' }), line(250, 300, 550, 300, { kind: 'guide' }),
                 dot(400, 150), dot(550, 300), dot(400, 450), dot(250, 300)] },
        { t: { es: 'Traza las diagonales y marca en cada una un punto a unos 7/10 del camino entre el centro y la esquina.',
               ru: 'Проведите диагонали и отметьте на каждой точку примерно на 7/10 пути от центра к углу.' },
          draw: [line(250, 150, 550, 450, { kind: 'guide' }), line(550, 150, 250, 450, { kind: 'guide' }),
                 dot(506, 194), dot(506, 406), dot(294, 406), dot(294, 194)] },
        { t: { es: 'Une los ocho puntos con una curva suave, en un solo movimiento circular.',
               ru: 'Соедините восемь точек плавной кривой, одним круговым движением.' },
          draw: [circle(400, 300, 150)] },
        { t: { es: 'Borra la construcción. Tienes un círculo: una forma plana.',
               ru: 'Сотрите построение. У нас круг — плоская фигура.' },
          erase: ['guide', 'dot'], draw: [] },
        { t: { es: 'Para convertirlo en esfera, añade sombra en el lado contrario a la luz y una sombra proyectada debajo. ¡Ahora tiene volumen!',
               ru: 'Чтобы круг превратился в шар, добавьте тень с противоположной от света стороны и падающую тень снизу. Теперь появился объём!' },
          draw: [
            hatch([250, 150, 550, 450], 6, -40, { clip: crescentD(400, 300, 150, 0.3) }),
            hatch([250, 150, 550, 450], 7, 40, { clip: crescentD(400, 300, 150, 0.3), minus: [crescentD(400, 300, 150, 0.85)] }),
            hatch([300, 400, 650, 490], 4.5, 25, { clip: ellipseD(475, 447, 165, 36), minus: [circleD(400, 300, 150)] })
          ] }
      ]
    },
    {
      id: 'cilindro', module: 'formas',
      title: { es: 'El cilindro', ru: 'Цилиндр' },
      intro: { es: 'Vasos, botellas, jarras, troncos… muchos objetos son cilindros. La clave está en las elipses.',
               ru: 'Стаканы, бутылки, кувшины, стволы деревьев… многие предметы — это цилиндры. Главное в них — эллипсы.' },
      steps: [
        { t: { es: 'Traza un eje vertical y marca la altura del cilindro con dos líneas horizontales.',
               ru: 'Проведите вертикальную ось и отметьте высоту цилиндра двумя горизонтальными линиями.' },
          draw: [line(400, 100, 400, 520, { kind: 'guide' }), line(270, 170, 530, 170, { kind: 'guide' }),
                 line(270, 450, 530, 450, { kind: 'guide' })] },
        { t: { es: 'Arriba, dibuja una elipse: es un círculo visto en perspectiva. Debe ser simétrica respecto al eje.',
               ru: 'Сверху нарисуйте эллипс — это круг в перспективе. Он должен быть симметричен относительно оси.' },
          draw: [ellipse(400, 170, 110, 35)] },
        { t: { es: 'Baja dos líneas verticales desde los extremos de la elipse.',
               ru: 'Опустите две вертикальные линии от крайних точек эллипса.' },
          draw: [line(290, 170, 290, 450), line(510, 170, 510, 450)] },
        { t: { es: 'Abajo, la elipse es un poco más redonda porque la vemos más desde arriba. La mitad de atrás está oculta: dibújala discontinua.',
               ru: 'Нижний эллипс чуть круглее, потому что на него мы смотрим сильнее сверху. Задняя половина скрыта — рисуем её пунктиром.' },
          draw: [ellipseFront(400, 450, 110, 42), ellipseBack(400, 450, 110, 42, { kind: 'hidden' })] },
        { t: { es: 'Borra las guías. En el cilindro la sombra va en franjas verticales: más oscura cerca del borde derecho, con un poco de reflejo justo en el borde.',
               ru: 'Сотрите вспомогательные линии. На цилиндре тень ложится вертикальными полосами: темнее у правого края, а у самого края — лёгкий рефлекс.' },
          erase: ['guide', 'hidden'],
          draw: [
            hatch([420, 160, 515, 495], 6, 82, { clip: cylBodyD, minus: [rectD(0, 0, 435, 600)] }),
            hatch([420, 160, 515, 495], 7, 20, { clip: cylBodyD, minus: [rectD(0, 0, 458, 600), rectD(494, 0, 100, 600)] })
          ] },
        { t: { es: 'Añade la sombra proyectada hacia la derecha, sobre la mesa.',
               ru: 'Добавьте падающую тень вправо, на плоскость стола.' },
          draw: [hatch([400, 425, 725, 495], 4.5, 25, { clip: ellipseD(560, 462, 160, 30), minus: [cylBodyD] })] }
      ]
    },

    // =====================================================================
    // 02 · TEORÍA
    // =====================================================================
    {
      id: 'luz-sombra', module: 'teoria',
      title: { es: 'Luz y sombra', ru: 'Свет и тень' },
      intro: { es: 'La luz revela la forma. Veamos en una esfera todas las gradaciones del claroscuro.',
               ru: 'Свет выявляет форму. Рассмотрим на шаре все градации светотени.' },
      steps: [
        { t: { es: 'Dibuja una esfera y decide de dónde viene la luz. Aquí, desde arriba a la izquierda.',
               ru: 'Нарисуйте шар и решите, откуда падает свет. Здесь — сверху слева.' },
          draw: [circle(380, 290, 140), sun(110, 80), label(110, 145, { es: 'Fuente de luz', ru: 'Источник света' }),
                 line(140, 110, 285, 205, { kind: 'guide', id: 'ray' })] },
        { t: { es: 'La línea de sombra separa la parte iluminada de la parte en sombra. En una esfera es una curva, no una recta.',
               ru: 'Граница светотени отделяет освещённую часть от теневой. На шаре это кривая, а не прямая.' },
          draw: [path(terminatorD(380, 290, 140, 0.32), { kind: 'guide', id: 'term' })] },
        { t: { es: 'Todo lo que queda detrás de esa curva es la sombra propia: la parte del objeto adonde no llega la luz.',
               ru: 'Всё, что за этой кривой, — собственная тень: часть предмета, куда не попадает свет.' },
          draw: [hatch([240, 150, 520, 430], 6, -40, { clip: crescentD(380, 290, 140, 0.32) }),
                 label(650, 210, { es: 'Sombra propia', ru: 'Собственная тень' }, { to: [448, 332] })] },
        { t: { es: 'Junto a la línea de sombra, la sombra es más oscura. Cerca del borde, la luz que rebota en la mesa la aclara un poco: es el reflejo.',
               ru: 'У границы светотени тень самая тёмная. У самого края свет, отражённый от стола, немного её высветляет — это рефлекс.' },
          draw: [hatch([240, 150, 520, 430], 6, 40, { clip: crescentD(380, 290, 140, 0.32), minus: [crescentD(380, 290, 140, 0.8)] }),
                 label(660, 355, { es: 'Reflejo', ru: 'Рефлекс' }, { to: [482, 372] })] },
        { t: { es: 'La sombra proyectada cae sobre la mesa, en el lado contrario a la luz. Es más oscura junto al objeto.',
               ru: 'Падающая тень ложится на стол с противоположной от света стороны. Она темнее всего рядом с предметом.' },
          erase: ['term'],
          draw: [hatch([300, 395, 640, 480], 4.5, 25, { clip: ellipseD(470, 437, 160, 36), minus: [circleD(380, 290, 140)] }),
                 hatch([340, 405, 580, 465], 7, -20, { clip: ellipseD(455, 434, 105, 24), minus: [circleD(380, 290, 140)] }),
                 label(650, 520, { es: 'Sombra proyectada', ru: 'Падающая тень' }, { to: [575, 455], from: [610, 500] })] },
        { t: { es: 'En la parte iluminada distinguimos la luz, el brillo (el punto más claro) y la penumbra, que pasa suavemente a la sombra. ¡Estas son las gradaciones del claroscuro!',
               ru: 'На освещённой части различаем свет, блик (самое светлое место) и полутень — плавный переход к тени. Это и есть градации светотени!' },
          erase: ['ray'],
          draw: [hatch([240, 150, 520, 430], 11, -40, { clip: crescentD(380, 290, 140, -0.3), minus: [crescentD(380, 290, 140, 0.32)], light: true }),
                 ellipse(335, 240, 15, 10, { kind: 'guide' }),
                 label(215, 220, { es: 'Brillo', ru: 'Блик' }, { to: [322, 240], from: [250, 232] }),
                 label(160, 300, { es: 'Luz', ru: 'Свет' }, { to: [300, 272], from: [195, 296] }),
                 label(170, 440, { es: 'Penumbra', ru: 'Полутень' }, { to: [368, 332], from: [230, 430] })] }
      ]
    },
    {
      id: 'perspectiva', module: 'teoria',
      title: { es: 'Perspectiva con un punto de fuga', ru: 'Перспектива с одной точкой схода' },
      intro: { es: '¿Por qué las cosas lejanas parecen más pequeñas? Construyamos una caja con un punto de fuga.',
               ru: 'Почему далёкие предметы кажутся меньше? Построим коробку с одной точкой схода.' },
      steps: [
        { t: { es: 'La línea del horizonte siempre está a la altura de tus ojos.',
               ru: 'Линия горизонта всегда находится на уровне ваших глаз.' },
          draw: [line(40, 220, 760, 220), label(640, 185, { es: 'Línea del horizonte', ru: 'Линия горизонта' })] },
        { t: { es: 'Sobre ella marca el punto de fuga: ahí parecen juntarse todas las líneas que se alejan de nosotros.',
               ru: 'На ней отметьте точку схода: в ней будто сходятся все линии, уходящие от нас вдаль.' },
          draw: [dot(400, 220, { r: 6 }), label(400, 185, { es: 'Punto de fuga', ru: 'Точка схода' })] },
        { t: { es: 'Dibuja la cara frontal de la caja: un rectángulo normal, sin deformar, porque está de frente a nosotros.',
               ru: 'Нарисуйте переднюю грань коробки — обычный прямоугольник без искажений, ведь он стоит к нам лицом.' },
          draw: [rect(160, 330, 170, 140)] },
        { t: { es: 'Desde cada esquina, traza una línea ligera hasta el punto de fuga.',
               ru: 'Из каждого угла проведите лёгкую линию к точке схода.' },
          draw: [line(160, 330, 400, 220, { kind: 'guide' }), line(330, 330, 400, 220, { kind: 'guide' }),
                 line(330, 470, 400, 220, { kind: 'guide' }), line(160, 470, 400, 220, { kind: 'guide' })] },
        { t: { es: 'Elige la profundidad de la caja y ciérrala con una línea horizontal y una vertical, paralelas a la cara frontal.',
               ru: 'Выберите глубину коробки и замкните её горизонтальной и вертикальной линиями, параллельными передней грани.' },
          draw: [line(160, 330, 244, 291.5), line(330, 330, 354.5, 291.5), line(244, 291.5, 354.5, 291.5),
                 line(354.5, 291.5, 354.5, 382.5), line(330, 470, 354.5, 382.5)] },
        { t: { es: 'Las aristas ocultas, en línea discontinua. Así comprobamos que la construcción es correcta.',
               ru: 'Невидимые рёбра — пунктиром. Так мы проверяем, что построение верное.' },
          draw: [line(244, 291.5, 244, 382.5, { kind: 'hidden' }), line(244, 382.5, 354.5, 382.5, { kind: 'hidden' }),
                 line(160, 470, 244, 382.5, { kind: 'hidden' })] },
        { t: { es: 'Borra las guías y da tono: la luz viene de la izquierda, así que la cara derecha es la más oscura.',
               ru: 'Сотрите вспомогательные линии и добавьте тон: свет падает слева, поэтому правая грань самая тёмная.' },
          erase: ['guide', 'hidden'],
          draw: [hatch([160, 330, 330, 470], 12, 80, { clip: rectD(160, 330, 170, 140), light: true }),
                 hatch([320, 285, 360, 475], 4.5, 80, { clip: polyD([[330, 330], [354.5, 291.5], [354.5, 382.5], [330, 470]]) })] }
      ]
    },
    {
      id: 'composicion', module: 'teoria',
      title: { es: 'Composición: la regla de los tercios', ru: 'Композиция: правило третей' },
      intro: { es: 'Dónde colocamos los objetos en la hoja es tan importante como cómo los dibujamos.',
               ru: 'То, где мы располагаем предметы на листе, так же важно, как и то, как мы их рисуем.' },
      steps: [
        { t: { es: 'Dibuja el formato: el borde de tu hoja o el marco de tu dibujo.',
               ru: 'Нарисуйте формат — край листа или рамку рисунка.' },
          draw: [rect(150, 100, 500, 400)] },
        { t: { es: 'Divide el formato en tres partes iguales a lo ancho y a lo alto.',
               ru: 'Разделите формат на три равные части по ширине и по высоте.' },
          draw: [line(316.7, 100, 316.7, 500, { kind: 'guide' }), line(483.3, 100, 483.3, 500, { kind: 'guide' }),
                 line(150, 233.3, 650, 233.3, { kind: 'guide' }), line(150, 366.7, 650, 366.7, { kind: 'guide' })] },
        { t: { es: 'Los cuatro cruces son los puntos fuertes: ahí la mirada se detiene con más facilidad.',
               ru: 'Четыре пересечения — сильные точки: на них взгляд останавливается легче всего.' },
          draw: [dot(316.7, 233.3, { r: 7 }), dot(483.3, 233.3, { r: 7 }), dot(316.7, 366.7, { r: 7 }), dot(483.3, 366.7, { r: 7 })] },
        { t: { es: 'Coloca la línea de la mesa sobre una línea de los tercios, no en el centro.',
               ru: 'Расположите линию стола на линии третей, а не посередине.' },
          draw: [line(150, 366.7, 650, 366.7)] },
        { t: { es: 'Pon el objeto principal en un punto fuerte y uno secundario en otro. La composición queda más viva que con todo en el centro.',
               ru: 'Поместите главный предмет в сильную точку, а второстепенный — в другую. Композиция получится живее, чем если всё стоит в центре.' },
          draw: [paper(circleD(316.7, 345, 58)), circle(316.7, 345, 58),
                 paper(glassD), ellipse(483.3, 262, 30, 9), line(453.3, 262, 453.3, 372), line(513.3, 262, 513.3, 372),
                 ellipseFront(453.3 + 30, 372, 30, 9)] },
        { t: { es: 'Borra la cuadrícula y añade las sombras. Ya no se ve, pero sigue trabajando en tu dibujo.',
               ru: 'Сотрите сетку и добавьте тени. Её уже не видно, но она продолжает работать в рисунке.' },
          erase: ['guide', 'dot'],
          draw: [hatch([258, 287, 375, 403], 5, -40, { clip: crescentD(316.7, 345, 58, 0.3) }),
                 hatch([270, 385, 430, 420], 4, 25, { clip: ellipseD(350, 401, 70, 12), minus: [circleD(316.7, 345, 58)] }),
                 hatch([490, 250, 516, 385], 4, 82, { clip: glassD, minus: [rectD(0, 0, 495, 600)] }),
                 hatch([470, 365, 580, 392], 4, 25, { clip: ellipseD(520, 378, 50, 8), minus: [glassD] })] }
      ]
    },

    // =====================================================================
    // 03 · FIGURA Y FONDO
    // =====================================================================
    {
      id: 'figura-fondo', module: 'figura-fondo',
      title: { es: '¿Qué es figura y fondo?', ru: 'Что такое фигура и фон?' },
      intro: { es: 'Cada dibujo tiene dos partes: la figura (lo que dibujamos) y el fondo (lo que la rodea).',
               ru: 'В каждом рисунке две части: фигура (то, что мы рисуем) и фон (то, что её окружает).' },
      steps: [
        { t: { es: 'El rectángulo es el fondo: todo el espacio de la hoja.',
               ru: 'Прямоугольник — это фон: всё пространство листа.' },
          draw: [rect(150, 90, 500, 420)] },
        { t: { es: 'Dentro dibujamos una forma: una hoja de árbol. Esta es la figura.',
               ru: 'Внутри рисуем форму — лист дерева. Это фигура.' },
          draw: [path(leafD), line(400, 455, 398, 500), line(400, 165, 400, 445, { kind: 'guide' })] },
        { t: { es: 'Si la figura es oscura y el fondo claro, la figura destaca enseguida.',
               ru: 'Если фигура тёмная, а фон светлый, фигура сразу выделяется.' },
          erase: ['guide'],
          draw: [fill(leafD, { id: 'leaf-fill' })] },
        { t: { es: 'Ahora al revés: fondo oscuro y figura clara. La forma es la misma, pero la vemos como una ventana: es el espacio negativo.',
               ru: 'А теперь наоборот: тёмный фон и светлая фигура. Форма та же, но мы видим её как «окно» — это негативное пространство.' },
          erase: ['leaf-fill'],
          draw: [fill(rectD(150, 90, 500, 420) + ' ' + leafD, { id: 'bg-fill' })] },
        { t: { es: 'Con lápiz no hace falta el negro total: basta con que figura y fondo tengan tonos diferentes.',
               ru: 'В рисунке карандашом не нужен сплошной чёрный: достаточно, чтобы у фигуры и фона были разные тона.' },
          erase: ['bg-fill'],
          draw: [hatch([150, 90, 650, 510], 7, 60, { clip: rectD(150, 90, 500, 420), minus: [leafD] }),
                 hatch([300, 130, 500, 460], 12, -30, { clip: leafD, light: true })] }
      ]
    },
    {
      id: 'rubin', module: 'figura-fondo',
      title: { es: 'El jarrón de Rubin', ru: 'Ваза Рубина' },
      intro: { es: 'Una imagen famosa en la que figura y fondo pueden intercambiarse: ¿un jarrón o dos rostros?',
               ru: 'Знаменитое изображение, в котором фигура и фон меняются местами: ваза или два лица?' },
      steps: [
        { t: { es: 'Dibuja un rectángulo vertical.', ru: 'Нарисуйте вертикальный прямоугольник.' },
          draw: [rect(200, 80, 400, 440)] },
        { t: { es: 'Traza un eje en el centro y marca con líneas ligeras la altura de la frente, la nariz, la boca y la barbilla.',
               ru: 'Проведите ось посередине и лёгкими линиями отметьте уровень лба, носа, рта и подбородка.' },
          draw: [line(400, 80, 400, 520, { kind: 'guide' }),
                 ...[190, 262, 314, 385].map(y => line(220, y, 580, y, { kind: 'guide' }))] },
        { t: { es: 'Dibuja el perfil de un rostro que mira a la derecha: frente, nariz, labios, barbilla y cuello.',
               ru: 'Нарисуйте профиль лица, смотрящего вправо: лоб, нос, губы, подбородок и шею.' },
          draw: [smooth(RL)] },
        { t: { es: 'Repite el mismo perfil al otro lado, como en un espejo.',
               ru: 'Повторите тот же профиль с другой стороны, как в зеркале.' },
          draw: [smooth(RR)] },
        { t: { es: 'Rellena el centro. ¿Qué ves? Un jarrón.',
               ru: 'Закрасьте середину. Что вы видите? Вазу.' },
          erase: ['guide'],
          draw: [fill(vaseD, { id: 'vase' })] },
        { t: { es: 'Ahora rellena los lados. ¡Aparecen dos rostros que se miran! La figura y el fondo cambiaron de lugar.',
               ru: 'А теперь закрасьте боковые части. Появились два лица, которые смотрят друг на друга! Фигура и фон поменялись местами.' },
          erase: ['vase'],
          draw: [fill(facesD)] }
      ]
    },

    // =====================================================================
    // 04 · NATURALEZA MUERTA
    // =====================================================================
    {
      id: 'manzana', module: 'naturaleza-muerta',
      title: { es: 'La manzana', ru: 'Яблоко' },
      intro: { es: 'Nuestro primer objeto real. La manzana es una esfera con carácter.',
               ru: 'Наш первый настоящий предмет. Яблоко — это шар с характером.' },
      steps: [
        { t: { es: 'La manzana parte de una esfera. Dibuja un círculo ligero y un eje un poco inclinado.',
               ru: 'Яблоко строится на основе шара. Нарисуйте лёгкий круг и чуть наклонённую ось.' },
          draw: [circle(400, 315, 135, { kind: 'guide' }), line(393, 150, 407, 475, { kind: 'guide' })] },
        { t: { es: 'Sobre el círculo dibuja la forma real: arriba se hunde, a los lados se ensancha y abajo se estrecha un poco.',
               ru: 'По кругу нарисуйте настоящую форму: сверху углубление, по бокам шире, книзу чуть сужается.' },
          draw: [path(appleD)] },
        { t: { es: 'Añade el hueco del rabito, el rabito y una hoja.',
               ru: 'Добавьте углубление у черенка, сам черенок и листик.' },
          draw: [path('M368 200 Q400 222 432 200'), path('M400 198 C398 170, 405 145, 418 125'),
                 path('M412 142 C440 110, 490 108, 508 124 C485 148, 440 152, 412 142 Z'),
                 path('M418 140 C450 128, 480 124, 500 125', { kind: 'guide' })] },
        { t: { es: 'Borra las guías. Como en la esfera, la sombra va del lado contrario a la luz: el rayado sigue la forma redonda.',
               ru: 'Сотрите вспомогательные линии. Как и на шаре, тень — с противоположной от света стороны, а штрих идёт по форме.' },
          erase: ['guide'],
          draw: [formHatch(400, 315, 150, 0.1, 0.98, 12, { clip: appleD, minus: [circleD(370, 282, 148)] }),
                 hatch([380, 250, 560, 460], 6, -35, { clip: appleD, minus: [circleD(362, 274, 160)] })] },
        { t: { es: 'Dibuja el borde de la mesa detrás de la manzana y la sombra proyectada. Ahora la manzana está apoyada.',
               ru: 'Нарисуйте край стола за яблоком и падающую тень. Теперь яблоко стоит на столе.' },
          draw: [line(60, 405, 740, 405, { minus: [appleD] }),
                 hatch([330, 405, 650, 475], 4.5, 25, { clip: ellipseD(490, 440, 150, 28), minus: [appleD] }),
                 hatch([360, 415, 600, 470], 7, -15, { clip: ellipseD(470, 442, 95, 18), minus: [appleD] })] },
        { t: { es: 'Deja un brillo sin dibujar en la parte iluminada. El blanco del papel es tu luz más fuerte.',
               ru: 'Оставьте блик незаштрихованным на освещённой стороне. Белая бумага — ваш самый яркий свет.' },
          draw: [ellipse(330, 250, 16, 11, { kind: 'guide' }),
                 label(190, 215, { es: 'Brillo', ru: 'Блик' }, { to: [315, 247], from: [220, 228] })] }
      ]
    },
    {
      id: 'bodegon', module: 'naturaleza-muerta',
      title: { es: 'Bodegón: jarra y manzana', ru: 'Натюрморт: кувшин и яблоко' },
      intro: { es: 'Un bodegón completo: jarra y manzana sobre la mesa, de la composición a las sombras.',
               ru: 'Целый натюрморт: кувшин и яблоко на столе — от компоновки до теней.' },
      steps: [
        { t: { es: 'Encaje: antes de los detalles, ubica cada objeto con formas simples: un rectángulo para la jarra y un círculo para la manzana. Fíjate en los tamaños y en la distancia entre ellos.',
               ru: 'Компоновка: прежде чем рисовать детали, обозначьте предметы простыми формами — прямоугольник для кувшина и круг для яблока. Следите за размерами и расстоянием между ними.' },
          draw: [line(40, 430, 760, 430, { kind: 'guide' }), rect(205, 118, 280, 365, { kind: 'guide' }),
                 circle(540, 410, 74, { kind: 'guide' })] },
        { t: { es: 'La jarra es como un cilindro que cambia de ancho. Traza el eje y las elipses: la boca, la parte más ancha y el fondo.',
               ru: 'Кувшин — это цилиндр, который меняет ширину. Проведите ось и эллипсы: горлышко, самую широкую часть и дно.' },
          draw: [line(330, 105, 330, 495, { kind: 'guide' }), ellipse(330, 140, 70, 20, { kind: 'guide' }),
                 ellipse(330, 345, 118, 30, { kind: 'guide' }), ellipse(330, 460, 70, 18, { kind: 'guide' })] },
        { t: { es: 'Une las elipses con el contorno de la jarra. Comprueba que los dos lados sean simétricos.',
               ru: 'Соедините эллипсы контуром кувшина. Проверьте, чтобы обе стороны были симметричны.' },
          draw: [ellipse(330, 140, 70, 20), smooth(JL), smooth(JR), ellipseFront(330, 460, 70, 18)] },
        { t: { es: 'Añade el asa con dos líneas paralelas: así tiene grosor. Las dos nacen y terminan justo sobre el contorno de la jarra, para que el asa quede unida a ella.',
               ru: 'Добавьте ручку двумя параллельными линиями — так у неё появится толщина. Обе линии начинаются и заканчиваются точно на контуре кувшина, чтобы ручка была с ним соединена.' },
          draw: [path('M392.2 200 C455 180, 507 228, 491 282 C483 310, 466 326, 447.7 330'),
                 path('M402.3 220 C450 204, 484 240, 471 281 C465 298, 456 306, 444.5 310')] },
        { t: { es: 'Dibuja la manzana dentro de su círculo, como en la lección anterior.',
               ru: 'Нарисуйте яблоко внутри его круга, как в прошлом уроке.' },
          draw: [path(apple2D), path('M524 353 Q540 364 556 353'), path('M540 354 C539 340, 542 327, 549 318'),
                 path('M546 330 C560 315, 585 315, 594 322 C582 333, 560 336, 546 330 Z')] },
        { t: { es: 'Borra las guías y dibuja el borde de la mesa: pasa por detrás de los objetos, así que se interrumpe.',
               ru: 'Сотрите вспомогательные линии и нарисуйте край стола: он проходит за предметами, поэтому прерывается.' },
          erase: ['guide'],
          draw: [line(40, 430, 760, 430, { minus: [jarD, apple2D] })] },
        { t: { es: 'Sombras propias: la luz viene de la izquierda, así que el lado derecho de cada objeto queda en sombra.',
               ru: 'Собственные тени: свет падает слева, поэтому правая сторона каждого предмета в тени.' },
          draw: [hatch([200, 120, 460, 480], 6, 75, { clip: jarD, minus: [ellipseD(290, 300, 115, 210)] }),
                 hatch([200, 120, 460, 480], 7, -30, { clip: jarD, minus: [ellipseD(275, 300, 150, 230)] }),
                 hatch([262, 120, 400, 160], 4, 20, { clip: ellipseD(330, 141, 64, 16) }),
                 formHatch(540, 410, 75, 0.15, 0.98, 9, { clip: apple2D, minus: [circleD(525, 395, 72)] })] },
        { t: { es: 'Sombras proyectadas sobre la mesa, hacia la derecha. Junto a los objetos son más oscuras y nítidas.',
               ru: 'Падающие тени ложатся на стол вправо. Рядом с предметами они темнее и чётче.' },
          draw: [hatch([300, 440, 600, 500], 4, 30, { clip: ellipseD(450, 468, 135, 20), minus: [jarD, apple2D] }),
                 hatch([530, 462, 700, 500], 4, 30, { clip: ellipseD(615, 482, 80, 13), minus: [apple2D] })] },
        { t: { es: 'Por último, un tono suave en el fondo. Así los objetos claros se separan de la pared: ¡otra vez figura y fondo!',
               ru: 'И наконец, лёгкий тон на фоне. Так светлые предметы отделяются от стены — снова фигура и фон!' },
          draw: [hatch([40, 40, 760, 430], 11, 60, { clip: rectD(40, 40, 720, 390), minus: [jarD, asaD, apple2D], light: true })] }
      ]
    }
  ];

  window.MODULES = MODULES;
  window.LESSONS = LESSONS;
})();
