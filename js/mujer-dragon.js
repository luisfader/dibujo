/* Luis Fader Arte — «Mujer con dragón» (nivel avanzado). Dibujo lineal en blanco y negro.
   Orden: formas, geometría, partes importantes, detalles y relleno.
   Líneas y rellenos en mujer-dragon-data.js; el esquema rojo, en esquema.js. */
(function () {
  const { path, smooth, poly, polyD, circle, fill } = window.G;
  const D = window.MUJER_DRAGON;
  const pares = a => { const o = []; for (let i = 0; i < a.length; i += 2) o.push([a[i], a[i + 1]]); return o; };
  const steps = [];
  const add = (es, en, ru, draw, erase) => steps.push({ t: { es, en, ru }, draw, erase });

  // Construcción: coordenadas de la imagen original (853 × 1280) llevadas al lienzo.
  const T = p => [174 + p[0] * .53, 3 + p[1] * .53];
  const xy = s => s.split(' ').map(q => T(q.split(',').map(Number)));
  const g = { kind: 'guide' };
  const recta = (s, cerrada) => poly(xy(s), !!cerrada, g);
  const curva = (s, cerrada) => smooth(xy(s), !!cerrada, g);

  // Líneas definitivas de una o varias zonas, dentro de un tiempo total en milisegundos.
  const lineas = (zonas, total = 5000) => {
    const todas = zonas.split(' ').flatMap(z => D[z]);
    const lag = Math.min(700, total / todas.length);
    return todas.map(a => path(polyD(pares(a.slice(1)), false),
      { width: a[0], dur: Math.max(220, Math.min(1300, lag * 1.6)), lag, tip: todas.length < 12 }));
  };
  const negro = zonas => zonas.split(' ').map(z => fill(D[z].map(c => polyD(pares(c))).join(' ')));

  // Trazos de grosor variable (ojo, ceja, nariz, boca): una línea ancha que va
  // descubriendo la forma exacta del trazo. [ancho, eje, contornos]
  const pluma = zonas => zonas.split(' ').flatMap(z => D[z].map(([width, eje, cs]) =>
    path(polyD(pares(eje), false), { width, clip: cs.map(c => polyD(pares(c))).join(' '), dur: 900 })));

  // ---- 1. Formas ----
  add('Primero, las formas. Dibuja un rectángulo vertical: será el borde de la escena. Todo este comienzo va en rojo y sin apretar.',
      'First, the shapes. Draw an upright rectangle: it will be the edge of the scene. This whole beginning is in red, pressing lightly.',
      'Сначала — формы. Нарисуйте вертикальный прямоугольник: это граница сцены. Всё начало делаем красным, не нажимая.',
      [recta('1,1 852,1 852,1118 1,1118', true)]);
  add('La cabeza de la mujer es un óvalo inclinado hacia el dragón. Alrededor, otro óvalo más grande para el volumen del pelo.',
      'The woman’s head is an oval leaning toward the dragon. Around it, a larger oval for the volume of the hair.',
      'Голова женщины — овал, наклонённый к дракону. Вокруг — овал побольше для объёма волос.',
      [curva('495,166 446,225 475,320 515,395 573,442 640,405 692,325 680,235 600,175', true),
       curva('560,66 425,130 420,230 520,420 620,500 760,480 850,330 800,195 690,95', true)]);
  add('La cabeza del dragón es una cuña grande: ancha arriba, a la izquierda, y estrecha en el pico. La punta llega justo al pecho de la mujer.',
      'The dragon’s head is a big wedge: wide at the upper left and narrow at the beak. The tip reaches right to the woman’s chest.',
      'Голова дракона — большой клин: широкий вверху слева и узкий у клюва. Кончик доходит как раз до груди женщины.',
      [recta('60,170 400,120 595,590 565,735 480,715 100,560', true)]);
  add('Completa las masas: una columna para el cuello del dragón, un trapecio para el torso y un óvalo ancho para la manga.',
      'Complete the masses: a column for the dragon’s neck, a trapezoid for the torso and a wide oval for the sleeve.',
      'Дополните массы: колонна для шеи дракона, трапеция для туловища и широкий овал для рукава.',
      [recta('1,560 200,560 380,1000 380,1118 1,1118', true),
       recta('400,690 800,578 700,960 425,990', true),
       curva('770,625 690,760 640,930 660,1070 790,1080 851,900 851,680', true)]);

  // ---- 2. Geometría ----
  add('Ahora, la geometría. En la cara de la mujer traza el eje, de la frente a la barbilla, y tres líneas paralelas: ojos, nariz y boca. Todas suben hacia la derecha.',
      'Now the geometry. On the woman’s face draw the axis, from forehead to chin, and three parallel lines: eyes, nose and mouth. They all rise to the right.',
      'Теперь — геометрия. На лице женщины проведите ось от лба к подбородку и три параллельные линии: глаза, нос и рот. Все они поднимаются вправо.',
      [curva('495,166 497,260 510,345 538,400 573,442'), recta('462,325 690,228'), recta('498,366 695,300'), recta('512,390 675,334')]);
  add('En el dragón, un círculo para el ojo y dos rectas: la que baja desde la ceja hasta la nariz y la de la boca. Las dos terminan cerca del pico.',
      'On the dragon, a circle for the eye and two straight lines: one running down from the brow to the nose, and the mouth line. Both end near the beak.',
      'У дракона — круг для глаза и две прямые: от брови к носу и линия рта. Обе заканчиваются возле клюва.',
      [circle(...T([300, 398]), 20, g), recta('156,272 340,381 480,526 568,600'), recta('244,500 321,532 400,606 498,652 568,713')]);
  add('Los cuernos son triángulos largos. Dibuja los dos grandes y los dos pequeños de arriba, todos inclinados hacia atrás.',
      'The horns are long triangles. Draw the two big ones and the two small ones on top, all leaning back.',
      'Рога — это длинные треугольники. Нарисуйте два больших и два маленьких наверху, все наклонены назад.',
      [recta('120,1 343,147 303,165', true), recta('1,178 156,262 126,326', true), recta('295,8 334,80 309,82', true), recta('363,15 373,145 346,132', true)]);
  add('Los brazos son cilindros y las manos, cajas sencillas. Comprueba dónde se apoya cada mano: una junto al ojo y la otra en el cuello.',
      'The arms are cylinders and the hands are simple boxes. Check where each hand rests: one beside the eye and the other on the neck.',
      'Руки — цилиндры, а кисти — простые коробки. Проверьте, где лежит каждая кисть: одна рядом с глазом, другая на шее.',
      [recta('205,655 268,630 337,790 337,892 262,800', true), recta('110,480 220,480 268,630 205,655 115,555', true),
       recta('250,940 372,1003 361,1083 250,1062', true), recta('140,925 250,940 250,1062 140,1035', true)]);
  add('Divide las manos en dedos con rectas y marca los nudillos con un arco. Fíjate en que cada dedo tiene un largo distinto.',
      'Divide the hands into fingers with straight lines and mark the knuckles with an arc. Notice that each finger has a different length.',
      'Разделите кисти на пальцы прямыми линиями и отметьте костяшки дугой. Обратите внимание: все пальцы разной длины.',
      [recta('134,415 122,490 138,570'), recta('160,412 150,490 160,575'), recta('188,433 178,500 188,570'), recta('213,464 211,520 222,560'), curva('112,490 150,488 180,500 222,520'),
       recta('146,917 200,933 270,965'), recta('121,957 185,965 262,985'), recta('128,991 190,1003 262,1015'), recta('154,1030 205,1043 262,1048'), curva('200,930 184,965 187,1003 206,1045')]);

  // ---- 3. Partes importantes ----
  add('Empiezan las partes importantes, ya en negro. Dibuja el perfil del dragón de arriba abajo, con sus púas pequeñas, hasta la punta del pico.',
      'Now the important parts, in black. Draw the dragon’s profile from top to bottom, with its small spikes, down to the tip of the beak.',
      'Начинаются важные части, уже чёрным. Проведите профиль дракона сверху вниз, с маленькими шипами, до кончика клюва.',
      lineas('perfil'), ['guide']);
  add('La boca del dragón: una línea ondulada con un pequeño diente. Debajo, la mandíbula, que se une al pico.',
      'The dragon’s mouth: a wavy line with a small tooth. Below it, the jaw, which joins the beak.',
      'Пасть дракона: волнистая линия с маленьким зубом. Ниже — челюсть, которая соединяется с клювом.',
      lineas('boca_d'));
  add('El ojo del dragón: forma de almendra, el iris redondo y un párpado grueso por debajo. Es el centro de atención del dibujo.',
      'The dragon’s eye: an almond shape, the round iris and a thick lower eyelid. It is the focal point of the drawing.',
      'Глаз дракона: миндалевидная форма, круглая радужка и толстое нижнее веко. Это главный акцент рисунка.',
      lineas('ojo_d'));
  add('La ceja está formada por cinco placas en fila, como hojas. La línea sigue desde la última placa hasta la nariz.',
      'The brow is made of five plates in a row, like leaves. The line continues from the last plate to the nose.',
      'Бровь состоит из пяти пластин в ряд, похожих на листья. Линия идёт от последней пластины к носу.',
      lineas('ceja_d'));
  add('Repasa los cuernos sobre los triángulos, con curvas suaves. Después, el contorno irregular del lomo, detrás.',
      'Go over the horns on top of the triangles, with smooth curves. Then the jagged outline of the back, behind them.',
      'Обведите рога поверх треугольников плавными кривыми. Затем — неровный контур спины позади.',
      lineas('cuernos dorso'));
  add('La cara de la mujer: la frente y el puente de la nariz se esconden detrás del dragón, la punta de la nariz asoma y la mandíbula sube en una curva limpia hasta la oreja.',
      'The woman’s face: the forehead and the bridge of the nose hide behind the dragon, the tip of the nose peeks out and the jaw rises in a clean curve to the ear.',
      'Лицо женщины: лоб и переносица скрываются за драконом, кончик носа выглядывает, а челюсть чистой дугой поднимается к уху.',
      lineas('cara'));
  add('El ojo está cerrado: el párpado es una curva que cuelga, fina junto a la nariz y gruesa hacia fuera. Las pestañas salen de ella y se alargan en el extremo. Encima, el pliegue del párpado, muy fino, y la ceja, un arco suave que se afina. El otro ojo no se dibuja: lo tapa la piel del dragón.',
      'The eye is closed: the lid is a hanging curve, thin near the nose and thick toward the outside. The lashes grow from it and get longer at the outer end. Above it, the very fine crease of the eyelid and the eyebrow, a soft arc that tapers. Don’t draw the other eye: the dragon’s skin covers it.',
      'Глаз закрыт: веко — провисающая дуга, тонкая у носа и толстая к внешнему краю. Ресницы растут из неё и удлиняются к концу. Выше — очень тонкая складка века и бровь, мягкая дуга, которая постепенно утончается. Второй глаз не рисуйте: его закрывает кожа дракона.',
      pluma('pestanas parpado ceja'));
  add('La nariz es pequeña: basta con el orificio y una aleta muy suave. En la boca, dibuja primero la línea entre los labios y sube la comisura: es una sonrisa tranquila. Los labios quedan blancos, y el de abajo, abierto hacia la comisura.',
      'The nose is small: the nostril and a very soft wing are enough. For the mouth, draw the line between the lips first and raise the corner: it is a calm smile. Leave the lips white, and the lower one open toward the corner.',
      'Нос маленький: достаточно ноздри и очень мягкого крыла. Для рта сначала проведите линию между губами и поднимите уголок: это спокойная улыбка. Губы оставьте белыми, а нижнюю — незамкнутой у уголка.',
      pluma('nariz boca'));
  add('El contorno del pelo cubre la cabeza y cae detrás del hombro. Un mechón cruza la frente y deja ver la oreja.',
      'The outline of the hair covers the head and falls behind the shoulder. A lock crosses the forehead and leaves the ear visible.',
      'Контур волос покрывает голову и падает за плечо. Прядь пересекает лоб и оставляет ухо открытым.',
      lineas('pelo oreja'));
  add('La mano de arriba: sigue la caja y las rectas de los dedos, y redondea las puntas. El brazo baja hasta la manga.',
      'The upper hand: follow the box and the straight lines of the fingers, and round off the tips. The arm goes down into the sleeve.',
      'Верхняя кисть: следуйте коробке и прямым линиям пальцев, скруглите кончики. Рука спускается к рукаву.',
      lineas('mano1'));
  add('El cuello, el hombro y el escote. El borde del vestido es una curva larga que sale de detrás del pico.',
      'The neck, the shoulder and the neckline. The edge of the dress is one long curve that comes out from behind the beak.',
      'Шея, плечо и вырез. Край платья — длинная дуга, выходящая из-за клюва.',
      lineas('cuello escote'));
  add('La manga grande y la mano de abajo, abierta sobre el cuello del dragón. El puño de la manga tapa la muñeca.',
      'The big sleeve and the lower hand, open on the dragon’s neck. The cuff of the sleeve covers the wrist.',
      'Большой рукав и нижняя кисть, раскрытая на шее дракона. Манжета рукава закрывает запястье.',
      lineas('manga mano2'));
  add('Cierra la figura con el contorno del torso y la otra manga, que cuelga detrás del brazo.',
      'Close the figure with the outline of the torso and the other sleeve, which hangs behind the arm.',
      'Завершите фигуру контуром туловища и вторым рукавом, который свисает за рукой.',
      lineas('busto manga2'));

  // ---- 4. Detalles ----
  add('Pasamos a los detalles. La cresta lateral del dragón: curvas hondas que terminan en puntas, como el borde de un ala.',
      'On to the details. The dragon’s side crest: deep curves that end in points, like the edge of a wing.',
      'Переходим к деталям. Боковой гребень дракона: глубокие дуги с острыми концами, как край крыла.',
      lineas('gola'));
  add('Las púas de la cabeza. Cada una es un triángulo curvo; todas apuntan hacia arriba y a la izquierda, pero no hay dos iguales.',
      'The spikes on the head. Each one is a curved triangle; they all point up and to the left, but no two are the same.',
      'Шипы на голове. Каждый — изогнутый треугольник; все направлены вверх и влево, но двух одинаковых нет.',
      lineas('puas'));
  add('La nariz del dragón, con su borde grueso, y las líneas del pico, que bajan juntas hasta la punta.',
      'The dragon’s nostril, with its thick rim, and the lines of the beak, which run down together to the tip.',
      'Ноздря дракона с толстым краем и линии клюва, которые вместе спускаются к кончику.',
      lineas('pico'));
  add('Debajo del ojo hay una piel arrugada: líneas finas que salen del párpado como un abanico.',
      'Below the eye there is wrinkled skin: fine lines that spread from the eyelid like a fan.',
      'Под глазом — морщинистая кожа: тонкие линии расходятся от века веером.',
      lineas('flecos', 3500));
  add('Las escamas del hocico: polígonos de esquinas redondeadas, muy juntos y sin tocarse. Empieza por arriba y avanza hacia el pico.',
      'The scales on the snout: polygons with rounded corners, close together but not touching. Start at the top and work toward the beak.',
      'Чешуя на морде: многоугольники со скруглёнными углами, близко друг к другу, но не касаясь. Начните сверху и двигайтесь к клюву.',
      lineas('escamas_a', 8000));
  add('Las escamas de la mandíbula, de la misma manera. No hace falta que copies cada una: importa que llenen bien el espacio.',
      'The scales on the jaw, in the same way. You don’t need to copy each one: what matters is that they fill the space well.',
      'Чешуя на челюсти — так же. Не нужно копировать каждую: важно, чтобы они хорошо заполняли место.',
      lineas('escamas_b', 4000));
  add('El cuello se cubre de placas en punta, en filas, como tejas. Las que están más arriba tapan el comienzo de las de abajo.',
      'The neck is covered with pointed plates in rows, like roof tiles. The ones higher up cover the start of the ones below.',
      'Шея покрыта рядами заострённых пластин, как черепицей. Верхние закрывают начало нижних.',
      lineas('plumas', 8000));
  add('Las vetas de los cuernos: líneas largas que siguen la curva desde la base hasta la punta.',
      'The grain of the horns: long lines that follow the curve from base to tip.',
      'Бороздки на рогах: длинные линии, которые следуют изгибу от основания к кончику.',
      lineas('vetas'));
  add('Los mechones del pelo. Todas las líneas nacen arriba, en la raya, rodean la oreja y caen en ondas sobre el hombro.',
      'The locks of hair. All the lines start at the top, at the parting, go around the ear and fall in waves over the shoulder.',
      'Пряди волос. Все линии начинаются вверху, у пробора, огибают ухо и волнами спадают на плечо.',
      lineas('mechones', 7000));
  add('Las uñas, los pliegues de los dedos y los nudillos. Son líneas muy cortas: si pones demasiadas, las manos envejecen.',
      'The nails, the creases of the fingers and the knuckles. They are very short lines: if you add too many, the hands look old.',
      'Ногти, складки на пальцах и костяшки. Это очень короткие линии: если их слишком много, руки выглядят старыми.',
      lineas('manosdet'));
  add('Los pliegues de la tela. En la manga son curvas que cuelgan del hombro, como hamacas.',
      'The folds of the fabric. On the sleeve they are curves that hang from the shoulder, like hammocks.',
      'Складки ткани. На рукаве это дуги, свисающие с плеча, как гамаки.',
      lineas('pliegues', 7000));
  add('El bordado: espirales que alternan su dirección y hojitas entre ellas, en el escote y en los dos puños.',
      'The embroidery: spirals that alternate direction with little leaves between them, on the neckline and on both cuffs.',
      'Вышивка: спирали, меняющие направление, и листочки между ними — на вырезе и на обеих манжетах.',
      lineas('encaje', 8000));

  // ---- 5. Relleno ----
  add('Por último, el relleno. Primero los negros pequeños: la pupila vertical, el párpado, la nariz y la sombra de la boca del dragón.',
      'Finally, the fill. First the small blacks: the vertical pupil, the eyelid, the nostril and the shadow of the dragon’s mouth.',
      'Наконец — заливка. Сначала маленькие чёрные пятна: вертикальный зрачок, веко, ноздря и тень в пасти дракона.',
      negro('pupila fosaF sombraBoca'));
  add('Los negros grandes: el pelo detrás de la barbilla y el hueco entre los cuerpos. Hacen que la cara y el pico salgan hacia delante.',
      'The large blacks: the hair behind the chin and the gap between the bodies. They bring the face and the beak forward.',
      'Большие чёрные пятна: волосы за подбородком и промежуток между фигурами. Они выдвигают лицо и клюв вперёд.',
      negro('negroPelo negroHueco'));
  add('Oscurece el pelo con líneas más finas entre los mechones y deja una franja clara arriba: es el brillo.',
      'Darken the hair with finer lines between the locks and leave a light band at the top: that is the shine.',
      'Затемните волосы более тонкими линиями между прядями и оставьте вверху светлую полосу — это блик.',
      lineas('pelo_f', 6000));
  add('Unas rayas cortas dentro de cada púa y de cada placa del cuello les dan volumen, sin manchar.',
      'A few short lines inside each spike and each neck plate give them volume without smudging.',
      'Несколько коротких штрихов внутри каждого шипа и каждой пластины шеи придают им объём без грязи.',
      lineas('puas_f gola_f plumas_f', 8000));
  add('El vestido se llena con líneas paralelas, todas en la misma dirección. En la parte de abajo ponlas más juntas y quedará más oscuro.',
      'Fill the dress with parallel lines, all in the same direction. Place them closer together in the lower part and it will look darker.',
      'Платье заполняется параллельными линиями в одном направлении. Внизу проводите их чаще — там станет темнее.',
      lineas('rayado_v rayado_v2', 7000));
  add('La sombra de los pliegues de la manga, con rayas cortas bajo cada curva. Después, unas pocas muy finas en el cuello, debajo de la oreja.',
      'The shadow of the sleeve folds, with short lines under each curve. Then just a few very fine ones on the neck, below the ear.',
      'Тень складок рукава — короткие штрихи под каждой дугой. Затем несколько очень тонких на шее, под ухом.',
      lineas('rayado_m rayado_c', 8000));
  add('Repasa en negro el rectángulo del principio y mira el dibujo de lejos: la cara clara de la mujer debe destacar junto a las escamas. ¡Fírmalo!',
      'Go over the first rectangle in black and look at the drawing from a distance: the woman’s light face should stand out beside the scales. Sign it!',
      'Обведите чёрным первый прямоугольник и посмотрите на рисунок издалека: светлое лицо женщины должно выделяться рядом с чешуёй. Подпишите его!',
      [poly(xy('1,1 852,1 852,1118 1,1118'), true, { width: 2 })]);

  window.LESSONS.push({
    id: 'mujer-dragon', module: 'retrato', level: 'avanzado',
    title: { es: 'Mujer con dragón', en: 'Woman with a dragon', ru: 'Женщина с драконом' },
    intro: {
      es: 'Una mujer abraza a un dragón con los ojos cerrados. El dibujo es solo línea, en blanco y negro. Vas a construirlo en cinco etapas: formas, geometría, partes importantes, detalles y relleno. Necesitas un lápiz rojo para el esquema y un rotulador negro fino.',
      en: 'A woman hugs a dragon with her eyes closed. The drawing is pure line, in black and white. You will build it in five stages: shapes, geometry, important parts, details and fill. You need a red pencil for the sketch and a fine black pen.',
      ru: 'Женщина с закрытыми глазами обнимает дракона. Рисунок чисто линейный, чёрно-белый. Вы построите его в пять этапов: формы, геометрия, важные части, детали и заливка. Понадобятся красный карандаш для схемы и тонкий чёрный линер.'
    },
    reference: 'img/mujer-dragon.webp',
    referenceText: { es: 'Ver el dibujo terminado', en: 'See the finished drawing', ru: 'Открыть готовый рисунок' },
    steps
  });
}());
