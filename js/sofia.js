/* Sofía · retrato de frente y acuarela
   Las dos láminas cuadradas comparten escala y encuadre. Las rutas siguen
   el lápiz o el pincel en las coordenadas del original (1254 × 1254). */
(function () {
  const { path, fill, paper, circleD, rectD } = window.G;
  const line = 'img/sofia.webp', painted = 'img/sofia-acuarela.webp';
  const size = 542, scale = size / 1254, x = (800 - size) / 2, y = 12;
  const bounds = { width: size, height: size, x, y };
  const full = rectD(x, y, size, size);
  const map = d => d.replace(/(-?\d+) (-?\d+)/g, (_, a, b) =>
    (x + a * scale).toFixed(2) + ' ' + (y + b * scale).toFixed(2));
  const stroke = (d, w, dur = 800, lag = dur + 60, strength = 1) =>
    path(map(d), { kind: 'trace', width: w * scale, dur, lag, strength, tip: w < 36 });
  const guide = (id, d, dur = 820) => path(map(d),
    { id, dur, kind: 'guide', width: 1.05, color: '#aaa6a4' });
  const area = (d, strength = 1, dur = 900, lag = 540) =>
    fill(map(d), { kind: 'trace', strength, dur, lag });
  const finish = () => fill(full, { kind: 'trace', dur: 950 });
  const curls = (...ds) => ds.map(d => stroke(d, 40, 1200, 620));
  const lineal = [], color = [];
  const draw = (es, ru, items, erase) => lineal.push({ t: { es, ru }, draw: items, erase });
  const wash = (es, ru, ...items) => color.push({ t: { es, ru }, draw: items });
  const jawL = 'M447 474 C441 510 461 550 468 600 C481 662 488 708 536 744';
  const jawR = 'M536 744 C612 800 630 818 674 815 C723 815 726 807 800 751 C878 694 857 633 887 520 Q891 493 885 465';
  const neckline = 'M545 887 C595 928 641 911 663 941 Q675 954 680 1035 M688 1035 Q689 949 705 937 C734 917 813 918 840 856';
  const collar = 'M530 994 Q594 1024 683 1034 Q803 1029 875 963 Q851 934 840 856';
  const shoulderL = 'M14 1190 Q31 1073 85 1032 Q128 997 163 1029';
  const shoulderR = 'M874 961 Q932 999 1023 1020 Q1054 1013 1070 1029 C1125 981 1213 1047 1235 1197';

  // El perfil compartido de los bucles mantiene la tela en reserva.
  const aboveFabric = map('M1 1 L1253 1 L1253 983 L1040 1019 Q951 1010 874 960 L838 851 L568 898 ' +
    'Q563 975 500 1005 C452 1055 531 1099 537 1036 Q548 1082 498 1084 Q473 1084 451 1058 ' +
    'C384 1124 480 1179 503 1100 Q523 1104 508 1135 Q482 1168 437 1159 ' +
    'C495 1212 445 1263 376 1249 L369 1194 C410 1259 473 1209 410 1176 ' +
    'Q344 1159 344 1102 Q308 1149 339 1185 Q381 1207 381 1174 ' +
    'Q389 1214 336 1208 Q252 1268 249 1156 Q145 1214 166 1021 L1 998 Z');
  const onHair = items => items.flat(Infinity).map(i => ({ ...i, clip: aboveFabric }));
  const drawCurl = (es, ru, items) => draw(es, ru, onHair(items));
  const tintCurls = (es, ru, ...items) => wash(es, ru, ...onHair(items));

  // Encaje y proporciones
  draw('Deja sitio para los rizos a la izquierda y para los hombros abajo. Dibuja un óvalo algo más alto que ancho. Estrecha la parte inferior para el mentón.',
    'Оставьте место слева для локонов, внизу для плеч. Наметьте овал лица чуть выше, чем шире. Сузьте его внизу к подбородку.',
    [guide('oval', 'M668 190 C503 190 424 335 447 485 C470 684 563 814 668 814 C773 814 864 684 887 485 C910 334 831 190 668 190 Z', 1850)]);
  draw('Traza un eje desde la frente al mentón. Cruza el óvalo a la altura de los ojos con una horizontal muy ligera.',
    'Проведите ось ото лба к подбородку. На уровне глаз пересеките овал лёгкой горизонтальной линией.',
    [guide('axis', 'M667 159 L667 840'), guide('eyes', 'M413 467 L924 467')]);
  draw('Marca los extremos de los ojos. Entre los lagrimales cabe casi otro ojo. Añade dos líneas cortas para la base de la nariz y la unión de los labios.',
    'Отметьте уголки глаз. Между внутренними уголками поместится ещё почти один глаз. Наметьте короткими линиями основание носа и линию смыкания губ.',
    [guide('eyes', 'M498 448 L498 489 M608 448 L608 489 M711 448 L711 489 M820 448 L820 489'),
      guide('nose', 'M596 620 L732 620', 570), guide('mouth', 'M565 677 L779 677', 570)]);
  draw('Encaja el cabello con dos curvas amplias. La raya se desplaza a la derecha del papel. A la izquierda, los rizos bajan más y cubren parte del hombro.',
    'Двумя большими дугами наметьте объём волос. Пробор смещён вправо от центра листа. Слева локоны длиннее и закрывают часть плеча.',
    [guide('hair', 'M777 60 C563 4 291 147 207 429 Q105 699 160 940 Q205 1133 374 1196', 1480),
      guide('hair', 'M777 60 C1046 182 1092 554 1045 762 L1015 1008', 1150)]);
  draw('Desde la sien izquierda baja por el pómulo. Lleva la curva hacia dentro al llegar a la mandíbula. Deja que la línea cambie de dirección con suavidad.',
    'От левого виска опуститесь к скуле. На уровне нижней челюсти плавно поверните линию внутрь.',
    [stroke(jawL, 19, 1700)]);
  draw('Redondea el mentón con un tramo casi horizontal. Sube hacia la otra sien. Compara los dos lados antes de borrar el óvalo.',
    'Скруглите подбородок, оставив внизу почти горизонтальный участок. Поднимитесь к другому виску. Сравните стороны и сотрите овал.',
    [stroke(jawR, 24, 2380),
      stroke('M469 587 Q490 705 537 745 Q622 818 670 815 Q714 815 745 793 Q835 730 856 675 L875 584', 25, 1150)], ['oval']);
  draw('Dibuja los lóbulos entre el pelo y las mejillas. Añade una curva interior corta en cada oreja. La de la derecha se ve un poco más.',
    'Между волосами и щеками нарисуйте мочки ушей. Внутри каждого уха добавьте короткий изгиб. Правое ухо видно чуть лучше.',
    [stroke('M420 503 C405 538 431 607 466 598', 19, 960),
      stroke('M434 492 Q420 527 451 549', 34, 660),
      stroke('M875 587 Q911 604 933 488', 22, 940),
      stroke('M905 478 Q928 514 888 540 M915 493 Q915 534 898 549', 29, 780)]);
  draw('Construye cada ceja con dos arcos suaves. Empieza con pelitos que suben junto a la nariz. Hacia la sien, inclínalos y afina la punta.',
    'Наметьте брови двумя мягкими дугами. У переносицы волоски направлены вверх. Ближе к вискам наклоните штрихи и сузьте кончики.',
    [stroke('M614 442 Q603 427 549 419 L506 415', 24, 1280),
      stroke('M694 438 Q736 411 802 401 Q825 401 845 416', 26, 1420)]);

  // La mirada. Primero los bordes, después la pupila y los pelos.
  draw('En el ojo de la izquierda, dibuja el párpado superior desde el lagrimal. Vuelve por abajo con una curva más plana y fina.',
    'Нарисуйте верхнее веко левого глаза от внутреннего уголка. Вернитесь по нижнему веку более пологой и тонкой дугой.',
    [stroke('M607 485 Q554 417 495 475', 15, 1030), stroke('M495 475 Q537 505 581 485 L607 485', 11, 940)]);
  draw('Dibuja el segundo ojo. Alinea los centros con la guía y mira cómo la comisura exterior se eleva ligeramente.',
    'Нарисуйте второй глаз. Выровняйте центры глаз по направляющей. Обратите внимание, что внешний уголок немного приподнят.',
    [stroke('M711 482 C736 436 777 431 820 463', 14, 1020),
      stroke('M820 463 Q791 496 741 481 Q720 477 711 482', 12, 910)]);
  draw('Traza los iris. Oculta el arco de arriba bajo el párpado superior y deja visible la curva inferior. Comprueba que miren de frente.',
    'Нарисуйте радужки. Верхнюю часть дуги скройте под веком, а нижнюю оставьте видимой. Проверьте, что взгляд направлен прямо.',
    [stroke('M535 456 C526 500 584 500 575 453', 13, 930),
      stroke('M743 451 C738 492 795 495 783 448', 13, 930)], ['eyes']);
  draw('Oscurece cada pupila alrededor de un pequeño reflejo blanco. Añade líneas finas desde la pupila hacia el borde del iris.',
    'Затемните зрачки вокруг маленьких белых бликов. Проведите тонкие штрихи от зрачка к краю радужки.',
    [555, 764].map((cx, i) => fill(circleD(x + cx * scale, y + (i ? 461 : 467) * scale, 24 * scale),
      { kind: 'trace', dur: 1020, lag: 780 })));
  draw('Refuerza las pestañas superiores desde la raíz. Curva cada trazo hacia fuera y levanta el lápiz al final para que la punta quede fina.',
    'Усильте верхние ресницы у корней. Ведите штрих наружу по дуге. В конце отрывайте карандаш от бумаги, чтобы кончик получился тонким.',
    [stroke('M599 472 Q566 430 521 451 Q492 475 474 455', 26, 1380),
      stroke('M721 464 Q765 418 808 448 Q827 460 846 444', 29, 1420)]);
  draw('Sugiere el pliegue de cada párpado. Deja más espacio entre las pestañas de abajo y hazlas más cortas que las superiores.',
    'Наметьте складки век. Нижние ресницы сделайте короче верхних и оставьте между ними больше промежутков.',
    [stroke('M487 481 Q521 519 598 490', 30, 1040), stroke('M722 489 Q788 507 820 468', 28, 1020),
      stroke('M635 490 Q622 424 518 440 L478 459', 29, 1090),
      stroke('M682 483 Q696 421 806 432 L851 450', 29, 1100)]);
  draw('Insinúa el puente de la nariz con una línea casi imperceptible. Interrúmpela antes de llegar a la punta para dejar pasar la luz.',
    'Едва заметной линией обозначьте спинку носа. Прервите её, не доходя до кончика, чтобы сохранить свет.',
    [stroke('M636 494 Q643 522 642 552', 17), stroke('M633 566 L628 584 M687 558 L698 580', 13, 660)]);
  draw('Rodea las aletas con dos curvas. Oscurece solo las fosas nasales y une sus bordes interiores con un arco suave.',
    'Двумя дугами наметьте крылья носа. Затемните только ноздри. Соедините их внутренние края мягкой дугой.',
    [stroke('M621 571 Q599 612 637 622', 19), stroke('M705 569 Q735 610 694 619', 19),
      stroke('M625 606 Q641 602 658 621 Q669 631 685 612 L704 606', 25, 1280)], ['nose']);
  draw('Dibuja la línea que une los labios. Baja un poco en el centro y vuelve a subir hacia las comisuras para dar a Sofía una sonrisa leve.',
    'Проведите линию смыкания губ. Слегка опустите её посередине и приподнимите в уголках, чтобы у Софии появилась лёгкая улыбка.',
    [stroke('M577 673 C605 683 638 677 670 682 Q737 681 764 663', 12, 1600)], ['mouth']);
  draw('Marca el arco de Cupido con dos cimas suaves. El labio inferior es más redondo. Curva los pequeños trazos siguiendo su volumen.',
    'Наметьте два мягких изгиба над верхней губой. Нижняя губа округлее. Изгибайте короткие штрихи по её форме.',
    [stroke('M575 674 C622 674 634 649 665 666 C686 649 722 674 766 663', 18, 1230),
      stroke('M585 674 Q657 764 757 666', 18, 1080),
      area('M568 635 L776 635 L776 731 L568 731 Z')], ['axis']);
  draw('Completa los trazos finos en los lagrimales, bajo la nariz y en las comisuras. Comprueba que los reflejos de los ojos sigan blancos.',
    'Уточните внутренние уголки глаз, основание носа и уголки губ. Убедитесь, что блики в глазах остались белыми.',
    [area('M468 448 L508 406 L662 384 L857 381 L860 525 L469 524 Z'),
      area('M589 489 L742 494 L742 650 L589 650 Z'), area('M418 504 L441 489 L473 595 L438 603 Z M890 480 L931 481 L905 590 L872 591 Z')]);

  // Cuello y dirección de los hombros
  draw('Arranca el cuello detrás de la mandíbula, a ambos lados. Deja un poco más de aire a la derecha. Unas líneas muy tenues bajo el mentón sugieren la sombra.',
    'Наметьте шею по обе стороны за линией челюсти. Справа оставьте чуть больше места. Под подбородком обозначьте тень едва заметными штрихами.',
    [stroke('M532 738 Q546 799 538 849', 16, 1040),
      stroke('M828 725 Q819 787 831 863', 18, 1070),
      area('M538 754 Q674 873 818 742 L805 886 L603 892 Z', 1, 960)]);
  draw('Guía los hombros con dos líneas que bajan desde el cuello. A la izquierda, usa un trazo muy ligero. Después lo cubrirá el cabello.',
    'От основания шеи проведите две наклонные линии плеч. Слева едва касайтесь бумаги. Позже эту линию закроют волосы.',
    [guide('shoulders', 'M538 858 Q505 947 365 988 L134 1022 Q37 1040 21 1178', 1340),
      guide('shoulders', 'M830 863 Q841 958 934 987 L1094 1027 Q1201 1055 1233 1180', 1340)]);

  // Mechones. El contorno de cada onda precede a los trazos interiores.
  draw('Sitúa la raya a la derecha del eje de la nariz. Desde allí, abre dos abanicos de líneas sobre la frente. Afina cada pelo al separarte de la raíz.',
    'Расположите пробор справа от оси носа. От него наметьте над лбом два веера линий. К концу каждого штриха уменьшайте нажим.',
    [stroke('M755 209 Q714 166 680 189 Q623 191 587 257', 28, 1430),
      stroke('M757 214 Q702 250 650 231 Q616 227 590 261', 35, 1220),
      stroke('M735 236 Q816 215 850 277', 46, 1120),
      area('M579 272 L599 193 L686 166 L778 199 L860 230 L844 294 L736 274 Z')]);
  draw('Dibuja el volumen de la coronilla. Desde la raya sube en una curva y rodea la parte superior de la cabeza. No aprietes al llegar al borde.',
    'Наметьте объём на макушке. От пробора поднимитесь по дуге и обогните верхнюю часть головы. У внешнего края ослабьте нажим.',
    [stroke('M753 214 C803 103 742 32 649 18 C483 -1 417 135 351 195', 33, 2240),
      stroke('M339 195 Q339 125 421 105 Q440 58 499 43 C598 7 725 -13 780 51', 27, 1540),
      stroke('M776 55 Q799 158 754 213', 33, 1130)], ['hair']);
  draw('Traza la gran onda sobre la frente. Baja hacia la sien izquierda y regresa en una curva larga por encima de la ceja. Observa dónde cambia de dirección.',
    'Проведите большую волну надо лбом. Опуститесь к левому виску и вернитесь длинной дугой над бровью. Заметьте место, где изгиб меняет направление.',
    [stroke('M755 211 C799 48 591 -2 494 220 C430 344 362 328 277 335', 32, 2190),
      stroke('M589 241 C595 458 377 427 338 364 Q224 330 208 429', 34, 1960),
      stroke('M204 411 C169 343 283 308 355 354 Q475 431 543 266', 31, 1590)]);
  draw('Añade las cintas interiores de la onda. Se juntan donde el pelo se pliega y se separan en la parte que recibe la luz.',
    'Добавьте линии внутри волны. Сближайте их на сгибах и разводите там, где локон обращён к свету.',
    [curls('M759 178 C755 91 601 32 505 229 Q412 388 316 340',
      'M755 199 C711 71 558 132 504 274 Q448 397 365 351',
      'M755 198 Q652 95 577 269 Q506 468 307 341'),
      area('M274 330 C376 317 433 282 504 180 Q642 6 784 104 L765 242 L588 256 Q570 413 449 418 Q366 421 274 330 Z')]);
  draw('Completa los mechones de atrás. Sigue el contorno de la coronilla hasta el primer bucle suelto de la izquierda y conserva claros entre los arcos.',
    'Завершите дальние пряди. От макушки дойдите до первого свободного завитка слева. Сохраните светлые промежутки между дугами.',
    [curls('M713 69 Q616 20 440 124 L334 204 Q261 221 292 329',
      'M599 66 Q457 124 369 196 Q235 233 232 312 L248 349',
      'M507 122 Q365 177 299 334'),
      area('M167 325 L259 197 L335 170 L404 61 L601 1 L770 1 L772 211 L762 226 L594 257 Q584 396 492 418 L379 428 L239 385 L180 430 Z')]);
  draw('Sobre la oreja izquierda, haz que un mechón pase por delante de otro. Primero dibuja el arco exterior. Vuelve hacia la sien dejando una franja clara.',
    'Над левым ухом одна прядь проходит перед другой. Сначала нарисуйте внешний изгиб. Возвращаясь к виску, оставьте светлую полоску.',
    [stroke('M507 412 C377 528 250 353 209 508 Q191 545 228 567', 24, 1640),
      stroke('M523 404 C353 478 278 304 162 457 Q111 541 203 554', 32, 1900),
      curls('M493 422 C398 491 254 378 228 535 Q242 573 299 599',
        'M444 454 Q221 487 319 605'),
      area('M129 343 L256 341 L448 396 L553 390 L473 479 L307 602 L185 559 L124 533 Z')]);
  draw('Desde la sien, lleva el rizo hacia la mejilla y después hacia fuera. Crea profundidad detrás de la oreja con líneas más juntas.',
    'От виска направьте локон к щеке, а затем наружу. За ухом сблизьте линии, чтобы показать глубину.',
    [curls('M460 453 C302 521 248 614 389 649 Q526 684 434 775',
      'M444 482 C349 524 313 572 424 622 Q493 645 473 714',
      'M443 488 Q346 522 449 623 L487 686'),
      area('M302 487 L457 449 L475 602 L502 691 L385 651 L223 586 Z')]);
  draw('Amplía la onda del lado izquierdo. Deja un pequeño hueco ovalado entre el bucle exterior y la onda que baja sobre el hombro.',
    'Расширьте волну слева. Оставьте овальный просвет между внешним завитком и прядью, спускающейся на плечо.',
    [stroke('M207 553 C198 595 95 574 142 676 C46 721 98 778 114 769 Q61 867 198 869', 29, 1920),
      curls('M231 574 C252 694 57 608 169 544',
        'M276 581 C316 684 144 631 112 737 Q104 822 172 861',
        'M314 598 Q349 645 244 689 Q113 736 186 865'),
      area('M50 689 L135 553 L228 551 L327 588 Q373 650 220 736 L195 871 L107 884 L69 813 Z')]);
  draw('Repite la forma de una S más ancha. Separa las ondas con grupos de trazos curvos. Reserva una zona blanca en cada vuelta.',
    'Повторите более широкий S-образный изгиб. Разделяйте волны группами дугообразных штрихов. Оставляйте белый участок на каждом повороте.',
    [curls('M323 607 Q397 674 253 716 C96 772 207 883 271 896',
      'M369 637 Q504 717 305 754 C171 777 183 906 333 925',
      'M385 645 C641 813 198 726 280 901',
      'M481 688 Q522 758 421 784 Q260 816 336 917'),
      area('M148 595 L367 596 L496 645 L496 752 L356 897 L283 927 L159 865 Z')]);
  drawCurl('Junto al cuello, curva el cabello hacia delante. Dibuja el borde del mechón sobre el vestido y vuelve hacia arriba por su interior.',
    'У шеи выведите прядь вперёд. Обведите локон поверх платья и вернитесь вверх по его внутренней стороне.',
    [curls('M520 738 C457 824 565 807 547 943 Q542 959 492 992',
      'M488 747 Q456 821 535 850 Q565 934 480 987',
      'M437 760 Q366 840 465 872 Q577 911 490 991',
      'M370 800 Q326 866 431 894 Q515 927 475 1018'),
      area('M305 794 L493 681 L551 743 L545 846 Q594 958 478 1009 L345 934 Z')]);
  drawCurl('Baja con dos bucles grandes por delante del hombro. Para que el cabello conserve movimiento, deja un rizo más abierto que el otro.',
    'Спустите два крупных локона перед плечом. Чтобы сохранить движение волос, один завиток сделайте свободнее другого.',
    [curls('M181 855 C209 908 72 884 126 962 Q132 978 167 981',
      'M221 887 C299 970 123 978 171 1085 Q198 1219 264 1142',
      'M298 919 Q353 969 238 1007 Q169 1064 247 1130',
      'M358 931 Q420 987 318 1044 C223 1103 232 1250 344 1210'),
      area('M80 882 L213 843 L388 912 L362 1045 L250 1160 Q145 1198 168 1013 L74 990 Z')]);
  drawCurl('Afina las puntas de los rizos inferiores. Vuelve sobre las curvas solo donde un mechón entra por detrás de otro.',
    'Сузьте кончики нижних локонов. Усиливайте изгибы только там, где одна прядь уходит за другую.',
    [curls('M338 930 C431 992 253 1029 253 1164 Q259 1246 367 1204',
      'M446 926 Q485 998 380 1075 C250 1187 452 1136 430 1215 Q405 1254 378 1212',
      'M486 997 Q463 1093 541 1044 M438 1060 Q376 1167 503 1113'),
      area('M175 828 L461 860 L501 990 L550 1083 L530 1174 L470 1253 L264 1253 L255 1153 Q150 1210 167 1021 Z'),
      area('M1 551 L305 410 L468 418 L545 836 Q612 954 470 1009 L166 1012 L45 997 Z')]);

  drawCurl('Desde la raya, pasa al lado derecho. Dibuja tres arcos que se abren hacia la sien. Aquí el cabello queda más cerca de la cabeza.',
    'От пробора перейдите к правой стороне. Нарисуйте три дуги, расходящиеся к виску. Здесь волосы прилегают к голове плотнее.',
    [curls('M733 20 Q827 23 825 72 Q906 94 914 157 Q1033 269 975 317',
      'M766 198 Q792 3 912 148 Q986 236 963 300',
      'M762 198 Q855 68 963 301'),
      area('M678 1 L903 1 L1023 213 L1008 321 L928 317 L771 244 L741 217 Z')]);
  drawCurl('Peina las líneas hacia atrás desde la frente. Dibuja una cinta sobre la oreja y otra que se pierde detrás de ella.',
    'Направьте линии ото лба назад. Одну прядь проведите над ухом, другую уведите за ухо.',
    [curls('M733 236 Q840 183 880 285 C931 377 1067 283 1045 449',
      'M800 217 Q874 220 893 322 Q922 388 998 406 Q1066 417 1045 489',
      'M835 258 Q898 457 998 470 L1062 513',
      'M849 260 Q891 456 923 479 L995 487'),
      area('M717 168 L921 154 L1079 334 L1097 479 L1023 508 L895 491 L806 331 Z')]);
  drawCurl('Detrás de la oreja, baja el rizo hasta el cuello. Estrecha los pliegues en la zona de sombra. Deja dos arcos libres en el borde exterior.',
    'Из-за уха спустите локон до шеи. Сблизьте линии в тени. У внешнего края оставьте две свободные дуги.',
    [curls('M932 484 C969 575 851 650 860 734 Q861 802 950 820',
      'M968 480 Q1017 566 926 652 Q847 753 969 808',
      'M1028 481 C1166 518 1103 601 1044 679',
      'M1032 496 Q1125 566 1037 655 Q1030 706 1105 750'),
      area('M871 446 L1089 474 L1141 595 L1033 711 L950 838 L819 755 Z')]);
  drawCurl('Termina el rizo sobre el hombro derecho. Alterna dos vueltas hacia dentro con una pequeña punta hacia fuera. Revisa las uniones junto a las orejas.',
    'Закончите локон на правом плече. После двух витков внутрь слегка отогните кончик наружу. Проверьте переходы у ушей.',
    [curls('M987 624 C972 764 1106 775 1050 895 Q1038 943 1111 899',
      'M1015 686 Q1031 709 1096 765 C1178 886 1087 875 1073 851',
      'M825 744 Q815 825 899 862 C989 906 814 982 995 1008',
      'M908 691 C846 868 1071 789 1003 930 Q963 990 1043 1005'),
      area('M812 705 L1020 628 L1166 720 L1155 929 L1022 1024 L873 962 L820 820 Z'),
      area('M1 1 L1253 1 L1253 785 L815 736 L654 831 L507 729 L1 750 Z')]);
  draw('Une el cuello con la prenda. Sigue su curva con un borde doble y deja en el centro una abertura estrecha en forma de V.',
    'Соедините шею с воротником. Повторите его изгиб двойной линией. В центре оставьте узкий V-образный вырез.',
    [stroke(neckline, 25, 1670), stroke(collar, 20, 1380),
      stroke('M557 902 C634 936 661 918 668 1003 L675 1035 M696 1036 Q697 947 723 940 Q820 912 845 879', 15, 1260)]);
  draw('Borra las guías. Redondea los dos hombros. En el lado izquierdo, interrumpe el contorno donde los rizos pasan por delante del vestido.',
    'Сотрите направляющие. Скруглите оба плеча. Слева прервите линию там, где локоны лежат поверх платья.',
    [stroke(shoulderL, 22, 1260), stroke(shoulderR, 24, 1780),
      stroke('M874 974 L964 1008 L1029 1025 M30 1136 Q72 973 169 1032', 17, 1000)], ['shoulders']);
  draw('Dibuja los pliegues desde la costura hacia abajo. Se abren como un abanico. Cuando el pliegue se aleja del hombro, deja que la línea se desvanezca.',
    'Наметьте складки от шва вниз. Они расходятся веером. По мере удаления от плеча ослабляйте нажим.',
    [stroke('M164 1037 Q65 1011 42 1190', 24), stroke('M164 1036 Q70 1145 101 1220', 28),
      stroke('M1057 1034 Q998 1108 1008 1217 M1060 1041 Q1108 1138 1080 1217', 32, 1230),
      stroke('M1072 1037 Q1130 1063 1155 1215 M1084 1030 Q1198 1043 1204 1186', 24, 1330),
      area('M1 993 L271 1013 L271 1253 L1 1253 Z M870 944 L1253 969 L1253 1253 L837 1253 Z')]);
  draw('En el cuello del vestido, parte de la V central y dibuja una ramita hacia cada lado. Añade hojas de dos curvas y un último brote en el centro.',
    'От выреза воротника проведите по веточке в каждую сторону. Каждую листовую пластинку нарисуйте двумя дугами. В центре добавьте небольшой побег.',
    [stroke('M676 1030 Q633 977 559 950 M692 1026 Q758 954 844 940', 17, 1480),
      area('M505 861 L874 846 L894 995 L704 1035 L672 1035 L506 993 Z'),
      stroke('M682 1034 L682 1141', 18, 840), area('M631 1035 L733 1035 L733 1152 L631 1152 Z')]);
  draw('Repasa las puntas de los rizos y las uniones del bordado. Deja limpias las zonas de luz de la frente, las mejillas y el cuello.',
    'Уточните кончики локонов и соединения узора. Сохраните чистыми светлые участки лба, щёк и шеи.',
    [stroke('M228 1141 Q358 1246 471 1174', 42, 1050),
      stroke('M542 827 Q680 843 831 817', 70, 870), finish()]);


  // Acuarela. Las veladuras se acumulan sobre el lineal de la primera lección.
  const face = 'M446 481 Q485 437 521 411 Q588 370 594 255 Q703 208 804 251 Q846 269 887 470 Q879 574 856 671 Q844 719 746 793 Q666 842 609 791 C478 717 484 668 446 522 Z';
  const ears = 'M413 501 Q434 480 447 517 L467 600 Q420 593 413 501 Z M871 586 L889 471 Q935 463 930 507 Q912 598 871 586 Z';
  const neck = 'M533 740 Q658 847 740 796 L824 729 L827 865 C801 909 732 912 708 927 Q684 939 682 1016 L664 936 Q634 918 570 902 L538 853 Z';
  const eyes = 'M467 434 Q539 415 623 446 L639 510 L485 513 Z M681 435 Q774 409 848 426 L840 503 L688 506 Z';
  const hairL = 'M34 1 L775 1 L766 227 L594 257 Q584 392 512 411 L446 471 L409 518 Q422 590 468 600 L491 686 L541 750 L541 846 Q594 912 545 985 Q485 1015 475 1104 L449 1253 L252 1253 L162 1145 L165 1021 L35 1000 Z';
  const hairR = 'M750 1 L1200 1 L1190 980 L1026 1019 L875 961 L827 839 L827 736 L862 650 L873 587 Q930 596 935 482 L889 471 Q850 257 770 234 Z';
  const fabric = 'M1 1008 L165 1004 L167 1155 L248 1178 L404 1172 L491 1005 L535 986 L560 899 L664 937 L684 1024 L703 937 L839 860 L877 962 Q976 1024 1068 1021 L1253 978 L1253 1253 L1 1253 Z';
  const band = 'M560 887 L666 931 L684 1021 L700 929 Q828 898 839 850 L875 966 Q698 1092 509 990 Z';
  const brush = (d, w, strength, dur = 1280) => stroke(d, w, dur, dur * .68, strength);

  // La piel. Las primeras pasadas dejan traslucir el papel.
  wash('En papel de acuarela de 300 g/m², aligera el lápiz con una goma moldeable. Presiona y levanta sin frotar. Deja visibles los ojos, los rizos y los hombros.',
    'На акварельной бумаге плотностью 300 г/м² ослабьте карандашные линии клячкой. Прижмите её и поднимите, не растирая графит. Сохраните контуры глаз, локонов и плеч.',
    paper(full, { color: '#fff', fo: .60, dur: 1250 }));
  wash('Diluye una pizca de ocre amarillo y rosa en mucha agua. Descarga el pincel en el borde de la paleta. Extiende una capa clara desde la frente al mentón y reserva el brillo de la nariz.',
    'Разведите каплю жёлтой охры и розовой краски большим количеством воды. Снимите излишек о край палитры. От лба к подбородку положите лёгкую заливку, оставив блик на носу.',
    brush('M640 316 Q692 270 784 329 Q711 393 594 388', 107, .14),
    brush('M521 505 Q522 668 648 739 Q797 717 813 502', 120, .15, 1820),
    area(face, .28, 1350));
  wash('Lleva esa mezcla a las orejas y al cuello. Trabaja de arriba abajo con la parte ancha del pincel. Si se forma una gota junto al vestido, recógela con la punta escurrida.',
    'Нанесите ту же смесь на уши и шею. Ведите кисть сверху вниз всей шириной ворса. Если у воротника собралась капля, снимите её отжатым кончиком кисти.',
    area(ears, .42), brush('M574 804 Q673 944 786 816', 87, .23), area(neck, .34));
  wash('Con el papel aún húmedo, toca cada pómulo con rosa muy diluido. Deja que se abra la mancha. Suaviza el borde con el pincel limpio y apenas húmedo.',
    'Пока бумага ещё влажная, коснитесь обеих скул сильно разбавленной розовой краской. Дайте ей растечься. Смягчите края чистой, чуть влажной кистью.',
    brush('M487 532 Q527 566 574 567', 97, .44), brush('M829 507 Q812 553 759 562', 105, .44),
    brush('M448 526 L451 563 M899 512 L893 555', 45, .5));
  wash('Con siena tostada muy aguada, modela los lados de la nariz. Rodea la luz de la punta y deja que la sombra se pierda hacia las mejillas.',
    'Сильно разбавленной жжёной сиеной наметьте боковые плоскости носа. Обойдите блик на кончике и плавно растяните тень к щекам.',
    brush('M625 464 Q653 534 622 601', 38, .52), brush('M698 469 Q669 511 704 603', 35, .48),
    brush('M617 601 Q667 639 708 599', 32, .78), area('M606 525 L713 527 L729 630 L590 633 Z', .42));
  wash('Deja secar el cuello. Mezcla siena y una punta de azul ultramar. Sigue con esa sombra el borde de la mandíbula. Con agua limpia, pierde el borde inferior hacia el vestido.',
    'Дайте шее высохнуть. К сиене добавьте каплю ультрамарина. Проложите тень под нижней челюстью. Размойте нижний край чистой водой по направлению к воротнику.',
    brush('M548 760 Q670 889 810 749', 81, .78, 1710),
    brush('M566 807 L582 898 M803 799 L808 863', 55, .50),
    area(neck, .90, 1120), area(ears, .73));
  wash('En la piel seca, da una veladura tibia en los párpados. Pinta las cejas con la punta de un pincel fino. Al llegar a la sien, levántalo para afinar cada pelo.',
    'По сухой коже пройдитесь тёплой лессировкой по векам. Тонкой кистью напишите брови. У виска приподнимайте кончик кисти, чтобы каждый волосок сужался.',
    brush('M486 462 Q546 399 617 457 M701 452 Q772 385 845 441', 58, .38, 1580),
    brush('M608 436 Q558 408 504 414', 34, .94), brush('M701 433 Q769 389 835 409', 36, .94));
  wash('Para los iris, mezcla ocre y una pizca de verde. Deja un punto de papel blanco en cada ojo. Refuerza el borde superior y deja la parte inferior más clara.',
    'Для радужек смешайте охру с каплей зелёной краски. Сохраните в каждом глазу белую точку бумаги. Усильте тень вверху, а нижнюю часть оставьте светлее.',
    brush('M542 461 Q551 480 569 463', 36, .89, 1060), brush('M747 456 Q761 482 778 455', 37, .89, 1060),
    brush('M537 457 L574 455 M746 453 L783 450', 19, .96));
  wash('Espera a que se sequen los iris. Con sepia y ultramar, acentúa pupilas, párpados y algunas pestañas. Descarga el pincel antes de hacer los trazos más finos.',
    'Дождитесь высыхания радужек. Сепией с ультрамарином подчеркните зрачки, веки и отдельные ресницы. Перед тонкими штрихами снимите с кисти лишнюю влагу.',
    brush('M601 478 Q556 428 493 469 L482 455', 25, .97),
    brush('M715 474 Q757 419 819 458 L839 444', 29, .97),
    area(eyes, .91, 1260));
  wash('Da a los labios una primera pasada de rosa con un toque de siena. Conserva una luz en el labio inferior. Una vez seco, marca la unión y las dos comisuras.',
    'Покройте губы розовой краской с каплей сиены. Оставьте блик на нижней губе. После высыхания подчеркните линию смыкания и уголки рта.',
    area('M571 658 Q684 636 768 654 Q721 739 627 718 L564 687 Z', .55, 1270, 1300),
    brush('M582 675 Q628 681 666 680 Q723 683 759 666', 22, .88, 1610),
    brush('M618 690 Q666 717 721 686', 29, .93));
  wash('Suaviza la sombra de las sienes y la que queda bajo el labio. Con la punta casi descargada, reparte unas pecas de distintos tamaños sobre el puente de la nariz.',
    'Смягчите тени у висков и под нижней губой. Почти сухим кончиком кисти поставьте на переносице несколько веснушек разного размера.',
    brush('M540 406 Q633 199 781 265 Q844 290 867 473', 56, .53, 1660),
    brush('M620 724 Q665 746 712 714', 40, .49), brush('M525 541 Q658 494 791 534', 55, .69),
    area(face, .98, 1370));


  // Cabello cobrizo. Los reflejos se dejan en el blanco del papel.
  wash('Mezcla ocre amarillo y siena tostada con mucha agua. Prueba la mezcla en un recorte. Si aún ves el grano del papel, pinta con ella la onda que cruza la frente.',
    'Разведите жёлтую охру и жжёную сиену большим количеством воды. Проверьте смесь на обрезке бумаги. Если зерно бумаги видно сквозь краску, напишите волну надо лбом.',
    brush('M749 184 C680 8 529 148 433 289 Q372 357 282 321', 121, .26, 2010),
    brush('M742 171 Q632 127 554 288 Q505 435 285 354', 82, .29, 1760),
    area('M141 340 Q441 11 530 1 L804 1 L771 229 L583 269 L554 380 Q485 498 186 408 Z', .31));
  tintCurls('Con el costado del pincel, recorre los rizos de arriba abajo. Gira la muñeca en cada curva. Deja una franja clara en las vueltas que reciben más luz.',
    'Боковой стороной кисти пройдите по локонам сверху вниз. Поворачивайте кисть руки на каждом изгибе. На освещённых поворотах оставляйте светлую полоску.',
    brush('M446 425 C134 365 123 495 227 576 Q272 648 158 701 C13 825 255 878 259 932 Q136 1023 221 1121', 122, .16, 2520),
    brush('M785 160 Q862 95 916 263 C958 436 1112 362 1011 593 C894 703 1135 753 986 933', 127, .22, 2340),
    area(hairL, .32, 1320), area(hairR, .36, 1240));
  tintCurls('Deja secar la base. Añade siena y un toque de rojo a la mezcla. Sigue la onda de la frente desde la raya hasta la sien. Salta las franjas de luz.',
    'Дайте первому слою высохнуть. Добавьте к смеси сиену и каплю красной краски. Ведите кисть от пробора к виску по изгибу пряди, обходя блики.',
    brush('M743 185 Q693 116 613 203 C556 273 579 451 324 372', 68, .69, 1860),
    brush('M746 150 Q653 34 497 194 Q444 272 341 323', 72, .62, 1850),
    brush('M761 136 C697 11 552 26 421 135 L304 245', 86, .59, 1570),
    area('M122 304 L363 92 L555 1 L766 1 L777 229 L597 259 Q602 431 365 455 L198 433 Z', .57));
  tintCurls('Para las raíces, enfría la siena con una punta de ultramar. Refuerza la raya y el hueco bajo la primera onda. Estira la pintura antes de que se seque el borde.',
    'Для корней волос добавьте к сиене немного ультрамарина. Углубите тени у пробора и под первой волной. Растяните краску, пока край мазка ещё влажный.',
    brush('M740 187 Q646 142 590 252', 58, .96), brush('M768 205 Q794 59 871 136', 50, .79),
    brush('M573 333 C482 477 398 348 305 378', 53, .86),
    brush('M468 440 Q265 465 326 576', 96, .77, 1650));
  tintCurls('En los rizos de la izquierda alterna el cobre claro de las crestas con el tono rojizo de los pliegues. Haz cada curva en una sola pasada para mantener la transparencia.',
    'В локонах слева чередуйте светлую медь на выпуклостях с красноватым тоном в углублениях. Пишите каждый изгиб одним движением, чтобы сохранить прозрачность.',
    brush('M309 437 C111 430 153 547 247 573 C347 609 173 673 152 720', 83, .77, 1750),
    brush('M450 472 C259 595 436 601 457 661 C527 768 158 752 310 899', 93, .76, 1950),
    brush('M352 612 C454 760 118 666 199 848', 78, .82, 1480),
    area('M36 396 L466 391 L419 524 L529 738 L335 905 L44 850 Z', .64));
  tintCurls('Oscurece el pelo detrás de la oreja y junto al cuello. En los bucles que caen sobre el hombro izquierdo, estrecha cada pincelada al llegar a la punta.',
    'Затемните волосы за ухом и у шеи. В локонах, лежащих на левом плече, постепенно сужайте мазок к кончику.',
    brush('M428 596 L502 732 Q463 816 535 885 Q567 949 469 978', 89, .91, 1740),
    brush('M177 854 Q470 911 251 1081 Q188 1153 224 1162', 103, .73, 1850),
    brush('M356 824 C338 945 557 857 406 1021 C228 1197 495 1100 431 1229', 76, .77, 1850),
    area(hairL, .88, 1230));
  tintCurls('En el lado derecho alterna siena cálida y sombras violáceas. Acerca los tonos mientras estén húmedos para que se fundan. Deja blanco el pequeño hueco junto al rizo exterior.',
    'Справа чередуйте тёплую сиену с фиолетовыми тенями. Соедините оттенки, пока они влажные. Оставьте белым маленький просвет у внешнего завитка.',
    brush('M803 148 Q860 110 939 252 C985 343 944 289 1021 357', 108, .75, 1560),
    brush('M800 206 Q849 203 916 374 C1019 446 1041 406 1065 536', 96, .75, 1700),
    brush('M973 498 C970 651 773 716 949 821 C1035 881 909 873 993 963', 114, .89, 1900),
    area(hairR, .85, 1150));
  tintCurls('Mira el conjunto del pelo. Si un reflejo se perdió, pasa una vez el pincel limpio y escurrido por la curva aún húmeda. Seca la punta en un paño antes de volver a tocar el papel.',
    'Посмотрите на волосы целиком. Если пропал блик, один раз проведите по ещё влажной пряди чистой отжатой кистью. Перед следующим касанием промокните кисть о салфетку.',
    brush('M267 322 Q421 406 565 215', 39, .96, 1230),
    brush('M165 778 Q283 740 305 698 M856 251 Q955 410 1018 377', 45, .90, 1330),
    area('M1 1 L1253 1 L1253 956 L1026 1023 L871 966 L833 850 L567 901 L480 1016 L263 1176 L179 1018 L1 995 Z', 1, 1230),
    area(hairL, 1, 970),
    brush('M471 1017 Q492 1126 542 1049 M420 1099 Q485 1194 511 1106', 45, 1));

  // Dejar sin pintar el tallo central y las dos ramas mientras se trabaja el verde.
  const embroidery = [
    'M670 1026 L565 946 L589 946 L593 930 L621 938 L618 963 L625 970 L624 951 L646 941 L652 969 L665 967 L660 1000 L677 1021 Z',
    'M572 998 L587 979 L619 986 L642 994 L627 1014 L604 1005 L607 997 Z',
    'M687 1026 L707 989 L703 973 L717 971 L718 941 L749 954 L736 980 L748 968 L749 937 L777 928 L780 956 L790 945 L790 926 L806 913 L819 939 L826 925 L820 907 L838 891 L853 925 L837 936 L850 938 L860 962 L839 970 L829 952 L811 961 L830 967 L820 989 L801 980 L790 962 L758 983 L790 985 L784 1004 L762 999 L760 1014 L738 1004 L724 1001 Z',
    'M673 1031 L689 1031 L690 1048 L704 1037 L733 1054 L711 1071 L691 1072 L690 1098 L711 1088 L718 1106 L692 1118 L682 1155 L670 1123 L645 1102 L661 1089 L672 1097 L673 1075 L629 1053 L656 1038 L673 1046 Z'
  ].map(map);
  const tintFabric = (es, ru, ...items) => wash(es, ru, ...items.map(i => ({ ...i, minus: embroidery })));

  // Hombros, cuello alto y bordado
  tintFabric('Espera a que el cabello se seque. Diluye verde con un poco de ocre y mucha agua. Cubre los hombros y la tela que asoma entre los rizos. Rodea las hojas del bordado.',
    'Дождитесь высыхания волос. Разведите зелёную краску с охрой большим количеством воды. Покройте плечи и участки ткани между локонами. Обойдите кистью листочки вышивки.',
    brush('M60 1168 Q112 990 151 1071', 88, .33), brush('M900 1101 Q1122 980 1208 1157', 125, .32, 1710),
    brush('M544 1056 Q650 1196 919 1063', 132, .32, 1540), area(fabric, .35, 1360));
  tintFabric('Sigue los pliegues de los dos hombros con verde y ultramar. Aléjate de la costura abriendo los trazos en abanico. Aclara las puntas con agua limpia para fundir la tela con el papel.',
    'Проложите складки на обоих плечах смесью зелёной краски и ультрамарина. От шва ведите мазки веером. Чистой водой смягчите концы мазков, чтобы ткань растворялась в белизне бумаги.',
    brush('M158 1041 Q63 1045 38 1164 M153 1055 Q83 1123 105 1214', 42, .84, 1500),
    brush('M1060 1041 Q958 1090 930 1203 M1057 1054 Q1012 1164 1027 1214', 56, .89, 1610),
    brush('M1078 1043 Q1151 1096 1151 1172 M1090 1032 Q1183 1047 1218 1156', 45, .82, 1360),
    area('M1 1003 L165 1009 L237 1227 L524 998 L575 1028 L590 1168 Q798 1228 850 987 L880 961 L1073 1017 L1253 961 L1253 1253 L1 1253 Z', .88, 1460));
  tintFabric('En el cuello del vestido, usa un verde más oscuro. Pinta a ambos lados de la abertura y entre las hojas. Respeta las líneas claras que separan la tela de la piel.',
    'Для воротника возьмите более тёмную зелёную краску. Пройдите по обе стороны выреза и между листьями. Сохраните светлую кайму между тканью и кожей.',
    brush('M551 931 L633 962 L664 1004', 58, .88), brush('M711 996 L739 960 Q798 945 844 915', 63, .85, 1430),
    area(band, .86, 1190));
  wash('Sobre el papel seco, mezcla ocre y siena para el bordado dorado. Con el pincel fino poco cargado, sigue la V, pinta las hojas una a una y termina en la ramita central.',
    'На сухой бумаге напишите золотистую вышивку смесью охры и сиены. Наберите на тонкую кисть совсем немного краски. Обведите вырез, напишите листочки по одному и закончите центральной веточкой.',
    brush(neckline, 25, .97, 1580), brush('M670 1026 Q596 933 548 942 M692 1025 Q795 921 846 929', 60, .98, 1770),
    brush('M647 1056 Q682 1072 717 1050 M682 1041 L682 1139 M660 1101 L703 1103', 40, .98, 1260), area(band, 1));
  wash('Deja secar el retrato y míralo a un brazo de distancia. Comprueba los reflejos de los ojos, la sombra bajo el mentón y la luz en los hombros. Refuerza solo las sombras que lo necesiten.',
    'Дайте портрету высохнуть и посмотрите на него с расстояния вытянутой руки. Проверьте блики в глазах, тень под подбородком и свет на плечах. Усильте только те тени, которым не хватает глубины.',
    brush('M450 1126 Q500 1054 557 1029 Q690 1135 866 997', 95, .96, 1570), finish());


  window.LESSONS.push({
    id: 'sofia', module: 'retrato', level: 'avanzado',
    title: { es: 'Sofía de frente', ru: 'София анфас' },
    intro: {
      es: 'Dibuja a Sofía de frente, desde la coronilla hasta los hombros. Prepara un lápiz HB y una goma. Si después quieres pintar con acuarela, empieza en papel de acuarela y traza las guías muy suaves.',
      ru: 'Нарисуйте Софию анфас от макушки до плеч. Приготовьте карандаш HB и ластик. Если потом хотите поработать акварелью, сразу возьмите акварельную бумагу и едва намечайте вспомогательные линии.'
    },
    paper: '#fff',
    ink: { ...bounds, src: line, color: true },
    reference: line,
    referenceText: { es: 'Abrir el dibujo para imprimir', ru: 'Открыть рисунок для печати' },
    finish: {
      es: '¡Terminaste el lineal! Te invito a pintar a Sofía en la lección de acuarela. Vamos a partir de este mismo dibujo.',
      ru: 'Линейный рисунок готов! Приглашаю вас на урок акварели. Мы напишем портрет Софии по этому же рисунку.'
    },
    nextLabel: { es: 'Ir a la acuarela', ru: 'Перейти к акварели' },
    stages: [{
      id: 'lineal', end: lineal.length,
      title: { es: 'Lineal', ru: 'Рисунок' },
      link: { es: 'Ver el lineal completo', ru: 'Посмотреть готовый рисунок' }
    }],
    steps: lineal
  }, {
    id: 'sofia-acuarela', module: 'color', level: 'avanzado',
    title: { es: 'Sofía en acuarela', ru: 'София акварелью' },
    intro: {
      es: 'Ya tienes el lineal de Sofía. Prepara dos pinceles redondos, uno mediano y otro fino, agua limpia y un paño. Usa mucha agua y poco pigmento en la paleta. Descarga el pincel en el borde. La punta debe brillar sin gotear.',
      ru: 'Рисунок Софии уже перед вами. Подготовьте две круглые кисти, среднюю и тонкую, чистую воду и салфетку. На палитре разводите немного краски большим количеством воды. Снимайте излишек о край палитры. Кончик кисти должен блестеть, но вода с него капать не должна.'
    },
    paper: '#fff',
    ink: { ...bounds, src: painted, color: true, underlay: line, foreground: true, softness: 2.6 },
    reference: painted,
    referenceText: { es: 'Abrir la acuarela en grande', ru: 'Открыть акварель в полном размере' },
    finish: {
      es: '¡Tu acuarela de Sofía está lista! Fíjate en cómo el blanco del papel da luz a los ojos y a los rizos.',
      ru: 'Акварельный портрет Софии готов! Посмотрите, как белизна бумаги придаёт сияние глазам и локонам.'
    },
    stages: [{
      id: 'final', end: color.length,
      title: { es: 'Acuarela', ru: 'Акварель' },
      link: { es: 'Ver la acuarela terminada', ru: 'Посмотреть готовую акварель' }
    }],
    steps: color
  });
})();
