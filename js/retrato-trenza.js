/* Luis Fader Arte — Retrato con trenza y blusa bordada.
   Los recorridos siguen la lámina de referencia en un espacio de 550 × 825. */
(function () {
  const { path } = window.G;
  const scale = 0.78;
  const x = (800 - 550 * scale) / 2;
  const y = -20;
  const src = 'img/retrato-trenza.webp';
  const ink = { src, x, y, width: 550 * scale, height: 825 * scale };
  const steps = [];

  function add(es, ru, curves, { guide = false, erase } = {}) {
    const draw = curves.map(([d, width, dur = 620]) => path(
      d.replace(/(\d+) (\d+)/g, (_, px, py) =>
        `${(x + Number(px) * scale).toFixed(2)} ${(y + Number(py) * scale).toFixed(2)}`),
      { kind: guide ? 'guide' : 'trace', width: width * scale, dur, tip: guide || width < 38 }
    ));
    steps.push({ t: { es, ru }, draw, erase });
  }

  add('Reservá espacio para el pelo a ambos lados. Encajá la cabeza con un óvalo y marcá un eje suave que siga la inclinación de la cara.',
      'Оставьте место для волос с обеих сторон. Наметьте голову овалом и проведите лёгкую ось по наклону лица.', [
        ['M188 229 C210 173 253 153 300 158 C357 159 386 197 387 259 C387 328 344 402 284 422 C239 421 197 367 185 311 C181 283 181 249 188 229', 1.4, 1500],
        ['M303 169 C299 250 287 329 281 417', 1.2, 1020]
      ], { guide: true });
  add('Marcá la altura de los ojos, la base de la nariz y la línea de la boca. En la lámina, los ojos quedan sobre una diagonal que baja apenas hacia la derecha.',
      'Отметьте высоту глаз, основание носа и линию рта. На образце линия глаз немного опускается вправо.', [
        ['M198 262 L377 281', 1.2, 780],
        ['M258 339 L317 345', 1.1],
        ['M242 355 L323 365', 1.1]
      ], { guide: true });
  add('Dibujá desde la sien izquierda hasta la barbilla. Suavizá el cambio de dirección entre el pómulo y la mandíbula.',
      'Проведите контур от левого виска до подбородка. Смягчите поворот от скулы к челюсти.', [
        ['M183 267 C180 305 192 352 217 376 C235 394 261 422 282 421', 16, 1360]
      ]);
  add('Completá la mandíbula del lado de la mano. Interrumpí el contorno donde los dedos se superponen al rostro.',
      'Завершите челюсть со стороны руки. Прервите линию там, где пальцы перекрывают лицо.', [
        ['M282 421 C314 422 335 396 346 367', 14, 1080],
        ['M369 328 Q378 306 380 280', 16, 830]
      ]);
  add('Asomá la oreja izquierda entre dos mechones. Dibujá primero su borde y después sugerí el pliegue interior con una curva corta.',
      'Покажите левое ухо между прядями. Сначала проведите его край, затем короткой дугой наметьте внутреннюю складку.', [
        ['M154 281 C160 292 165 311 175 318 Q183 326 189 312', 15, 1030],
        ['M157 275 C160 289 168 292 174 303 Q179 307 181 299', 14, 730]
      ]);
  add('Dibujá la ceja izquierda desde su extremo fino hacia el entrecejo. Sumá pelitos en la dirección del arco para que conserve su forma.',
      'Нарисуйте левую бровь от тонкого конца к переносице. Добавьте волоски по направлению дуги, сохраняя её форму.', [
        ['M203 246 C220 225 246 230 265 246 Q275 251 278 260', 21, 1070]
      ]);
  add('Dibujá la otra ceja un poco más abajo. Observá cuánto se acorta al encontrarse con el mechón que baja hacia la sien.',
      'Нарисуйте вторую бровь немного ниже. Обратите внимание, где она скрывается под прядью у виска.', [
        ['M309 263 C326 249 347 247 367 248 L377 252', 21, 1000]
      ]);
  add('Construí el primer ojo con dos curvas. Hacé más firme el arco del párpado superior y cerrá la forma con una línea fina abajo.',
      'Постройте первый глаз двумя дугами. Верхнее веко проведите увереннее, а нижнее замкните тонкой линией.', [
        ['M207 260 C222 247 247 249 257 262 Q264 269 265 278', 12, 1130],
        ['M209 264 C222 280 241 282 265 278', 12, 820]
      ]);
  add('Armá el segundo ojo siguiendo la diagonal. Compará las dos aberturas para conservar la expresión de la lámina.',
      'Постройте второй глаз по намеченной диагонали. Сравните разрезы обоих глаз, чтобы сохранить выражение образца.', [
        ['M314 284 C329 264 352 261 366 271 L376 279', 12, 1100],
        ['M314 285 C332 291 358 298 373 281', 12, 810]
      ]);
  add('Colocá los iris debajo de los párpados y dibujá las dos pupilas. Dejá un reflejo claro dentro de cada ojo y cuidá que la mirada vaya en la misma dirección.',
      'Поместите радужки под веками и нарисуйте зрачки. Оставьте в каждом глазу светлый блик и проверьте направление взгляда.', [
        ['M237 255 Q239 265 239 274', 25, 980],
        ['M335 268 Q337 279 339 285', 24, 980]
      ]);
  add('Agregá las pestañas. Empezá con trazos juntos sobre el borde de arriba y separalos hacia afuera. Abajo, dejá trazos más cortos.',
      'Добавьте ресницы. Начинайте их близко друг к другу у верхнего века, разводя к концам. Снизу оставьте более короткие штрихи.', [
        ['M203 258 C220 245 234 242 249 252 L267 273', 18, 920],
        ['M204 261 C222 284 243 286 261 279', 17],
        ['M315 283 C331 256 356 255 376 275', 17, 920],
        ['M320 288 Q346 303 374 281', 18]
      ]);
  add('Sugerí el puente de la nariz con trazos suaves entre los ojos. Reservá la luz del centro y dejá los bordes más precisos para la punta.',
      'Лёгкими штрихами наметьте переносицу между глазами. Сохраните свет в центре, а более чёткие линии оставьте для кончика носа.', [
        ['M270 263 Q288 282 272 319', 22, 900],
        ['M313 270 Q289 296 302 321', 23, 860]
      ]);
  add('Dibujá la base de la nariz con tres curvas cortas. Marcá las fosas con un poco más de presión y suavizá la transición hacia la mejilla.',
      'Проведите основание носа тремя короткими дугами. Чуть сильнее обозначьте ноздри и смягчите переход к щеке.', [
        ['M270 324 C261 333 268 340 278 335 Q282 335 289 346', 17, 830],
        ['M289 344 Q303 336 305 327 C312 335 303 342 296 343', 16, 810],
        ['M286 348 Q279 355 287 356', 15, 480]
      ]);
  add('Trazá la línea que separa los labios. Levantá apenas las comisuras para conservar la sonrisa suave.',
      'Проведите линию между губами. Слегка поднимите уголки, сохраняя мягкую улыбку.', [
        ['M241 353 C255 358 267 362 279 365 C285 364 289 361 296 363 Q308 365 319 360', 11, 1140]
      ]);
  add('Completá el labio superior y redondeá el inferior. Oscurecé los bordes con líneas finas y dejá una franja clara en el centro del labio de abajo.',
      'Завершите верхнюю губу и скруглите нижнюю. Затемните края тонкими линиями и оставьте светлую полоску в центре нижней губы.', [
        ['M244 354 C260 351 273 350 280 355 C292 348 305 357 317 359', 18, 970],
        ['M244 354 C261 369 267 379 285 382 C301 382 312 370 318 359', 24, 1080],
        ['M269 383 Q286 388 302 381', 12, 540]
      ]);
  add('Borrá las guías de encaje. Revisá que los ojos, la nariz y la boca acompañen la inclinación que marcaste al principio.',
      'Уберите направляющие построения. Проверьте, что глаза, нос и рот согласованы с наклоном, намеченным в начале.', [], { erase: ['guide'] });

  add('Ubicá los dedos junto a la sien. Empezá por la yema que asoma más arriba y seguí las dos curvas cortas que se superponen.',
      'Наметьте пальцы у виска. Начните с верхней видимой подушечки и проведите две короткие перекрывающиеся дуги.', [
        ['M375 318 Q367 324 372 333 Q384 340 388 341', 13, 930],
        ['M366 337 Q376 341 386 344 L394 353', 14, 880]
      ]);
  add('Dibujá el nudillo doblado delante de la mejilla. Cerrá con una curva corta la parte del dedo que apoya sobre el rostro.',
      'Нарисуйте согнутый сустав перед щекой. Короткой дугой замкните часть пальца, касающуюся лица.', [
        ['M347 384 Q348 366 354 357 L360 350 Q369 349 380 354 Q387 359 384 375 L383 397', 15, 1370],
        ['M354 362 Q362 371 365 363 Q362 379 354 384 Q350 387 346 384', 14, 930]
      ]);
  add('Seguí el dorso de la mano por la derecha y bajá hasta la muñeca. Unido al nudillo, este contorno muestra cómo la mano sostiene la cara.',
      'Проведите тыльный край кисти справа вниз к запястью. Вместе с суставом этот контур покажет опору лица на руку.', [
        ['M386 343 C392 347 401 353 406 362 C416 372 410 385 407 399 L397 427 Q377 446 341 469', 18, 1420],
        ['M398 354 Q407 362 404 373 L396 404', 13, 860],
        ['M383 404 Q380 417 371 426', 16, 650]
      ]);
  add('Uní el lado de la palma con el antebrazo. Dejá suave la curva que pasa bajo el mentón y marcá el cambio de ángulo en la muñeca.',
      'Соедините ладонь с предплечьем. Смягчите дугу под подбородком и обозначьте поворот у запястья.', [
        ['M347 390 C328 408 292 429 285 452 C280 467 280 490 283 513', 19, 1350],
        ['M339 465 Q334 476 339 498', 15, 800],
        ['M326 450 Q331 453 338 466', 15, 670]
      ]);
  add('Bajá con los dos contornos del antebrazo. Conservá el espacio claro entre ellos y usá trazos finos para indicar el volumen cerca de la muñeca.',
      'Проведите оба контура предплечья вниз. Сохраните свет между ними, а объём у запястья обозначьте тонкими штрихами.', [
        ['M283 477 C278 565 287 625 303 695 Q315 735 336 758', 22, 1470],
        ['M337 482 C337 529 379 613 399 650 C413 677 372 722 397 759', 22, 1430],
        ['M293 451 C289 469 292 493 293 514', 19, 720],
        ['M303 698 Q312 736 319 767', 16, 720]
      ]);
  add('Encajá el cuello entre el pelo y el antebrazo. Dibujá el hueco entre las clavículas con curvas cortas y dejá el sombreado más intenso debajo de la barbilla.',
      'Наметьте шею между волосами и предплечьем. Короткими дугами обозначьте ямку между ключицами, а самую тёмную тень оставьте под подбородком.', [
        ['M210 374 C216 439 227 476 240 522 Q245 532 245 539', 24, 1130],
        ['M225 393 Q246 429 282 441', 31, 960],
        ['M198 521 Q241 514 245 539', 15, 820],
        ['M263 539 Q264 528 280 520', 15, 710],
        ['M343 470 Q355 464 388 448', 24, 760],
        ['M247 494 L255 529', 13, 560],
        ['M357 506 Q366 500 382 495', 22, 610]
      ]);
  add('Redondeá el hombro visible a la derecha y dibujá la caída de la tela. Dejá libres los bordes que después van a llevar el bordado.',
      'Скруглите видимое справа плечо и покажите спад ткани. Оставьте место вдоль будущих полос вышивки.', [
        ['M407 466 C454 444 508 478 520 509 C537 548 526 593 526 631', 21, 1280],
        ['M411 480 Q435 478 458 491', 25, 760],
        ['M466 490 C448 472 415 528 404 571', 21, 1090],
        ['M487 506 C464 532 423 561 412 599', 24, 990],
        ['M401 510 Q392 549 390 595', 22, 810],
        ['M404 497 Q407 500 414 512', 13, 560]
      ]);
  add('Colgá el aro debajo del lóbulo. Empezá por los eslabones y terminá con las gotas contorneadas, dejando blanco en el centro de cada forma.',
      'Нарисуйте серьгу под мочкой уха. Начните со звеньев, затем обведите капли, оставляя светлую середину каждой формы.', [
        ['M176 309 Q180 314 178 324 L176 338', 16, 760],
        ['M176 335 Q171 351 165 365 Q160 376 174 383 Q179 392 185 377 Q196 375 187 361 L177 338', 22, 1310]
      ]);

  add('Marcá la raya del pelo en el centro y trazá los dos arcos exteriores de la cabeza. Dejá una abertura para la trenza encima de la frente.',
      'Наметьте пробор посередине и проведите две наружные дуги волос. Оставьте место для косы над лбом.', [
        ['M297 81 C243 66 184 102 162 133 Q142 156 143 185', 49, 1300],
        ['M292 85 C332 68 371 93 402 121 Q425 145 417 181', 47, 1270],
        ['M187 133 Q232 93 276 98', 19, 930],
        ['M302 100 Q353 94 391 140', 20, 880]
      ]);
  add('Armá la trenza de izquierda a derecha. Apoyá la primera hilera de eslabones sobre el arco y dibujá las divisiones cortas donde se cruzan los mechones.',
      'Постройте косу слева направо. Уложите звенья на дугу и короткими линиями обозначьте места переплетения прядей.', [
        ['M158 181 C171 152 198 132 230 123 C258 111 280 109 301 116', 20, 1480],
        ['M301 116 C345 116 387 143 412 181', 21, 1450]
      ]);
  add('Dibujá el nacimiento del pelo desde la raya hacia la sien izquierda. Abrí el mechón a medida que se despega de la frente y giralo en la punta.',
      'Проведите линию роста волос от пробора к левому виску. Расширяйте прядь по мере её отхода от лба и загните кончик.', [
        ['M302 181 C291 158 275 163 252 185 C234 203 227 232 192 261', 35, 1360],
        ['M293 128 C258 117 221 162 200 191 Q167 235 135 205', 45, 1360],
        ['M252 157 C223 178 209 230 160 249 Q135 255 116 241', 40, 1280]
      ]);
  add('Repetí el gesto en el mechón derecho. Seguí primero el borde que toca la frente y después abrí las ondas que enmarcan el ojo.',
      'Повторите движение на правой пряди. Сначала проведите край у лба, затем раскройте волны вокруг глаза.', [
        ['M303 181 C320 159 337 166 351 185 C364 209 357 253 380 276', 35, 1260],
        ['M314 129 C344 122 365 149 383 175 C402 207 428 238 446 208', 48, 1320],
        ['M357 164 C384 187 380 229 413 250 Q437 280 451 235', 46, 1250]
      ]);
  add('Enlazá con las ondas que pasan detrás de la oreja izquierda. Afiná algunas puntas y conservá los espacios claros que separan las mechas.',
      'Соедините волосы с волнами за левым ухом. Утончите отдельные кончики и сохраните просветы между прядями.', [
        ['M124 221 C96 265 64 291 56 332 C47 361 65 385 79 399', 48, 1320],
        ['M163 248 C127 263 116 311 109 347 C100 388 77 400 62 423', 50, 1300],
        ['M152 283 C124 334 148 350 134 385 C122 418 93 442 103 480', 46, 1290]
      ]);
  add('Desarrollá el primer rizo largo de la izquierda. Alterná el sentido de las curvas para mostrar dónde el pelo gira y dónde se separa.',
      'Разверните первый длинный локон слева. Меняйте направление дуг, показывая повороты волос и места, где пряди расходятся.', [
        ['M98 360 C94 397 43 401 29 438 C14 478 43 507 79 495', 51, 1350],
        ['M134 376 C141 429 89 435 78 469 C67 500 91 522 79 558', 48, 1350],
        ['M170 341 C159 389 193 425 164 464 Q112 508 120 555', 45, 1380]
      ]);
  add('Agregá las mechas que caen sobre el pecho. Solapá los arcos y afiná las puntas para que las ondas tengan movimiento.',
      'Добавьте пряди, лежащие на груди. Накладывайте дуги друг на друга и утончайте кончики, чтобы волны выглядели подвижными.', [
        ['M181 364 C173 425 217 449 188 500 C165 545 106 545 118 591 C128 625 102 644 89 658', 52, 1470],
        ['M157 447 C160 496 112 506 103 543 C86 589 142 612 118 650 C103 676 86 688 114 706', 54, 1440],
        ['M86 500 C45 531 53 572 73 594 C99 628 62 669 70 692', 51, 1360]
      ]);
  add('Cerrá la silueta izquierda con rizos sueltos. Hacé que algunos vuelvan hacia el cuerpo mientras otros se abren en dirección al borde del papel.',
      'Завершите левый силуэт свободными локонами. Одни кончики направьте к фигуре, другие — к краю листа.', [
        ['M71 443 C62 502 13 524 20 568 C24 591 65 585 61 612 Q47 631 35 635', 50, 1270],
        ['M31 604 C54 650 87 599 93 629 Q112 660 75 678', 53, 1210],
        ['M181 489 C183 553 152 600 159 634 C164 671 106 679 125 719', 47, 1300]
      ]);
  add('Llevá las ondas de la derecha por detrás de la mano. Acortá los trazos al llegar a los dedos y retomá el mechón del otro lado.',
      'Проведите правые волны позади руки. Прерывайте линии у пальцев и продолжайте прядь с другой стороны.', [
        ['M431 252 C435 296 475 324 468 360 C457 397 437 390 461 430', 56, 1410],
        ['M398 263 C406 287 446 296 447 331 C449 353 428 377 428 399', 48, 1210],
        ['M389 280 C384 302 389 316 406 337 Q426 360 425 386', 29, 1010],
        ['M412 359 C433 406 392 420 385 436 Q370 463 404 471', 46, 1160]
      ]);
  add('Apoyá las últimas ondas derechas sobre el hombro. Abrí sus curvas para que se distingan del contorno de la tela por debajo.',
      'Уложите последние правые волны на плечо. Раскройте их дуги, чтобы они читались отдельно от контура ткани.', [
        ['M430 385 C430 418 470 434 479 456 Q489 470 469 475', 49, 1140],
        ['M455 391 C466 417 513 433 519 466 Q524 483 507 498', 56, 1170],
        ['M395 427 C395 445 421 461 459 460', 49, 1070]
      ]);

  add('Dibujá el escote. Seguí el borde de la blusa hasta la punta en V y repetí el recorrido con una línea paralela para dar grosor al ribete.',
      'Нарисуйте вырез блузки. Дойдите до V-образного угла и повторите путь параллельной линией, обозначая окантовку.', [
        ['M176 596 C197 611 218 610 228 629 Q236 641 242 655 C254 633 264 612 287 598', 18, 1240],
        ['M176 607 C204 625 214 617 226 642 L239 661 Q263 627 289 610', 14, 1180],
        ['M355 559 C378 538 381 510 401 480 Q417 455 430 461', 23, 1120]
      ]);
  add('Trazá las dos bandas verticales del frente. Alineá los primeros rombos con la punta del escote y repetilos cambiando su tamaño.',
      'Проведите две вертикальные полосы спереди. Выровняйте первые ромбы по углу выреза и повторяйте их, меняя размер.', [
        ['M204 622 C199 669 195 710 207 750', 17, 1000],
        ['M283 615 C287 666 284 727 277 762', 32, 1000],
        ['M244 656 L245 699 L241 754', 72, 1310]
      ]);
  add('Dibujá las guardas de la manga siguiendo su curva. Armá una hilera de rombos grandes y completá con cruces pequeñas en los huecos.',
      'Прорисуйте полосы вышивки по изгибу рукава. Постройте ряд крупных ромбов и заполните промежутки маленькими крестиками.', [
        ['M390 632 Q431 579 473 582 Q504 582 522 604', 48, 1330],
        ['M402 645 Q434 615 479 631 Q503 644 521 657', 47, 1160],
        ['M420 672 Q462 668 511 699', 32, 990]
      ]);
  add('Terminá el remate de la manga. Marcá los pliegues que convergen junto al antebrazo y acomodá las puntadas a la dirección de la tela.',
      'Завершите нижнюю часть рукава. Наметьте складки у предплечья и направляйте стежки по изгибу ткани.', [
        ['M393 631 C420 629 415 662 442 689 Q458 702 466 723', 30, 1060],
        ['M412 660 C427 695 454 742 474 762 Q497 755 518 711', 49, 1240],
        ['M406 670 Q405 716 423 767', 32, 1050]
      ]);
  add('Afiná los detalles finales. Revisá la transición entre pelo y tela, sumá los últimos cabellos sueltos y dejá que la mirada siga siendo el centro del retrato.',
      'Уточните последние детали. Проверьте переход от волос к ткани, добавьте отдельные свободные волоски и сохраните взгляд главным акцентом портрета.', [
        ['M156 186 C129 246 102 310 87 386 C54 460 98 509 100 579 C105 627 103 680 120 711', 114, 1470],
        ['M425 178 C443 250 456 312 456 384 C456 431 488 466 505 484', 92, 1360],
        ['M188 606 C186 653 185 708 190 750', 40, 1070],
        ['M514 533 Q541 586 520 641 Q529 698 519 748', 40, 1080]
      ]);

  window.LESSONS.push({
    id: 'retrato-trenza',
    module: 'retrato',
    level: 'avanzado',
    title: { es: 'Retrato con trenza y blusa bordada', ru: 'Портрет с косой и вышитой блузкой' },
    intro: {
      es: 'Dibujá este retrato desde las primeras guías hasta el bordado. Vas a practicar una mirada frontal, el gesto de apoyar la cara en la mano y las ondas de pelo que enmarcan el rostro.',
      ru: 'Нарисуйте портрет от первых направляющих до вышивки. Потренируйтесь передавать прямой взгляд, опору лица на руку и волны волос, обрамляющие лицо.'
    },
    reference: src,
    ink,
    steps
  });
}());
