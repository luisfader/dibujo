/* Luis Fader Arte — El pingüino, y el módulo 08: Animales.
   Curvas en las coordenadas del dibujo original (1030 × 1030). La foto cortaba la
   punta del pico y los dedos del pie derecho: aquí están completos. */
(function () {
  const { path, smoothD, fill } = window.G;
  const scale = .52, X = x => 106 + scale * x, Y = y => 28 + scale * y;
  const pts = s => s.split(' ').map(p => p.split(',').map(Number)).map(([x, y]) => [X(x), Y(y)]);
  // Varias curvas suaves seguidas, con esquina entre una y otra.
  const D = (...cs) => cs.map(c => smoothD(typeof c === 'string' ? pts(c) : c)).join(' ');
  const joined = (...cs) => D(...cs).replace(/ M/g, ' L');
  const closed = (...cs) => joined(...cs) + ' Z';
  const step = (es, en, ru, draw, erase) => ({ t: { es, en, ru }, draw, erase });
  const guide = (s, id, cerrada) => path(smoothD(pts(s), cerrada), { kind: 'guide', id });
  const recta = (s, id) => path('M' + pts(s).map(p => p.map(v => v.toFixed(1)).join(' ')).join(' L'), { kind: 'guide', id });
  const pen = (w, ...cs) => path(joined(...cs), { width: w });
  const thin = (w, ...cs) => path(joined(...cs), { width: w, tip: false, dur: 420 });
  const black = (...cs) => fill(closed(...cs), { dur: 700, lag: 450 });

  // Punto a la fracción t (0–1) de una línea quebrada.
  const at = (p, t) => {
    const len = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1]));
    let d = t * len.reduce((a, b) => a + b, 0), i = 0;
    while (i < len.length - 1 && d > len[i]) d -= len[i++];
    const k = Math.min(1, d / len[i]);
    return [p[i][0] + (p[i + 1][0] - p[i][0]) * k, p[i][1] + (p[i + 1][1] - p[i][1]) * k];
  };
  const mix = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  const stroke = (p, width, dur, lag) => path(smoothD(p), { width, dur, lag, tip: false });
  // Relleno a lo largo: n líneas que pasan poco a poco del borde A al borde B.
  const along = (a, b, n, width) => {
    const A = pts(a), B = pts(b);
    return Array.from({ length: n }, (_, i) => {
      const line = Array.from({ length: 13 }, (_, j) => mix(at(A, j / 12), at(B, j / 12), (i + .5) / n));
      return stroke(i % 2 ? line.reverse() : line, width, 420, 130);
    });
  };
  // Rayado a lo ancho: n líneas que van del borde A al borde B; largo = parte que recorren.
  const across = (a, b, n, width, largo = () => 1) => {
    const A = pts(a), B = pts(b);
    return Array.from({ length: n }, (_, i) => {
      const t = (i + .5) / n, p = at(A, t), q = at(B, t);
      return stroke([p, mix(p, q, largo(i))], width, 240, 70);
    });
  };

  // Contornos
  const beakTop = '212,-21 232,-15 255,-5 285,2 312,4';
  const beakLow = '212,-21 217,0 224,20 233,42 250,64';
  const crown = '312,4 332,1 352,5 376,20 400,46 420,72 430,96';
  const nape = '430,96 440,130 450,168 462,210 480,250 500,287 520,314';
  const throat = '250,64 264,92 272,118 275,150 271,190 268,235 264,262 250,284 235,303';
  const wingLOut = '235,303 200,345 170,385 142,440 121,492 112,560 112,630 116,680 120,711';
  const wingLTip = '120,711 131,708 141,696';
  const wingLIn = '141,696 148,640 168,590 195,540 222,498 254,460';
  const wingROut = '520,314 550,350 590,405 625,460 660,515 685,560 702,610 713,660 723,700 741,748';
  const wingRTip = '741,748 740,763 727,771';
  const wingRIn = '727,771 697,722 650,664 605,602 567,540';
  const sideL = '224,497 219,535 218,580 225,660 238,740 256,790 287,831';
  const base = '287,831 325,853 365,862 430,867 497,874';
  const sideR = '567,524 564,600 563,700 563,800 560,850 558,900';
  const hipR = '497,874 512,886 520,903';
  const legLa = '287,831 298,870 302,905 308,930', legLb = '340,858 340,890 346,930 351,968';
  const legRa = '520,903 521,930 524,962', legRb = '558,900 560,930 565,965 572,1000 573,1030';
  const footL = ['308,930 270,942 235,955 210,970 196,986', '196,986 212,987 228,982 242,975',
    '242,975 224,989 212,1003', '212,1003 240,1005 265,1000 288,991',
    '288,991 276,1005 270,1019', '270,1019 292,1018 314,1004 335,985 351,968'];
  const footR = ['524,962 495,978 465,996 438,1022', '438,1022 458,1029 478,1027 496,1019',
    '496,1019 480,1034 468,1051', '468,1051 490,1053 512,1046 531,1035',
    '531,1035 520,1050 514,1067', '514,1067 537,1068 558,1054 573,1030'];
  const spurL = '351,960 361,965 371,964 351,973', spurR = '572,1008 584,995 601,987 594,1002 573,1016';

  // Cara y manchas
  const face = '297,20 304,38 309,60 314,80 321,97';
  const mask = '297,20 322,19 345,22 366,35 380,52 386,68 382,84 375,100';
  const eye = ['330,38 345,37 360,54 369,75', '369,75 350,63 331,59', '331,59 330,38'];
  const mouth = '236,20 262,36 280,50 296,66';
  const jaw = '250,54 266,66 293,80 321,97';
  const backIn = '375,100 390,125 405,155 430,200 448,240 458,285 461,340 470,378 482,412 498,447 525,482 567,524';
  const wingRBlack = '567,524 605,580 650,634 690,690 727,768';
  const throatIn = '321,97 321,125 325,150 324,172 312,192';
  const collar = '312,192 340,195 370,199 428,200';
  const bibL = '312,192 324,225 314,262 298,300 304,345 280,378 254,410 254,460 276,503 296,545 291,590 300,645 326,692';
  const bibLow = '326,692 365,718 415,731 455,725 478,695';
  const bibR = '478,695 490,640 491,570 491,510 498,447';

  const L = {
    formas: [
      step('Traza una línea vertical un poco inclinada. Es el eje del pingüino: marca arriba el pico y abajo los pies, para que quepa entero en la hoja.',
        'Draw a slightly tilted vertical line. It is the penguin’s axis: mark the beak at the top and the feet at the bottom, so the whole figure fits on the sheet.',
        'Проведите чуть наклонную вертикальную линию. Это ось пингвина: отметьте вверху клюв, а внизу лапы, чтобы вся фигура поместилась на листе.',
        [recta('322,-25 425,1068', 'eje'), recta('190,-25 455,-25', 'eje'), recta('190,1068 620,1068', 'eje')]),
      step('Dibuja un óvalo grande y alto para el cuerpo. Ocupa más o menos la mitad de la altura.',
        'Draw a large, tall oval for the body. It takes up more or less half of the height.',
        'Нарисуйте большой высокий овал туловища. Он занимает примерно половину высоты.',
        [guide('391,280 500,340 562,480 572,620 545,770 480,850 391,872 302,850 237,770 212,620 222,480 282,340', 'cuerpo', true)]),
      step('Añade un círculo pequeño para la cabeza. Deja un hueco entre los dos: ahí irá el cuello.',
        'Add a small circle for the head. Leave a gap between the two shapes: the neck goes there.',
        'Добавьте небольшой круг головы. Оставьте промежуток между формами: там будет шея.',
        [guide('352,2 391,18 407,57 391,96 352,112 313,96 297,57 313,18', 'cabeza', true)])
    ],
    geometria: [
      step('Completa con geometría: un triángulo para el pico, que apunta hacia arriba a la izquierda, y dos líneas para el cuello, que se abren hacia los hombros.',
        'Complete it with geometry: a triangle for the beak, pointing up to the left, and two lines for the neck, opening out toward the shoulders.',
        'Дополните геометрией: треугольник клюва, направленный вверх и влево, и две линии шеи, расходящиеся к плечам.',
        [recta('305,14 212,-21 262,86 318,104', 'cabeza'), recta('274,100 268,240 232,310', 'cuello'), recta('408,60 462,210 520,314', 'cuello')]),
      step('Las alas son dos rombos muy alargados. El de la derecha se separa más del cuerpo y baja un poco más.',
        'The wings are two very elongated diamonds. The one on the right stands farther from the body and reaches a little lower.',
        'Крылья — это два сильно вытянутых ромба. Правое сильнее отходит от туловища и опускается чуть ниже.',
        [recta('235,303 112,540 122,711 250,470 235,303', 'alas'), recta('520,314 690,560 738,768 560,530 520,314', 'alas')]),
      step('Para las patas, dibuja dos tubos cortos. Debajo de cada uno, pon un rombo inclinado para el pie.',
        'For the legs, draw two short tubes. Under each one, place a slanted diamond for the foot.',
        'Для ног нарисуйте две короткие трубочки. Под каждой нарисуйте наклонный ромб — это лапа.',
        [recta('290,840 306,932 349,962 340,858', 'patas'), recta('306,932 194,988 270,1020 351,966 306,932', 'patas'),
          recta('520,812 523,962 566,962 560,725', 'patas'), recta('545,955 436,1024 514,1068 578,1022 545,955', 'patas')])
    ],
    partes: [
      step('Ahora la línea definitiva. Empieza por el pico: el borde de arriba y el de abajo se juntan en una punta afilada.',
        'Now the final line. Start with the beak: the upper and lower edges meet in a sharp tip.',
        'Теперь окончательная линия. Начните с клюва: верхний и нижний края сходятся в острый кончик.',
        [pen(2.8, beakTop), pen(2.8, beakLow)]),
      step('Redondea la cabeza y baja por la nuca. La línea sigue sin cortes hasta el hombro derecho.',
        'Round off the head and come down the nape. The line runs unbroken to the right shoulder.',
        'Скруглите голову и спуститесь по затылку. Линия идёт без разрывов до правого плеча.',
        [pen(2.8, crown, nape)]),
      step('Dibuja la garganta y el pecho por la izquierda. Baja casi recto y abre la curva al llegar al hombro.',
        'Draw the throat and chest on the left. Come down almost straight and open the curve when you reach the shoulder.',
        'Нарисуйте слева горло и грудь. Ведите линию почти прямо, а у плеча отведите её в сторону.',
        [pen(2.8, throat)], ['cabeza', 'cuello']),
      step('Dibuja el ala izquierda. El borde de fuera es una curva larga; el de dentro vuelve desde la punta hasta el cuerpo.',
        'Draw the left wing. The outer edge is one long curve; the inner edge returns from the tip to the body.',
        'Нарисуйте левое крыло. Внешний край — длинная дуга, внутренний возвращается от кончика к туловищу.',
        [pen(2.8, wingLOut, wingLTip, wingLIn)]),
      step('Dibuja el ala derecha. Es más larga, cae en diagonal y termina en una punta redondeada.',
        'Draw the right wing. It is longer, falls diagonally and ends in a rounded tip.',
        'Нарисуйте правое крыло. Оно длиннее, спускается по диагонали и заканчивается скруглённым кончиком.',
        [pen(2.8, wingROut, wingRTip, wingRIn)], ['alas']),
      step('Cierra el cuerpo: el costado izquierdo, la base casi horizontal y el costado derecho, que baja recto.',
        'Close the body: the left side, the almost horizontal base and the right side, which comes straight down.',
        'Замкните туловище: левый бок, почти горизонтальное основание и правый бок, который идёт прямо вниз.',
        [pen(2.8, sideL, base, hipR), pen(2.8, sideR)], ['cuerpo', 'eje']),
      step('Dibuja la pata izquierda y su pie. Tiene tres dedos, y cada uno acaba en punta.',
        'Draw the left leg and its foot. It has three toes, each ending in a point.',
        'Нарисуйте левую ногу и лапу. На ней три пальца, и каждый заострён.',
        [pen(2.6, legLa), pen(2.6, legLb), pen(2.6, ...footL)]),
      step('Dibuja la pata derecha con sus tres dedos completos. Este pie queda un poco más abajo porque está más cerca.',
        'Draw the right leg with its three complete toes. This foot sits a little lower because it is closer.',
        'Нарисуйте правую ногу со всеми тремя пальцами. Эта лапа чуть ниже, потому что она ближе к нам.',
        [pen(2.6, legRa), pen(2.6, legRb), pen(2.6, ...footR)], ['guide'])
    ],
    detalles: [
      step('Dibuja el ojo. No es redondo: es una forma inclinada que termina en punta por la derecha.',
        'Draw the eye. It is not round: it is a slanted shape that ends in a point on the right.',
        'Нарисуйте глаз. Он не круглый: это наклонная форма, заострённая справа.',
        [pen(1.8, ...eye)]),
      step('Marca la boca y el borde de abajo del pico. Separa el pico de la cara con una curva corta.',
        'Mark the mouth and the lower edge of the beak. Separate the beak from the face with a short curve.',
        'Наметьте рот и нижний край клюва. Отделите клюв от морды короткой дугой.',
        [pen(1.6, mouth), pen(1.6, jaw), pen(1.6, face)]),
      step('Rodea la cara con el borde de la mancha blanca. Sigue bajando por el cuello: es el límite entre el lomo negro y el pecho.',
        'Go around the face with the edge of the white patch. Keep going down the neck: this is the border between the black back and the chest.',
        'Обведите морду краем белого пятна. Продолжайте вниз по шее: это граница между чёрной спиной и грудью.',
        [pen(1.6, mask, backIn)]),
      step('Traza la garganta y la línea del collar. Después, con una línea suelta, marca la zona blanca del pecho y la barriga.',
        'Draw the throat and the collar line. Then, with a loose line, mark the white area of the chest and belly.',
        'Проведите линию горла и воротничка. Затем свободной линией наметьте белую область груди и живота.',
        [pen(1.4, throatIn), pen(1.4, collar), pen(1.1, bibL, bibLow, bibR)]),
      step('Añade el borde claro del ala derecha, los espolones de atrás y las líneas de los dedos.',
        'Add the light edge of the right wing, the spurs at the back and the lines of the toes.',
        'Добавьте светлый край правого крыла, задние пальцы и линии на лапах.',
        [pen(1.5, wingRBlack), thin(1.5, spurL), thin(1.5, spurR),
          thin(1.3, '318,942 285,958 242,975'), thin(1.3, '336,955 315,975 288,991'),
          thin(1.3, '532,972 515,996 496,1019'), thin(1.3, '553,975 545,1005 531,1035')])
    ],
    relleno: [
      step('Empieza el relleno por lo más oscuro: el ojo y el pico. Deja blanca la franja del pico.',
        'Start filling with the darkest parts: the eye and the beak. Leave the stripe on the beak white.',
        'Начните заливку с самого тёмного: глаза и клюва. Полоску на клюве оставьте белой.',
        [black(...eye), black(beakTop, '312,4 297,20', face, '321,97 300,72 296,66', '296,66 280,50 262,36 236,20', '236,20 250,54', '250,54 233,42 224,20 217,0 212,-21'),
          black('250,54 266,66 293,80 321,97', '321,97 308,70 296,66', '296,66 275,64 250,54')]),
      step('Rellena la cabeza y el lomo con líneas largas que siguen la forma. Aprieta el rotulador y junta mucho las líneas.',
        'Fill the head and back with long lines that follow the shape. Press the marker and keep the lines very close together.',
        'Заполните голову и спину длинными линиями по форме. Нажимайте на фломастер и ведите линии почти вплотную.',
        along('302,6 332,3 352,7 376,22 400,48 420,74 430,98 440,132 450,170 462,212 480,252 500,289 520,316',
          '299,18 322,17 345,20 366,33 380,50 387,68 378,100 392,125 407,155 432,200 450,240 460,285 463,335', 9, 4)),
      step('Rellena el ala derecha del hombro a la punta. Deja algún hilo blanco entre las líneas: parecen plumas.',
        'Fill the right wing from shoulder to tip. Leave a few white threads between the lines: they look like feathers.',
        'Заполните правое крыло от плеча к кончику. Оставьте между линиями тонкие белые просветы: они похожи на перья.',
        along('520,316 550,352 590,407 625,462 660,517 684,562 700,612 711,662 720,703 729,757',
          '463,335 471,378 484,412 500,447 527,482 569,524 607,580 652,634 691,690 726,757', 15, 3.3)),
      step('Haz lo mismo con el ala izquierda. Todas las líneas se juntan en la punta.',
        'Do the same with the left wing. All the lines come together at the tip.',
        'Так же заполните левое крыло. Все линии сходятся у кончика.',
        along('237,304 202,346 172,386 144,441 123,493 114,560 114,630 118,680 122,708',
          '268,262 266,330 258,390 252,458 220,498 193,540 166,590 146,640 138,694', 14, 3.3)),
      step('Oscurece las patas y los pies con líneas cortas a lo largo de cada forma. Los dos se apoyan enteros en el suelo.',
        'Darken the legs and feet with short lines along each shape. Both feet rest fully on the ground.',
        'Затемните ноги и лапы короткими линиями вдоль каждой формы. Обе лапы целиком стоят на земле.',
        [along('290,836 300,870 304,905 310,930', '338,860 338,890 344,930 349,960', 7, 3.2),
          along('310,931 270,944 235,957 198,985', '318,942 285,958 242,974 212,984', 3, 3),
          along('320,944 285,960 242,977 214,1001', '336,955 315,975 286,989 240,1003', 4, 3),
          along('337,957 315,977 288,993 272,1016', '349,966 335,983 314,1002 280,1017', 3, 3),
          along('522,904 523,935 528,980', '556,902 558,930 565,985', 6, 3.2),
          along('526,964 495,980 465,998 441,1021', '532,972 515,996 494,1017 458,1027', 4, 3),
          along('533,974 515,998 496,1021 471,1049', '553,975 545,1005 529,1033 490,1051', 4, 3),
          along('554,977 546,1007 531,1037 517,1064', '564,968 570,1000 571,1029 545,1062', 4, 3)]),
      step('Raya la garganta y el costado izquierdo con líneas en diagonal. Son más finas y más separadas que las del lomo.',
        'Hatch the throat and the left side with diagonal lines. They are finer and farther apart than those on the back.',
        'Заштрихуйте горло и левый бок диагональными линиями. Они тоньше и реже, чем на спине.',
        [across('262,88 273,120 275,160 270,200 268,245 267,300 262,350', '321,118 325,150 322,180 316,205 322,235 311,266 299,305 303,345 284,374', 22, 1.3),
          across('228,505 219,560 221,630 230,700 246,768', '256,466 276,503 295,545 291,590 300,645 321,684', 22, 1.3)]),
      step('En la parte baja de la barriga, raya de arriba abajo. Alterna líneas largas y cortas para que parezcan plumas.',
        'On the lower belly, hatch from top to bottom. Alternate long and short lines so they look like feathers.',
        'Внизу живота штрихуйте сверху вниз. Чередуйте длинные и короткие линии, чтобы они напоминали перья.',
        across('256,786 287,826 325,848 365,857 430,862 497,869 520,892', '326,692 345,707 365,718 415,731 455,725 470,705 480,690', 36, 1.3, i => [1, .62, .85, .5][i % 4])),
      step('Termina el costado derecho con diagonales paralelas, bien separadas. El centro de la barriga queda blanco.',
        'Finish the right side with parallel, well-spaced diagonals. The center of the belly stays white.',
        'Завершите правый бок параллельными, широко расставленными диагоналями. Середина живота остаётся белой.',
        across('498,452 491,510 491,570 490,640 486,700 502,770', '558,520 559,590 558,665 557,740 556,820 554,888', 19, 1.3)),
      step('Aléjate y compara: el lomo casi negro, el rayado gris y la barriga blanca. Firma tu dibujo.',
        'Step back and compare: the nearly black back, the gray hatching and the white belly. Sign your drawing.',
        'Отойдите и сравните: почти чёрная спина, серая штриховка и белый живот. Подпишите рисунок.',
        ['683,908 690,952 712,944', '724,910 729,948 738,951 749,935 746,897', '766,899 770,938', '806,886 778,906 806,917 782,944',
          '855,872 856,926', '838,898 850,884 872,873', '856,894 878,889', '881,916 892,861 906,911', '888,894 902,890',
          '918,866 922,910', '916,865 936,872 952,888 940,905 918,915', '960,868 961,914', '960,870 981,853', '960,882 982,876', '960,906 984,896',
          '994,862 994,900', '994,864 1010,846 1018,858 998,880', '998,880 1014,898',
          '838,980 846,968 862,968 856,985 843,1008 868,996', '878,960 874,985 886,998 900,980 892,962 878,960', '910,974 926,950 929,986',
          '940,950 966,936 961,982', '948,966 976,952'].map(s => thin(2.6, s)))
    ]
  };

  window.MODULES.push({
    id: 'animales', n: '08', title: { es: 'Animales', en: 'Animals', ru: 'Животные' },
    desc: { es: 'De las formas simples al animal completo, en blanco y negro.',
            en: 'From simple shapes to the complete animal, in black and white.',
            ru: 'От простых форм к целому животному, в чёрно-белом.' }
  });
  window.LESSONS.push({
    id: 'pinguino', module: 'animales',
    title: { es: 'El pingüino', en: 'The penguin', ru: 'Пингвин' },
    intro: {
      es: 'Dibuja un pingüino de cuerpo entero, del pico a los pies. Primero van las formas y la geometría; después, las partes importantes, los detalles y el relleno. Usa un lápiz rojo para el esquema y un rotulador negro para el resto.',
      en: 'Draw a full-length penguin, from beak to feet. First come the shapes and the geometry; then the important parts, the details and the filling. Use a red pencil for the sketch and a black marker for the rest.',
      ru: 'Нарисуйте пингвина в полный рост, от клюва до лап. Сначала формы и геометрия, затем важные части, детали и заливка. Для схемы возьмите красный карандаш, для остального — чёрный фломастер.'
    },
    steps: [].concat(L.formas, L.geometria, L.partes, L.detalles, L.relleno)
  });
}());
