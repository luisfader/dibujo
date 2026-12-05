/* Luis Fader Arte — El zorro (lección a color).
   Primero se construye con formas simples; después el dibujo a color (img/zorro.webp)
   aparece por zonas, como si se pintara con lápices de colores. Lienzo 800 × 600. */
(function () {
  const { path, line, poly, circle, circleD, ellipse, fill } = window.G;
  const src = 'img/zorro.webp';
  const ink = { src, x: 128, y: 20, width: 543, height: 560, color: true };
  const g = o => Object.assign({ kind: 'guide' }, o);
  // trazo que "pinta" (revela) el dibujo a color
  const tr = (d, width, dur) => path(d, { kind: 'trace', width, dur: dur || 520, lag: (dur || 520) * 0.7 });
  // barrido horizontal en zigzag para rellenar una zona: filas [y, x0, x1]
  const sweep = (rows, width = 32, dur = 360) => rows.map(([y, x0, x1], i) =>
    tr(i % 2 ? `M${x1} ${y} L${x0} ${y}` : `M${x0} ${y} L${x1} ${y}`, width, dur));

  window.LESSONS.push({
    id: 'zorro', module: 'color',
    title: { es: 'El zorro de fuego', ru: 'Огненный лисёнок' },
    intro: {
      es: 'Un zorrito sentado, con una cola enorme que parece una llama. Primero lo construiremos con formas simples: círculo, triángulos, óvalos y una gran curva en S. Después lo colorearemos por zonas. Necesitas un lápiz HB, una goma y lápices de colores: amarillo, naranja, rojo anaranjado, marrón, crema, negro y rosa.',
      ru: 'Лисёнок сидит, а его огромный хвост похож на язык пламени. Сначала построим его из простых фигур: круга, треугольников, овалов и большой S-образной кривой. Затем раскрасим по частям. Понадобятся карандаш HB, ластик и цветные карандаши: жёлтый, оранжевый, красно-оранжевый, коричневый, кремовый, чёрный и розовый.'
    },
    reference: src,
    ink,
    steps: [
      { t: { es: 'La cabeza es un círculo, arriba y a la derecha del centro de la hoja. Traza una línea horizontal para los ojos y una vertical, apenas inclinada, para el centro de la cara.',
             ru: 'Голова — круг вверху, правее центра листа. Проведите горизонтальную линию для глаз и вертикальную, чуть наклонную, — для середины морды.' },
        draw: [circle(497, 268, 84, g()), line(408, 258, 588, 255, g()), line(497, 180, 505, 350, g())] },
      { t: { es: 'Las orejas son dos triángulos grandes y puntiagudos. Nacen en la parte de arriba del círculo y se abren hacia afuera, como una V.',
             ru: 'Уши — два больших острых треугольника. Они начинаются в верхней части круга и расходятся в стороны, как буква V.' },
        draw: [poly([[352, 118], [452, 188], [398, 250]], true, g()), poly([[598, 115], [548, 192], [614, 238]], true, g())] },
      { t: { es: 'El cuerpo: un óvalo debajo de la cabeza para el pecho y un círculo a la izquierda para el muslo del zorro sentado.',
             ru: 'Туловище: овал под головой — это грудь, и круг слева — бедро сидящего лисёнка.' },
        draw: [ellipse(478, 432, 92, 102, g()), circle(362, 488, 80, g())] },
      { t: { es: 'Las patas delanteras son dos líneas rectas que bajan del pecho. Al final de cada una, y debajo del muslo, dibuja un óvalo achatado para cada pie.',
             ru: 'Передние лапы — две прямые линии, идущие вниз от груди. На конце каждой и под бедром нарисуйте сплющенный овал для каждой ступни.' },
        draw: [line(452, 478, 446, 558, g()), line(514, 470, 520, 552, g()),
               ellipse(440, 562, 32, 13, g()), ellipse(526, 557, 30, 12, g()), ellipse(372, 553, 42, 14, g())] },
      { t: { es: 'La cola es lo más importante: una gran curva en S que sale de detrás del muslo, sube por la izquierda y se dobla arriba, sobre la cabeza.',
             ru: 'Хвост — самое главное: большая S-образная кривая выходит из-за бедра, поднимается слева и изгибается вверху над головой.' },
        draw: [path('M335 505 C195 450 190 235 268 132 C318 68 420 44 502 72', g())] },
      { t: { es: 'Alrededor de esa curva dibuja la forma de la cola, ancha abajo y fina en la punta, como una llama. Termina el borde de abajo en mechones sueltos.',
             ru: 'Вокруг этой кривой нарисуйте форму хвоста — широкую внизу и тонкую на кончике, как язык пламени. Нижний край закончите свободными прядями.' },
        draw: [path('M300 530 C185 525 150 410 190 300 C220 200 280 100 370 55 C430 30 495 50 522 82 C445 62 372 92 342 162 C312 242 332 335 385 420', g())] },

      { t: { es: 'Empezamos con el color por las orejas: el borde naranja con una línea marrón por fuera y el interior crema.',
             ru: 'Начинаем раскрашивать с ушей: оранжевый край с коричневой линией снаружи и кремовая середина.' },
        draw: [tr('M352 120 L396 246', 34), tr('M354 121 L450 187', 34), tr('M372 150 L420 222', 52),
               tr('M598 116 L612 236', 34), tr('M598 116 L550 192', 34), tr('M592 148 L580 222', 52)] },
      { t: { es: 'Los ojos: dos círculos grandes sobre la línea de los ojos. Pinta el iris amarillo, la pupila negra y deja sin pintar un punto blanco de brillo.',
             ru: 'Глаза: два больших круга на линии глаз. Раскрасьте радужку жёлтым, зрачок — чёрным и оставьте белую точку блика.' },
        draw: [path(circleD(457, 258, 11), { kind: 'trace', width: 28, dur: 700 }), path(circleD(544, 256, 11), { kind: 'trace', width: 28, dur: 700 })] },
      { t: { es: 'La nariz es un triangulito negro con la punta hacia abajo, sobre la línea del centro. Debajo, una sonrisa y la lengua rosa.',
             ru: 'Нос — маленький чёрный треугольник остриём вниз на средней линии. Под ним — улыбка и розовый язычок.' },
        draw: [tr('M494 283 L522 283', 20, 400), tr('M478 299 Q505 322 534 299', 18, 600), tr('M506 304 L507 326', 24, 400)] },
      { t: { es: 'La cabeza: naranja arriba y en la frente, con tres mechones de punta. Las mejillas y el hocico, crema, con pelitos que salen hacia los lados.',
             ru: 'Голова: сверху и на лбу оранжевая, с тремя острыми хохолками. Щёки и мордочка кремовые, с шерстинками, торчащими в стороны.' },
        draw: [tr('M492 146 L500 205', 24), tr('M520 148 L518 205', 24), tr('M542 156 L534 205', 24),
               ...sweep([[200, 425, 580], [225, 405, 600], [250, 392, 612], [275, 378, 628], [300, 382, 624], [325, 392, 608], [345, 418, 584]], 32, 380)] },
      { t: { es: 'El pecho es un babero de pelo crema que baja en punta entre las patas. Haz el borde con trazos cortos en zigzag, como pelo esponjoso.',
             ru: 'Грудь — кремовый «нагрудник» из шерсти, который острием спускается между лапами. Край сделайте короткими штрихами зигзагом, как пушистую шерсть.' },
        draw: sweep([[355, 395, 600], [380, 402, 592], [405, 420, 584], [430, 440, 572], [455, 452, 558], [480, 462, 548], [505, 470, 532]], 30, 340) },
      { t: { es: 'El cuerpo y el muslo, naranja. Usa el rojo anaranjado en el borde del muslo para que parezca redondo.',
             ru: 'Туловище и бедро — оранжевые. Краем красно-оранжевого обведите бедро, чтобы оно казалось круглым.' },
        draw: [tr('M398 372 L402 520', 44), tr('M560 395 L556 470', 30),
               ...sweep([[412, 292, 452], [440, 276, 446], [468, 270, 470], [496, 268, 472], [524, 280, 462], [550, 302, 440]], 32, 360)] },
      { t: { es: 'Las patas y los pies son marrones, más oscuros abajo. Marca los dedos con tres rayitas en cada pie.',
             ru: 'Лапы и ступни коричневые, внизу темнее. Отметьте пальцы тремя чёрточками на каждой ступне.' },
        draw: [tr('M452 480 L446 568', 46), tr('M514 470 L520 562', 46), tr('M408 562 L474 568', 30), tr('M498 560 L556 558', 30), tr('M326 548 L424 560', 36)] },
      { t: { es: 'La cola: amarillo en la mayor parte y naranja cerca del cuerpo y en la base. Pinta con trazos largos que sigan la curva en S, de la base hacia la punta.',
             ru: 'Хвост: в основном жёлтый, а у туловища и у основания — оранжевый. Ведите длинные штрихи по S-образной кривой, от основания к кончику.' },
        draw: [tr('M335 520 C210 470 200 300 250 180 C280 100 380 40 505 76', 74, 1700),
               tr('M262 525 C180 470 168 335 200 250', 62, 1100), tr('M370 470 C300 380 298 250 332 150', 64, 1100),
               tr('M300 480 C252 390 244 270 282 165', 70, 1100), tr('M395 420 C352 330 345 220 365 140', 50, 900),
               tr('M175 490 L165 385', 40, 600), tr('M150 445 L198 525', 40, 600), tr('M335 118 C385 70 452 56 492 76', 40, 800),
               tr('M380 405 C362 320 362 240 392 175', 52, 900), tr('M410 330 L395 230', 40, 600)] },
      { t: { es: 'Las chispas: pequeñas llamitas amarillas alrededor del zorro, como si la cola echara fuego. Al final borra las líneas guía.',
             ru: 'Искорки: маленькие жёлтые язычки пламени вокруг лисёнка, будто хвост рассыпает огонь. В конце сотрите направляющие линии.' },
        erase: ['guide'],
        draw: [fill('M0 0 L800 0 L800 600 L0 600 Z', { kind: 'trace', dur: 900 })] },
      { t: { es: '¡Listo! Compara tu dibujo con el modelo: la cola debe ser más grande que el cuerpo y los ojos, grandes y brillantes. Firma tu dibujo.',
             ru: 'Готово! Сравните свой рисунок с образцом: хвост должен быть больше туловища, а глаза — большими и блестящими. Подпишите рисунок.' },
        draw: [] }
    ]
  });
})();
