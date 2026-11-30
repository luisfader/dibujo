/* Montaña y lago — dibujo a lápiz para principiantes. */
(function () {
  const { path, line, poly, polyD, hatch } = window.G;
  const waterline = 326;
  const peak = [337, 109];
  const leftSlope = [[68, 322], [117, 292], [153, 280], [190, 241], [224, 226],
    [253, 191], [273, 185], [300, 144], [314, 137], peak];
  const rightSlope = [peak, [354, 130], [373, 142], [398, 176], [417, 185],
    [439, 213], [462, 220], [504, 262], [529, 269], [574, 306], [606, 323]];
  const ridge = [peak, [341, 145], [327, 173], [353, 192], [346, 217],
    [375, 236], [388, 263], [423, 279], [447, 307], [472, waterline]];
  const snowEdge = [[253, 191], [272, 204], [291, 187], [300, 200],
    [321, 181], [327, 173], [353, 192], [370, 205], [371, 186], [388, 196], [398, 176]];
  const rockShade = polyD([
    ...ridge.slice(3), [606, waterline], ...rightSlope.slice(3).reverse(), ...snowEdge.slice(7, 10).reverse()
  ]);
  const farPeak = [592, 190];
  const farRange = [[508, 263], [535, 236], [561, 225], farPeak,
    [618, 221], [648, 247], [662, 249], [708, 291], [747, 307], [770, waterline]];
  const reflect = ([x, y]) => [x, 2 * waterline - y];
  const reflectedMountain = polyD([
    [68, waterline], ...leftSlope.map(reflect), ...rightSlope.slice(1).map(reflect), [606, waterline]
  ]);
  const reflectedShade = polyD([
    ...ridge.map(reflect), [606, waterline], ...rightSlope.slice(1).reverse().map(reflect)
  ]);

  const trace = (d, width = 1.4, dur = 360) => path(d, { width, dur });
  const marks = (curves, options = {}) => curves.map(d => path(d, { kind: 'hatch', ...options }));
  const ripples = (rows, options = {}) => rows.map(([x, y, length]) =>
    line(x, y, x + length, y, { kind: 'hatch', ...options }));

  function reflectedStrokes(clip, offset, spacing, options, bottom = reflect(peak)[1]) {
    const rows = [];
    for (let y = waterline + offset; y < bottom; y += spacing) {
      // Los cortes desplazados sugieren ondulaciones en el reflejo.
      const row = Math.floor((y - waterline) / spacing);
      const gap = [222, 351, 429, 292, 484][Math.floor(row / 2) % 5];
      rows.push([65, y, gap - 65], [gap + 28, y, 772 - gap - 28]);
    }
    return ripples(rows, { clip, ...options });
  }

  function fir(x, y, height, spread) {
    const point = (dx, dy) => [x + dx * spread, y - dy * height];
    const outline = [[-.93, .09], [-.64, .27], [-.76, .25], [-.37, .52],
      [-.48, .47], [0, 1], [.34, .55], [.24, .57], [.72, .31],
      [.49, .37], [1, .12], [.24, .19]].map(([dx, dy]) => point(dx, dy));
    return [
      poly(outline, false, { width: 1.25, dur: 260 }),
      line(x, y - height * .69, x, y, { kind: 'hatch', dark: true }),
      poly([point(0, .56), point(.36, .28), point(-.18, .36), point(.28, .16), point(-.55, .12)],
        false, { kind: 'hatch' })
    ];
  }

  window.LESSONS.push({
    id: 'montana-y-lago',
    module: 'paisaje',
    title: { es: 'Una montaña y su reflejo en el lago', ru: 'Гора и её отражение в озере' },
    intro: {
      es: 'Pon la hoja en horizontal. Con un lápiz HB, una goma y, si tienes, un 2B, vas a dibujar una montaña nevada junto a un lago. Deja libres los bordes de la hoja y reserva casi la mitad inferior para el agua.',
      ru: 'Положите лист горизонтально. Возьмите карандаш HB, ластик и, если есть, карандаш 2B. Нарисуем заснеженную гору у озера. Оставьте поля по краям листа и отведите под воду почти половину рисунка.'
    },
    steps: [
      {
        t: {
          es: 'Marca con suavidad la altura de la orilla lejana, un poco por debajo del centro. Ubica la cumbre arriba y a la izquierda del centro. La línea vertical te va a ayudar a alinear la cumbre con su reflejo.',
          ru: 'Легко наметьте дальний берег чуть ниже середины листа. Вершину расположите вверху, немного левее центра. Вертикальная линия поможет поместить отражение прямо под вершиной.'
        },
        draw: [
          line(42, waterline, 770, waterline, { kind: 'guide', id: 'shore-guide', dur: 1050 }),
          line(peak[0], 83, peak[0], 555, { kind: 'guide', dur: 860 }),
          line(peak[0] - 13, peak[1], peak[0] + 13, peak[1], { kind: 'guide', dur: 260 })
        ]
      },
      {
        t: {
          es: 'Dibuja la silueta de la montaña en dos trazos largos. Sube desde la izquierda hasta la cumbre y baja por la otra ladera. Alterna escalones cortos con tramos largos para que el perfil parezca rocoso.',
          ru: 'Нарисуйте силуэт горы двумя длинными линиями. Поднимитесь слева к вершине, затем спуститесь по правому склону. Чередуйте короткие уступы и длинные отрезки, чтобы передать скалистый рельеф.'
        },
        draw: [poly(leftSlope, false, { width: 2.15, dur: 1450 }), poly(rightSlope, false, { width: 2.15, dur: 1450 })]
      },
      {
        t: {
          es: 'Agrega una cumbre más baja detrás, a la derecha. Empieza el trazo donde asoma por detrás de la montaña grande. Dibuja esa silueta con menos presión para alejarla.',
          ru: 'Справа добавьте дальнюю вершину пониже. Начните линию там, где склон выглядывает из-за большой горы. Нажимайте на карандаш слабее, чтобы показать расстояние.'
        },
        draw: [poly(farRange, false, { width: 1.35, dur: 1400 }),
          trace('M592 190 L587 225 L607 246 L613 270 L649 301', 1, 680)]
      },
      {
        t: {
          es: 'Desde la cumbre, traza una arista quebrada hacia abajo. La luz llega desde arriba a la izquierda. Deja libre esa cara y agrega unas grietas cortas en la ladera derecha.',
          ru: 'От вершины проведите вниз ломаную линию гребня. Свет падает сверху слева. Оставьте этот склон светлым, а на правом добавьте несколько коротких трещин.'
        },
        draw: [
          poly(ridge, false, { width: 1.9, dur: 1450 }),
          trace('M396 218 L410 235 L416 253 L446 272', 1.35, 480),
          trace('M462 247 L476 268 L496 279 L508 297', 1.2, 435),
          trace('M527 285 L537 298 L562 312', 1.05, 420)
        ]
      },
      {
        t: {
          es: 'Dibuja el borde irregular de la nieve. Haz lenguas de nieve que bajen entre las rocas. Deja el papel en blanco en la parte iluminada de la cumbre.',
          ru: 'Наметьте неровную границу снега. Пусть узкие языки снега спускаются между скалами. На освещённой стороне вершины оставьте белую бумагу.'
        },
        draw: [
          poly(snowEdge.slice(0, 7), false, { width: 1.15, dur: 780 }),
          poly(snowEdge.slice(6), false, { width: 1.15, dur: 530 }),
          trace('M300 200 L287 218 L270 225 M321 181 L314 204 L300 220', .95, 570),
          trace('M274 238 L250 253 L231 259 M217 270 L198 284 L170 300', 1.1, 550)
        ]
      },
      {
        t: {
          es: 'Sombrea la cara derecha con líneas diagonales y paralelas. Acerca los trazos debajo de los salientes. En la montaña del fondo y en la nieve, usa un rayado mucho más suave.',
          ru: 'Заштрихуйте правый склон параллельными диагональными линиями. Под выступами кладите штрихи плотнее. На дальней горе и на снегу штрихуйте гораздо легче.'
        },
        draw: [
          hatch([345, 181, 604, 327], 6, 48, { clip: rockShade }),
          marks(['M363 214 L395 248', 'M363 222 L391 251', 'M370 238 L400 270',
            'M397 263 L425 295', 'M405 266 L438 305', 'M460 276 L494 312',
            'M469 278 L499 311', 'M477 283 L503 311', 'M529 292 L552 318'], { dark: true }),
          hatch([588, 195, 766, 326], 8, 49, {
            clip: polyD([...farRange.slice(3), [663, waterline], [649, 301], [613, 270], [607, 246], [587, 225]]),
            light: true
          }),
          marks(['M348 151 L358 169', 'M348 159 L365 184', 'M344 167 L359 186',
            'M370 170 L382 187', 'M313 163 L304 179', 'M308 164 L299 182',
            'M313 222 L294 244 L280 249', 'M307 237 L287 258', 'M283 261 L269 275',
            'M246 290 L229 298 L203 300', 'M235 299 L218 307', 'M344 251 L332 267 L313 275',
            'M347 264 L330 279', 'M363 281 L348 292 L326 298', 'M373 291 L357 307',
            'M294 306 L278 312 L258 312', 'M152 299 L131 313'], { light: true })
        ]
      },
      {
        t: {
          es: 'Afirma la orilla lejana con tramos casi horizontales y deja pequeños claros entre ellos. Suma unos pinos pequeños a ambos lados. Conserva por ahora la guía vertical para el reflejo.',
          ru: 'Уточните дальний берег почти горизонтальными отрезками с небольшими просветами. По краям добавьте маленькие ели. Вертикальную направляющую пока оставьте для отражения.'
        },
        erase: ['shore-guide'],
        draw: [
          trace('M41 324 Q70 322 104 325 T171 326 Q204 324 239 326', 1.55, 690),
          trace('M254 326 L327 326 Q377 325 427 326 L474 326', 1.3, 790),
          trace('M491 326 Q533 325 577 326 Q601 324 625 326', 1.4, 540),
          trace('M634 326 Q661 324 687 325 Q730 323 769 326', 1.65, 570),
          fir(84, 325, 18, 5), fir(96, 325, 26, 7), fir(109, 325, 14, 5),
          fir(122, 326, 21, 6), fir(638, 325, 18, 5), fir(650, 325, 27, 8),
          fir(663, 325, 20, 5), fir(676, 325, 15, 5), fir(694, 325, 11, 4)
        ]
      },
      {
        t: {
          es: 'Ubica la cumbre reflejada debajo de la original, a la misma distancia de la orilla. Dibuja el reflejo con trazos horizontales cortos. Empieza ancho cerca de la orilla y afina hacia la punta invertida.',
          ru: 'Отметьте отражение вершины прямо под ней, на таком же расстоянии от берега. Рисуйте отражение короткими горизонтальными штрихами. У берега оно широкое, а к перевёрнутой вершине сужается.'
        },
        draw: [
          ...reflectedStrokes(reflectedMountain, 5, 6, { light: true }),
          ...reflectedStrokes(reflectedShade, 8, 9, {}),
          ...reflectedStrokes(polyD([[606, waterline], ...rightSlope.slice(8).reverse().map(reflect), ...farRange.map(reflect)]),
            6, 12, { light: true }, reflect(farPeak)[1]),
          line(peak[0] - 4, reflect(peak)[1] - 4, peak[0] + 5, reflect(peak)[1] - 4, { kind: 'hatch', light: true })
        ]
      },
      {
        t: {
          es: 'Borra las guías. Agrega ondulaciones finas y cortas cerca de la orilla y un poco más largas hacia abajo. Deja franjas blancas en el agua para que se vea el brillo.',
          ru: 'Сотрите вспомогательные линии. У дальнего берега добавьте тонкую короткую рябь, а ближе к нижнему краю — более длинную. Оставьте белые полоски, чтобы вода блестела.'
        },
        erase: ['guide'],
        draw: [
          ...ripples([[62, 334, 48], [117, 337, 23], [625, 335, 52], [691, 340, 42],
            [89, 351, 37], [151, 359, 29], [581, 356, 46], [661, 361, 64],
            [81, 391, 57], [136, 419, 59], [565, 388, 38], [636, 396, 69],
            [548, 420, 67], [690, 435, 54], [190, 472, 48], [493, 472, 88],
            [200, 523, 68], [429, 522, 87], [277, 559, 112], [429, 572, 62]], { light: true }),
          ...marks(['M164 383 Q186 381 208 383', 'M463 403 Q491 401 516 403',
            'M104 446 Q137 443 165 446', 'M573 447 Q605 444 633 447',
            'M218 492 Q261 489 300 492', 'M382 500 Q429 497 472 500',
            'M280 551 Q321 548 369 551'])
        ]
      },
      {
        t: {
          es: 'Dibuja unas rocas en las esquinas de abajo. Haz una grande a la derecha y otras más pequeñas a la izquierda. Marca la cara de arriba con una arista para darles volumen.',
          ru: 'В нижних углах нарисуйте камни. Справа поместите крупный камень, слева — несколько небольших. Ломаной линией обозначьте верхнюю грань, чтобы передать объём.'
        },
        draw: [
          trace('M584 540 L596 520 L628 505 L667 510 L702 530 L692 551 L649 557 L611 553 Z', 2.1, 1050),
          trace('M596 520 L632 531 L672 525 L702 530 M632 531 L649 557', 1.3, 680),
          trace('M698 548 L720 526 L744 522 L765 536 L756 554 L727 560 Z', 1.85, 730),
          trace('M720 526 L734 541 L765 536', 1.1, 370),
          trace('M45 508 L62 489 L84 484 L108 499 L104 514 L73 520 Z', 1.85, 670),
          trace('M62 489 L77 504 L108 499', 1.1, 355),
          trace('M109 520 L123 507 L147 508 L163 519 L154 529 L127 530 Z', 1.65, 550),
          trace('M44 538 C68 528 96 534 112 540 M546 557 C568 548 594 552 611 553', 1.35, 560),
          trace('M50 548 Q108 536 184 554 M616 565 Q686 575 762 561', 1.3, 600)
        ]
      },
      {
        t: {
          es: 'Oscurece la base de las rocas y dibuja unos juncos con curvas finas. Varía sus alturas y deja libre el centro del lago. Reserva los tonos más oscuros para este primer plano.',
          ru: 'Затемните нижние грани камней и добавьте несколько стеблей камыша тонкими дугами. Сделайте их разной высоты и оставьте середину озера открытой. Самые тёмные тона оставьте для переднего плана.'
        },
        draw: [
          hatch([584, 520, 703, 558], 4, 52, { clip: polyD([[584, 540], [596, 520], [632, 531],
            [672, 525], [702, 530], [692, 551], [649, 557], [611, 553]]), dark: true }),
          hatch([44, 489, 108, 521], 4, 50, { clip: polyD([[45, 508], [62, 489], [77, 504],
            [108, 499], [104, 514], [73, 520]]), dark: true }),
          hatch([697, 535, 765, 560], 4.5, 51, { clip: polyD([[698, 548], [711, 536],
            [734, 541], [765, 536], [756, 554], [727, 560]]) }),
          hatch([109, 515, 163, 531], 4, 54, { clip: polyD([[109, 520], [128, 520],
            [163, 519], [154, 529], [127, 530]]) }),
          ...[
            'M144 550 Q138 514 119 481', 'M147 549 Q151 516 144 471',
            'M151 550 Q158 517 175 496', 'M156 551 Q171 527 187 524',
            'M82 544 Q76 524 59 519', 'M88 544 Q86 528 98 520',
            'M664 566 Q660 536 644 488', 'M669 567 Q674 534 664 469',
            'M675 567 Q686 527 710 489', 'M680 568 Q707 539 729 532',
            'M717 565 Q729 550 745 547'
          ].map(d => trace(d, 1.35, 255)),
          ...marks(['M141 471 Q142 462 142 453', 'M662 469 Q660 455 657 447',
            'M60 520 L56 516', 'M574 560 L615 565', 'M640 561 L672 561',
            'M73 523 L96 520', 'M129 532 L155 531'], { dark: true, width: 1.7 })
        ]
      },
      {
        t: {
          es: 'Agrega unas nubes muy suaves. Aleja la hoja y revisa tres cosas: la nieve se lee por el blanco del papel, el agua por sus líneas horizontales y las rocas de adelante por su contraste.',
          ru: 'Добавьте несколько лёгких облаков. Отодвиньте рисунок и проверьте три вещи: снег виден благодаря белой бумаге, вода читается по горизонтальным штрихам, а ближние камни выделяются контрастом.'
        },
        draw: marks([
          'M82 171 Q102 161 126 165 Q139 151 163 151 Q184 148 202 158',
          'M98 177 Q132 171 173 173',
          'M478 127 Q497 118 521 120 Q536 106 554 109 Q573 100 594 108 Q614 107 626 117',
          'M503 134 Q556 128 609 131',
          'M635 155 Q664 146 689 151 Q708 146 726 151'
        ], { light: true, width: 1.25 })
      }
    ]
  });
})();
