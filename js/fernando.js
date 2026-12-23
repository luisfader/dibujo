/* Luis Fader Arte — Retrato de Fernando. Recorridos de la lámina a tinta, en coordenadas de 912 × 1024. */
(function () {
  const { path, fill } = window.G;
  const src = 'img/fernando.webp';
  const scale = 580 / 1024;
  const width = 912 * scale, height = 580;
  const x = (800 - width) / 2, y = 10;
  const steps = [];

  const map = d => d.replace(/(\d+) (\d+)/g, (_, px, py) =>
    `${(x + px * scale).toFixed(1)} ${(y + py * scale).toFixed(1)}`);
  const guide = (id, d, dur = 850) => path(map(d), { id, kind: 'guide', width: 1.1, dur });
  const ink = (d, w, dur = 850, lag = dur + 60) =>
    path(map(d), { kind: 'trace', width: w * scale, dur, lag, tip: w < 30 });
  const area = (d, dur = 900, lag = 450) => fill(map(d), { kind: 'trace', dur, lag });
  const add = (es, ru, draw, erase) => steps.push({ t: { es, ru }, draw, erase });

  // Encaje
  add('Encaja toda la cabeza en una forma de huevo inclinada. La parte ancha es el cráneo, a la izquierda; la estrecha baja hacia el mentón, a la derecha.',
      'Впишите всю голову в наклонную форму яйца. Широкая часть слева — это череп, узкая опускается вправо, к подбородку.', [
        guide('head', 'M22 350 C22 140 170 32 330 32 C500 32 640 110 655 300 C662 430 640 560 600 690 C560 740 440 720 330 660 C200 590 22 520 22 350 Z', 1900)
      ]);
  add('Traza el eje de la cara. Como Fernando está girado en tres cuartos, el eje se curva y queda muy cerca del borde derecho.',
      'Проведите ось лица. Голова Фернандо повёрнута в три четверти, поэтому ось изогнута и проходит совсем близко к правому краю.', [
        guide('axis', 'M520 105 Q600 290 625 480 Q628 600 560 716', 1100)
      ]);
  add('Marca la línea de los ojos, la base de la nariz y la boca. La oreja cabe entre las dos primeras líneas.',
      'Наметьте линию глаз, основание носа и рот. Ухо помещается между двумя первыми линиями.', [
        guide('axis', 'M100 358 L700 358'), guide('axis', 'M130 498 L655 498'), guide('axis', 'M505 580 L635 574', 480)
      ]);
  add('Sitúa los hombros con una sola diagonal larga. Sale de la nuca, pasa por debajo del mentón y cae hacia la derecha.',
      'Наметьте плечи одной длинной диагональю. Она начинается у затылка, проходит под подбородком и спускается вправо.', [
        guide('coat', 'M0 745 L75 622 Q400 730 510 800 Q620 880 655 1000', 1400)
      ]);

  // Contorno del rostro
  add('Dibuja el lado derecho de la cara desde la sien. Baja casi recto por el pómulo y mete la línea hacia dentro al llegar a la boca.',
      'Нарисуйте правый край лица от виска. Ведите линию по скуле почти прямо, а у рта уведите её внутрь.', [
        ink('M648 330 Q650 380 656 415 Q653 455 644 480 Q638 540 629 570 Q620 600 608 624', 13, 1500)
      ]);
  add('Redondea el mentón. Es una curva corta y firme que termina en una base casi horizontal.',
      'Скруглите подбородок. Это короткая уверенная дуга, которая переходит в почти горизонтальное основание.', [
        ink('M608 624 Q601 645 601 665 Q595 700 565 709 Q535 717 503 714', 16, 1150)
      ]);
  add('Sigue la mandíbula hacia la izquierda. Sube en una diagonal larga y gira hacia arriba hasta llegar debajo de la oreja.',
      'Продолжите линию челюсти влево. Поднимайтесь длинной диагональю, затем поверните вверх, к мочке уха.', [
        ink('M503 708 Q440 702 400 680 Q340 654 300 628 Q270 603 254 572 Q246 540 222 520 Q180 508 145 490', 18, 1900)
      ], ['head']);

  // Oreja
  add('Dibuja el contorno de la oreja con una curva abierta. Es más ancha arriba y se estrecha en el lóbulo.',
      'Нарисуйте контур уха открытой дугой. Вверху оно шире, к мочке сужается.', [
        ink('M208 385 Q188 350 150 348 Q112 350 109 380 Q111 430 142 488', 15, 1350)
      ]);
  add('Repite la curva por dentro para dar grosor al borde. Después oscurece el hueco del centro con rayas cortas.',
      'Повторите дугу внутри, чтобы показать толщину края. Затем затемните углубление в центре короткими штрихами.', [
        ink('M192 398 Q172 362 145 360 Q120 366 121 395 Q126 445 152 478', 17, 1200),
        area('M148 372 L185 382 L222 465 L216 505 L160 492 L132 440 Z')
      ]);

  // Gafas
  add('Dibuja el primer cristal de las gafas. Es casi un círculo, y la línea de los ojos pasa por encima de su centro.',
      'Нарисуйте первую линзу очков. Это почти круг, а линия глаз проходит чуть выше его центра.', [
        ink('M456 385 C452 350 475 332 505 332 C540 332 558 355 556 385 C552 408 535 420 505 421 C475 420 460 405 456 385', 17, 1700)
      ]);
  add('Une el puente y dibuja el otro cristal. Se ve más estrecho por el giro de la cabeza, y una parte sobresale de la cara.',
      'Проведите перемычку и нарисуйте вторую линзу. Из-за поворота головы она у́же и частично выступает за край лица.', [
        ink('M560 378 Q575 363 602 362', 15, 520),
        ink('M650 335 C675 332 690 350 687 372 C684 395 672 412 650 417 C630 418 615 405 606 385', 15, 1300)
      ]);
  add('Lleva la patilla desde el cristal hacia la oreja con dos líneas finas casi paralelas.',
      'Проведите дужку от линзы к уху двумя тонкими, почти параллельными линиями.', [
        ink('M458 382 L438 393 L350 379 L285 365', 13, 900), ink('M442 396 L434 402 L350 381', 9, 600)
      ]);

  // Mirada
  add('Dentro del cristal, dibuja los párpados del ojo izquierdo. El de arriba es una curva marcada; el de abajo es casi plano.',
      'Внутри линзы нарисуйте веки левого глаза. Верхнее — выразительная дуга, нижнее почти прямое.', [
        ink('M432 359 Q455 341 482 342 Q510 343 519 356 L530 378', 9, 950),
        ink('M432 359 L453 372 Q480 381 518 376', 9, 800),
        ink('M423 354 Q442 334 480 331', 12, 600)
      ]);
  add('Oscurece el iris y la pupila, y reserva un brillo blanco. Fíjate en que está pegado al lado izquierdo: Fernando nos mira de reojo.',
      'Затемните радужку и зрачок, оставив белый блик. Обратите внимание: зрачок смещён влево, Фернандо смотрит на нас искоса.', [
        area('M450 340 L498 340 L500 378 L456 380 Z', 1100)
      ]);
  add('Dibuja el otro ojo en sombra. Basta con una mancha oscura y un pequeño blanco a la derecha.',
      'Нарисуйте второй глаз в тени. Достаточно тёмного пятна и маленького белого участка справа.', [
        area('M578 345 L642 336 L647 383 L604 387 L578 362 Z', 1100)
      ]);
  add('Traza la ceja izquierda con rayas cortas y muy juntas. Empieza fina en la sien y engrósala al acercarte a la nariz.',
      'Прорисуйте левую бровь короткими плотными штрихами. Начните тонко у виска и утолщайте её к переносице.', [
        ink('M408 306 Q445 298 482 310 L556 320', 34, 1400)
      ]);
  add('Dibuja la otra ceja. Baja hacia la nariz, y esa inclinación es la que da seriedad al gesto.',
      'Нарисуйте вторую бровь. Она опускается к носу, и именно этот наклон делает выражение серьёзным.', [
        ink('M650 308 L612 324 L584 318', 38, 950)
      ]);
  add('Añade rayas muy ligeras junto a la ceja, en el entrecejo, dentro del cristal y debajo de las gafas.',
      'Добавьте очень лёгкие штрихи у брови, на переносице, внутри линзы и под очками.', [
        area('M388 298 L460 298 L470 345 L420 358 L388 314 Z'), area('M558 305 L586 305 L584 350 L562 345 Z'),
        area('M456 335 L556 335 L556 418 L456 418 Z'), area('M425 420 L490 418 L480 440 L430 455 Z')
      ]);

  // Nariz y boca
  add('Baja el lado de la nariz desde el puente de las gafas. La línea se abre hacia la derecha hasta tocar el contorno.',
      'Проведите боковую грань носа от перемычки очков. Линия уходит вправо и касается контура лица.', [
        ink('M590 370 Q608 385 616 415 Q622 445 645 466', 14, 1100)
      ]);
  add('Cierra la nariz por abajo: una curva para la aleta, un trazo oscuro para la fosa y una línea suave hacia la punta.',
      'Завершите нос снизу: дуга для крыла, тёмный штрих для ноздри и мягкая линия к кончику.', [
        ink('M546 476 Q533 505 558 508', 13, 650), ink('M568 502 Q585 494 604 498', 14, 560),
        ink('M600 505 Q628 508 640 486', 20, 650)
      ]);
  add('Raya el plano de la nariz que está en sombra. Usa líneas diagonales paralelas y deja que respire el papel entre ellas.',
      'Заштрихуйте теневую грань носа. Ведите параллельные диагонали и оставляйте между ними просветы бумаги.', [
        area('M600 372 L655 340 L660 430 L645 470 L612 440 Z', 1200)
      ]);
  add('Dibuja la línea que une los labios desde la comisura izquierda. Después marca el borde del labio superior.',
      'Проведите линию смыкания губ от левого уголка. Затем обозначьте край верхней губы.', [
        ink('M511 582 L555 581 Q585 573 610 576', 9, 950),
        ink('M514 580 L558 556 Q578 547 596 557 L622 550', 9, 950)
      ]);
  add('Raya el labio superior, que queda más oscuro. En el inferior, unas pocas líneas cortas bastan para darle volumen.',
      'Заштрихуйте верхнюю губу, она темнее. На нижней хватит нескольких коротких линий, чтобы передать объём.', [
        area('M508 588 L512 572 L560 548 L625 545 L622 606 L540 610 L540 592 Z', 1100)
      ]);
  add('Pon la sombra debajo del labio y en el lado derecho de la boca. Las rayas siguen la misma diagonal que en la nariz.',
      'Положите тень под нижней губой и справа от рта. Штрихи идут по той же диагонали, что и на носу.', [
        area('M540 603 L615 603 L600 642 L522 655 L526 630 Z'),
        area('M580 503 L645 498 L632 575 L618 606 L610 560 L580 545 Z')
      ]);
  add('Añade las marcas pequeñas de la mejilla y de la comisura. Modela el mentón con una sombra suave.',
      'Добавьте мелкие штрихи на щеке и у уголка рта. Смоделируйте подбородок мягкой тенью.', [
        area('M490 480 L536 480 L534 575 L510 600 L484 598 Z'), area('M540 645 L606 620 L603 690 L565 714 L540 704 Z')
      ], ['axis']);

  // Cabello
  add('Traza la silueta del cabello desde la nuca hasta la sien derecha. La curva es amplia y el punto más alto queda a la izquierda.',
      'Проведите силуэт волос от затылка до правого виска. Дуга широкая, а её высшая точка смещена влево.', [
        ink('M42 238 L68 240 Q92 210 112 162 Q150 100 200 72 Q240 38 290 32 Q360 32 450 52 Q560 75 600 100 Q640 130 656 170', 17, 2200)
      ]);
  add('Baja por detrás de la cabeza. El cabello se redondea en la nuca y termina debajo de la oreja.',
      'Опуститесь по задней части головы. Волосы округляются на затылке и заканчиваются под ухом.', [
        ink('M62 245 Q22 310 20 395 Q24 445 55 478 Q85 502 126 507', 17, 1500)
      ]);
  add('Dibuja el borde del cabello sobre la frente. Se abre a los dos lados de la raya y deja la frente grande y clara.',
      'Нарисуйте линию волос надо лбом. Волосы расходятся по обе стороны от пробора, открывая большой светлый лоб.', [
        ink('M500 114 Q450 112 420 131 Q392 160 382 200', 15, 950),
        ink('M530 106 Q560 165 625 190 Q645 240 654 312', 17, 1200)
      ]);
  add('Marca la curva que rodea la sien izquierda. Dentro quedará un hueco blanco, sin rayas.',
      'Обозначьте дугу вокруг левого виска. Внутри останется белый участок без штриховки.', [
        ink('M352 180 Q287 222 278 272 Q280 325 306 348 L332 345', 18, 1200)
      ]);
  add('Dibuja los dos mechones sueltos que caen sobre la sien. Cada uno es una S larga que se afina en la punta.',
      'Нарисуйте две свободные пряди, спадающие на висок. Каждая — длинная S, сужающаяся к кончику.', [
        ink('M395 150 Q345 205 338 260 Q344 310 353 340 L342 366', 28, 1250),
        ink('M398 170 Q362 235 377 290 Q384 340 362 374', 28, 1250)
      ]);
  add('Oscurece el cabello del lado derecho. Los trazos salen de la raya y caen hacia la sien. Termina con unas puntas sueltas.',
      'Затемните волосы справа. Штрихи начинаются у пробора и спускаются к виску. В конце добавьте несколько выбившихся кончиков.', [
        ink('M505 85 Q590 100 622 165 Q648 230 655 305', 48, 1500, 700), ink('M530 80 Q610 105 645 180', 44, 1100),
        ink('M650 150 L675 177', 14, 350), ink('M656 195 L678 226', 14, 350), ink('M655 235 Q665 285 690 298', 20, 550)
      ]);
  add('Peina la parte de arriba con líneas largas, desde la raya hacia atrás. Deja franjas claras: son el brillo del cabello.',
      'Прочешите верхнюю часть длинными линиями от пробора назад. Оставляйте светлые полосы — это блеск волос.', [
        ink('M505 85 Q380 45 280 58 Q165 105 95 235', 56, 1700, 900),
        ink('M490 100 Q360 75 255 130 Q160 200 125 320', 60, 1700)
      ]);
  add('Sigue con los mechones que bajan hacia la oreja. Las líneas se curvan alrededor de la sien y se juntan al final.',
      'Продолжите пряди, спускающиеся к уху. Линии огибают висок и сходятся внизу.', [
        ink('M425 105 Q310 130 240 200 Q185 260 180 335', 64, 1600, 900),
        ink('M385 135 Q290 180 245 265 Q235 320 290 350', 58, 1500)
      ]);
  add('Rellena la parte de atrás con trazos verticales que siguen la forma del cráneo.',
      'Заполните заднюю часть вертикальными штрихами, следуя форме черепа.', [
        ink('M85 235 Q42 310 48 400 Q62 455 112 488', 62, 1500, 800), ink('M120 250 Q82 330 92 480', 60, 1400)
      ]);
  add('Repasa las zonas más oscuras: encima de la oreja y en la nuca. Superpón rayas sin tapar del todo el papel.',
      'Усильте самые тёмные места: над ухом и на затылке. Накладывайте штрихи слоями, но не закрывайте бумагу полностью.', [
        ink('M118 325 Q200 325 245 365 L325 368', 56, 1300, 700),
        area('M60 420 L110 380 L132 505 L70 495 Z')
      ]);

  // Cuello y abrigo
  add('Baja la línea de la nuca y raya el cuello debajo de la mandíbula. Esas diagonales separan la cara del cuello.',
      'Опустите линию задней части шеи и заштрихуйте шею под челюстью. Эти диагонали отделяют лицо от шеи.', [
        ink('M126 492 L120 574', 15, 600), area('M126 505 L172 555 L168 582 L122 574 Z'),
        area('M142 490 L235 520 L262 580 L300 640 L270 625 L140 530 Z')
      ]);
  add('Dibuja el borde superior del cuello de la camisa. Rodea la nuca y pasa por debajo del mentón, donde la línea se hace más gruesa.',
      'Нарисуйте верхний край воротника рубашки. Он огибает шею и проходит под подбородком, где линия становится толще.', [
        ink('M88 624 L104 574 Q190 590 290 641 Q380 696 500 724', 20, 1700)
      ]);
  add('Cierra el cuello por delante con una línea vertical corta. Añade dos o tres rayas finas y deja el resto en blanco.',
      'Замкните воротник спереди короткой вертикальной линией. Добавьте две-три тонкие линии, остальное оставьте белым.', [
        ink('M502 710 L510 738 L511 800', 14, 700), area('M365 685 L505 725 L506 775 L420 745 Z')
      ]);
  add('Traza el borde del abrigo sobre la diagonal que encajaste al principio.',
      'Проведите край пальто по диагонали, которую вы наметили в начале.', [
        ink('M0 745 L42 692 Q58 625 80 622 Q220 668 300 695 Q420 742 510 800', 15, 1800),
        ink('M510 800 Q600 870 640 950 Q660 985 656 1004', 17, 1100)
      ], ['coat']);
  add('Empieza la textura del abrigo junto al borde. Haz rayas cortas y apretadas que sigan la dirección del hombro.',
      'Начните фактуру пальто у края. Делайте короткие плотные штрихи по направлению плеча.', [
        ink('M65 655 Q300 705 505 820 L600 900', 66, 1700, 900), ink('M40 710 Q300 755 520 865 L630 965', 66, 1700)
      ]);
  add('Baja hacia el centro del abrigo. Alarga las rayas y sepáralas poco a poco para aclarar el tono.',
      'Спускайтесь к середине пальто. Удлиняйте штрихи и постепенно разводите их, чтобы тон светлел.', [
        ink('M0 765 Q280 800 510 915 L640 1000', 66, 1700, 900), ink('M0 815 Q250 850 480 955 L600 1010', 66, 1700)
      ]);
  add('Termina con pocas líneas muy ligeras. Deja que el dibujo se pierda en el papel, sin cerrar el borde de abajo.',
      'Завершите несколькими очень лёгкими линиями. Пусть рисунок растворяется в бумаге, нижний край не замыкайте.', [
        ink('M0 870 Q250 910 500 1000', 70, 1500, 800), ink('M0 925 Q200 950 420 1010', 60, 1300)
      ]);
  add('Aléjate y compara la mirada, la inclinación de las cejas y los tres tonos: cabello, abrigo y cara. Ajusta lo que falte y firma tu retrato.',
      'Отойдите и сравните взгляд, наклон бровей и три тона: волосы, пальто и лицо. Поправьте, что нужно, и подпишите свой портрет.', [
        fill(map('M0 0 L912 0 L912 1024 L0 1024 Z'), { kind: 'trace', dur: 950 })
      ]);

  window.LESSONS.push({
    id: 'fernando',
    module: 'retrato',
    level: 'avanzado',
    title: { es: 'Retrato de Fernando', ru: 'Портрет Фернандо' },
    intro: {
      es: 'Dibuja a Fernando en tres cuartos, con gafas redondas y mirada de reojo. Vas a practicar el giro de la cabeza y a construir los tonos solo con rayas, como en mi dibujo a tinta. Empieza a lápiz y repasa con un bolígrafo o un rotulador fino.',
      ru: 'Нарисуйте Фернандо в три четверти, в круглых очках и со взглядом искоса. Вы потренируетесь передавать поворот головы и строить тон одной штриховкой, как в моём рисунке тушью. Начните карандашом, затем обведите ручкой или тонким линером.'
    },
    reference: src,
    ink: { src, x, y, width, height },
    steps
  });
}());
