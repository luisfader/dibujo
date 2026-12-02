/* Luis Fader Arte — Jana junto a la puerta.
   Los recorridos siguen la lámina de referencia en un espacio de 660 × 784. */
(function () {
  const { path } = window.G;
  const scale = 0.72;
  const x = (800 - 660 * scale) / 2;
  const y = (600 - 784 * scale) / 2;
  const src = 'img/jana.webp';
  const ink = { src, x, y, width: 660 * scale, height: 784 * scale };
  const steps = [];

  function add(es, ru, curves, options = {}) {
    const { guide = false, erase } = options;
    const draw = curves.map(([d, width, dur = 620]) => path(
      d.replace(/(\d+) (\d+)/g, (_, px, py) =>
        `${(x + Number(px) * scale).toFixed(2)} ${(y + Number(py) * scale).toFixed(2)}`),
      { kind: guide ? 'guide' : 'trace', width: width * scale, dur, tip: guide || width < 40 }
    ));
    steps.push({ t: { es, ru }, draw, erase });
  }

  add('Reservá el tercio izquierdo para la puerta. Con el lápiz suave, marcá el canto inclinado y el tramo donde lo rodean los dedos.',
      'Оставьте левую треть листа для двери. Лёгкими линиями наметьте наклон торца и участок, где его огибают пальцы.', [
        ['M286 2 L121 782', 1.4, 1250],
        ['M247 168 L203 371', 1.2]
      ], { guide: true });
  add('Encajá la cabeza detrás de la puerta, más ancha a la altura de la frente y más estrecha hacia el mentón. Marcá con una línea suave la altura de los dos ojos.',
      'Наметьте голову за дверью. В области лба форма шире, к подбородку сужается. Лёгкой линией отметьте высоту глаз.', [
        ['M256 252 C264 135 296 58 365 43 C458 19 523 65 544 154 C566 246 550 415 498 540 C471 607 397 592 327 570 C255 546 196 505 208 447', 1.35, 1550],
        ['M290 299 L559 273', 1.2, 720]
      ], { guide: true });
  add('Marcá el giro de la cara con una guía que pase por el puente de la nariz. Dejá más espacio para el ojo y la mejilla que se ven a la izquierda.',
      'Обозначьте поворот лица направляющей через переносицу. Слева на рисунке оставьте больше места для видимого глаза и щеки.', [
        ['M433 57 C456 150 458 222 482 293 C496 330 520 356 515 376 C496 435 468 499 444 571', 1.1, 1150],
        ['M373 473 L511 451', 1.1]
      ], { guide: true });

  add('Empezá el canto de la puerta. Dibujá el tramo de arriba y el de abajo, con una pausa en la zona de la mano.',
      'Начните с ребра двери. Проведите верхний и нижний участки, оставив разрыв для кисти.', [
        ['M286 1 L252 160', 9, 900],
        ['M208 370 L121 783', 10, 1420]
      ]);
  add('Dale grosor a la puerta con una recta paralela. Al separar las dos líneas se ve el plano angosto que tocan los dedos.',
      'Проведите параллельную линию, чтобы показать толщину двери. Между линиями появится узкая плоскость под пальцами.', [
        ['M274 1 L106 783', 9, 1650],
        ['M267 1 L98 783', 6, 1250]
      ]);
  add('Trazá el borde superior de la moldura. Hacé la pequeña diagonal en la esquina donde el panel cambia de plano.',
      'Проведите верхние линии молдинга. В углу добавьте короткую диагональ, обозначающую переход между плоскостями.', [
        ['M1 81 L177 111 L161 122', 6, 1050],
        ['M1 94 L166 116', 8, 820],
        ['M1 101 L159 123', 5]
      ]);
  add('Bajá por el costado de la moldura con líneas paralelas. Hacia el pie de la hoja podés aflojar la presión del lápiz.',
      'Продолжите молдинг параллельными линиями вниз. Ближе к низу листа ослабьте нажим карандаша.', [
        ['M177 111 L41 783', 8, 1320],
        ['M166 116 L31 783', 8, 1190],
        ['M158 122 L30 783', 7, 1100]
      ]);

  add('Hacé asomar el primer dedo desde detrás del canto. Dibujá primero la curva exterior y seguí hasta la yema que se apoya en la madera.',
      'Выведите первый палец из-за торца. Начните с внешней дуги и доведите её до подушечки, лежащей на дереве.', [
        ['M252 157 C276 161 284 175 273 190 C267 199 237 218 235 198 C231 186 239 174 252 157', 12, 1180]
      ]);
  add('Debajo, dibujá el segundo dedo. La punta se ensancha al rodear el canto y vuelve hacia el pelo.',
      'Ниже нарисуйте второй палец. Кончик расширяется, огибая торец, и уходит обратно к волосам.', [
        ['M246 203 C269 203 280 218 274 233 C266 251 227 276 216 262 C204 250 219 221 246 203', 13, 1180]
      ]);
  add('Repetí el gesto en el tercer dedo. Conservá el pequeño pliegue donde se encuentra con el de arriba.',
      'Повторите это движение для третьего пальца. Сохраните маленькую складку в месте соединения с верхним пальцем.', [
        ['M242 254 C261 260 271 276 265 291 C254 310 223 329 210 320 C197 310 212 277 242 254', 13, 1180]
      ]);
  add('Cerrá el agarre con el dedo de abajo. La silueta se afina hacia la base y deja retomar el canto por debajo.',
      'Завершите хват нижним пальцем. Его контур сужается к основанию, а ниже снова виден торец двери.', [
        ['M220 310 C238 311 247 326 236 347 C230 359 221 371 211 373 C200 374 201 358 205 341 C208 325 213 316 220 310', 14, 1100]
      ]);
  add('Indicá las uñas con curvas cortas y dejá los pliegues más finos que el contorno. Comprobá que la mano quede por delante de la arista.',
      'Наметьте ногти короткими дугами, а складки проведите тоньше контура. Проверьте, что кисть воспринимается перед ребром двери.', [
        ['M240 198 C235 189 244 177 255 175 C266 174 270 183 261 194 C255 200 245 207 240 198', 13],
        ['M217 258 C211 249 222 238 234 238 C245 236 248 246 240 255 C232 263 222 269 217 258', 14],
        ['M210 310 C208 301 220 290 232 290 C241 291 240 301 232 310 C225 318 215 322 210 310', 14],
        ['M208 359 C204 351 209 342 213 339', 13, 490],
        ['M232 219 C242 209 263 209 276 197', 11, 540],
        ['M231 271 Q225 278 220 285', 10, 380]
      ]);

  add('Trazá el lado visible desde la sien hasta el pómulo y bajá hacia el mentón. En el lado de la puerta, dejá que el pelo corte el contorno de la mejilla.',
      'Проведите видимую сторону лица от виска через скулу к подбородку. Со стороны двери прервите контур щеки прядями.', [
        ['M516 376 C525 414 509 457 500 509 C493 552 479 571 450 578 C427 584 405 587 374 578', 23, 1230],
        ['M205 468 C211 510 248 543 300 560 C328 569 352 573 374 578', 23, 1000]
      ]);
  add('Dibujá el arco alto donde nace el pelo. Desde la raya, seguí el mechón que baja hacia la sien cercana a la puerta.',
      'Наметьте высокий изгиб линии роста волос. От пробора проведите прядь, спускающуюся к виску у двери.', [
        ['M433 55 C411 52 367 45 345 64 C313 87 292 130 300 169 C302 188 324 206 337 228', 29, 1360],
        ['M447 51 C490 41 513 73 530 111 C546 145 542 168 549 196', 25, 1150]
      ]);
  add('Trabajá primero la ceja grande. Empezá junto al puente de la nariz y afiná el trazo hacia la sien; el arco sube apenas en el medio.',
      'Сначала прорисуйте более крупную бровь. Начните у переносицы и утончайте линию к виску, слегка подняв дугу в середине.', [
        ['M433 248 C405 240 367 236 339 245 C318 250 300 257 288 268', 22, 1070]
      ]);
  add('Ubicá la segunda ceja un poco más alta. Dibujá el arco más corto hasta que se encuentre con el mechón.',
      'Поместите вторую бровь чуть выше. Её дуга короче и заканчивается у пряди волос.', [
        ['M488 258 C502 241 519 230 543 225', 18, 850]
      ]);
  add('Construí el ojo más visible con dos curvas distintas. Marcá el párpado superior con más firmeza y hacé el inferior más suave.',
      'Постройте ближний глаз из двух разных дуг. Верхнее веко проведите увереннее, нижнее — мягче.', [
        ['M316 305 C336 295 345 281 365 277 C386 271 399 273 410 294', 13, 1180],
        ['M319 307 C343 311 373 308 393 302 L410 294', 15, 790]
      ]);
  add('Trazá el ojo del fondo más angosto. Pegá el extremo exterior al pelo y dejá el lagrimal cerca del puente de la nariz.',
      'Нарисуйте дальний глаз уже. Внешний угол подходит к волосам, а внутренний находится рядом с переносицей.', [
        ['M484 284 C493 270 509 261 532 262 L544 265', 12, 960],
        ['M484 285 C496 293 513 290 528 285 L541 276', 11, 720]
      ]);
  add('Poné los iris cerca del mismo lado de los dos ojos. Ubicá las pupilas mirando a la derecha y reservá un puntito claro en cada una.',
      'Сместите радужки в обоих глазах в одну сторону. Направьте зрачки вправо и оставьте в каждом маленький светлый блик.', [
        ['M383 278 C385 282 388 291 388 296', 23, 1050],
        ['M527 265 Q531 272 529 281', 20, 850]
      ]);
  add('Agregá las pestañas siguiendo la curva de los párpados. Arriba nacen más juntas y se abren hacia la sien; abajo alcanzan unas pocas líneas finas.',
      'Добавьте ресницы по изгибу век. Сверху они гуще у основания и расходятся к виску, снизу достаточно нескольких тонких линий.', [
        ['M308 302 C338 280 355 269 382 267 C398 269 407 279 414 294', 18, 980],
        ['M311 309 C336 322 370 318 402 304', 17],
        ['M480 279 C495 252 523 246 545 261', 17, 890],
        ['M487 290 C501 301 525 294 539 286', 15]
      ]);
  add('Uní la cuenca del ojo del fondo con la nariz. La línea nace suave en el entrecejo y se afirma al doblar hacia la punta.',
      'Соедините область дальнего глаза с носом. У переносицы линия мягкая и становится чётче на повороте к кончику.', [
        ['M491 252 C476 265 471 279 475 295 C483 329 502 350 516 371 C523 390 501 399 489 400', 16, 1380],
        ['M423 263 C438 281 446 308 451 331', 14]
      ]);
  add('Cerrá la base de la nariz. Usá la curva del ala para precisar la fosa nasal y levantá el lápiz antes de llegar al labio.',
      'Завершите основание носа. Изгиб крыла обозначит ноздрю. Прервите линию по направлению к губе.', [
        ['M434 370 C423 383 421 398 437 405 C454 413 469 399 488 404', 13, 990],
        ['M455 406 Q479 388 488 403', 12],
        ['M490 405 Q487 417 495 430', 12]
      ]);
  add('Dibujá primero la abertura de la boca. Hacé que la comisura de la derecha quede más alta y dejá entrever los dientes.',
      'Сначала проведите линию между губами. Правый угол рта поднимите чуть выше и оставьте видимой полоску зубов.', [
        ['M384 473 C415 463 447 468 472 459 C490 453 498 449 505 449', 14, 1110],
        ['M405 473 C432 480 473 476 485 467 C496 463 500 456 505 449', 17, 970]
      ]);
  add('Rodeá la abertura con los labios. Arriba insinuá el arco de Cupido y abajo redondeá el volumen con una curva amplia.',
      'Обведите губы вокруг линии рта. Сверху наметьте галочку верхней губы, снизу покажите объём широкой дугой.', [
        ['M384 473 C411 463 425 454 446 445 C457 441 470 440 477 448 C490 436 504 429 510 446', 19, 1050],
        ['M400 477 C430 491 467 509 490 498 C501 494 505 478 503 464', 24, 1040]
      ]);
  add('Retirá las guías de encaje. Fijate si la mirada, el giro de la nariz y la inclinación de la boca siguen apuntando hacia la derecha del papel.',
      'Уберите направляющие построения. Проверьте, что взгляд, поворот носа и наклон рта читаются вправо по рисунку.', [], { erase: ['guide'] });

  add('Marcá el cuello desde la sombra bajo el mentón hacia el borde inferior. Dejá los trazos del cuello más suaves que los de la cara.',
      'Наметьте шею от тени под подбородком к нижнему краю листа. Линии шеи делайте мягче линий лица.', [
        ['M353 577 C337 636 258 661 225 733 C214 751 208 766 201 782', 36, 1240],
        ['M329 629 C318 659 299 700 296 730', 22, 750],
        ['M172 524 C155 599 150 703 156 772', 21, 1020]
      ]);
  add('Dibujá la silueta superior del cabello. Salí desde la raya hacia cada lado con arcos que se ensanchan antes de caer.',
      'Прорисуйте верхний силуэт волос. От пробора ведите дуги в обе стороны: сначала они расширяются, затем опускаются.', [
        ['M434 39 C404 2 346 0 313 17 C290 26 275 45 269 74', 30, 1150],
        ['M436 41 C450 8 479 2 513 12 C563 23 591 44 595 92', 32, 1270]
      ]);
  add('Completá la masa de pelo entre la frente y el canto. Llevá los trazos largos hacia abajo y escondé sus extremos detrás de los dedos.',
      'Заполните массу волос между лбом и торцом. Ведите длинные линии вниз и прячьте их концы за пальцами.', [
        ['M429 36 C386 13 344 24 316 65 C288 105 283 143 253 157', 41, 1260],
        ['M432 48 C390 35 348 37 318 74 C287 113 284 157 262 162', 37, 1140],
        ['M411 13 C350 0 308 3 278 38 L261 103', 38, 1040]
      ]);
  add('Armá el mechón que cae del lado derecho. Seguile la panza a la primera onda y volvé hacia el ojo del fondo con una curva más angosta.',
      'Постройте прядь с правой стороны. Выведите первый широкий изгиб волны и вернитесь к дальнему глазу по более узкой дуге.', [
        ['M444 44 C478 18 510 39 534 69 C563 107 557 152 571 184 C590 219 553 250 547 278', 53, 1460],
        ['M495 35 C553 32 575 77 592 122 C612 172 648 203 643 259 C638 293 608 321 620 369', 61, 1430]
      ]);
  add('Prolongá la onda de la sien hasta la altura de los labios y del mentón. Dibujá sus bordes con curvas largas, conservando el espacio claro de la mejilla.',
      'Продолжите волну от виска до уровня губ и подбородка. Ведите длинные края пряди, сохраняя светлое поле щеки.', [
        ['M556 175 C568 215 525 252 541 291 C550 320 556 353 542 390 C532 423 520 451 526 507 C528 542 542 561 544 592', 51, 1510],
        ['M592 133 C615 190 596 229 578 267 C557 311 573 333 597 365 C624 401 603 431 582 469 C568 501 591 539 619 567', 58, 1490]
      ]);
  add('Dibujá las ondas de afuera, más abiertas. Alterná el sentido de las curvas para darles caída y dejá aire entre el mechón exterior y el interior.',
      'Нарисуйте внешние волны шире. Чередуйте направление изгибов и оставляйте просветы между наружными и внутренними прядями.', [
        ['M526 18 C570 31 605 78 620 110 C640 144 640 181 646 214 C658 247 653 286 646 314 C630 353 628 384 649 425 L656 495', 64, 1440],
        ['M630 369 C624 411 608 440 607 474 C600 517 636 539 652 571', 72, 1310],
        ['M566 446 C533 491 558 534 575 555 C605 582 627 605 657 626', 59, 1150]
      ]);
  add('Desde la mandíbula, curvá las primeras mechas sobre el hombro. Abrí el abanico y separá los mechones a medida que llegan al borde inferior.',
      'От линии челюсти изогните первые пряди над плечом. Раскройте их веером и разделяйте ближе к нижней границе листа.', [
        ['M487 552 C456 593 394 584 361 612 C326 641 319 679 343 713 C361 737 371 753 376 783', 58, 1250],
        ['M511 550 C483 609 427 618 392 649 C352 688 355 744 392 783', 58, 1270],
        ['M532 562 C512 615 471 636 444 658 C400 694 410 739 432 783', 60, 1270]
      ]);
  add('Variá la dirección de las últimas ondas. Algunas rodean la punta del mechón y otras llegan abiertas al borde de la hoja.',
      'Меняйте направление последних волн. Одни обвивают кончики соседних прядей, другие уходят за край листа.', [
        ['M545 539 C555 581 558 614 526 648 C495 682 466 723 492 783', 62, 1380],
        ['M555 565 C584 616 582 654 564 687 C542 726 579 743 602 783', 69, 1300],
        ['M589 548 C616 592 639 613 635 652 C631 689 631 702 636 747 L658 780', 80, 1200],
        ['M544 688 C515 716 535 746 549 783', 60, 870]
      ]);
  add('Volvé a la mano. Sacá de atrás del canto algunos cabellos sueltos y cruzá la mejilla con un par de líneas apenas marcadas.',
      'Вернитесь к кисти. Выпустите из-за ребра несколько свободных волосков и пересеките щёку парой едва заметных линий.', [
        ['M297 142 C297 191 331 213 300 252 C274 280 292 323 299 358 C292 391 286 413 299 434 C320 449 340 464 348 497', 45, 1220],
        ['M265 223 C248 282 278 317 264 352 C246 402 249 422 282 448 C332 487 366 536 429 582', 47, 1260],
        ['M235 339 C198 382 216 408 230 441 C255 479 253 518 232 568 Q214 603 193 624', 63, 1170],
        ['M221 375 C240 430 280 449 280 487 C276 511 311 525 389 538', 63, 1030]
      ]);
  add('Afiná los detalles chicos. Insinuá el sombreado junto al ojo, reforzá apenas la comisura y agregá una línea tenue bajo el labio inferior.',
      'Уточните мелкие детали. Наметьте лёгкую тень у глаза, немного усилите уголок рта и проведите тонкую линию под нижней губой.', [
        ['M320 327 C354 321 391 331 409 313 Q425 312 442 288', 32, 1040],
        ['M427 256 C441 278 452 310 459 350', 22, 940],
        ['M503 427 C512 446 500 477 492 499 Q467 509 442 495', 35, 1020]
      ]);
  add('Revisá el contorno del pelo contra el papel blanco. Cerrá con los cabellos más finos alrededor de las ondas, sin quitarle protagonismo a la mirada.',
      'Проверьте контур волос на белом листе. В завершение добавьте самые тонкие волоски вокруг волн, сохраняя акцент на взгляде.', [
        ['M275 105 C323 11 386 1 437 30 C489 1 592 22 610 127 C625 206 633 293 633 381 C621 439 614 497 654 557', 104, 1510],
        ['M235 341 C213 433 181 512 172 607 C171 654 185 718 156 780', 61, 1200],
        ['M472 563 C419 596 349 626 356 693 C379 745 416 751 483 766 C543 726 601 716 655 759', 132, 1450]
      ]);

  window.LESSONS.push({
    id: 'jana',
    module: 'retrato',
    level: 'avanzado',
    title: { es: 'Jana junto a la puerta', ru: 'Яна у двери' },
    intro: {
      es: 'Un retrato en tres cuartos. Empezá por la puerta y la mano que la sostiene, y seguí los trazos de la lámina para dibujar la mirada de Jana y la caída de su pelo.',
      ru: 'Портрет в три четверти. Начните с двери и держащей её руки, затем по линиям образца прорисуйте взгляд Яны и ниспадающие волосы.'
    },
    reference: src,
    ink,
    steps
  });
}());
