/* Luis Fader Arte — Hombre solitario en el mar. Lámina lineal de 768 × 512. */
(function () {
  const { path, fill } = window.G;
  const src = 'img/hombre-solitario-mar.webp';
  const ink = { src, x: 16, y: 44, width: 768, height: 512 };
  const steps = [];
  const onBoard = d => d.replace(/(\d+) (\d+)/g,
    (_, x, y) => `${ink.x + Number(x)} ${ink.y + Number(y)}`);

  function add(es, ru, curves, { guide = false, erase } = {}) {
    const draw = curves.map(([d, width, dur = 700]) => path(onBoard(d), {
      kind: guide ? 'guide' : 'trace',
      width, dur, tip: guide || width < 32
    }));
    steps.push({ t: { es, ru }, draw, erase });
  }

  add('Trazá una guía horizontal un poco por debajo de la mitad de la hoja. Reservá la zona más amplia para el cielo.',
      'Чуть ниже середины листа проведите лёгкую горизонталь. Большую часть листа оставьте для неба.', [
        ['M2 303 L766 303', 1.05, 1650]
      ], { guide: true });
  add('Encajá el bote con dos curvas suaves. Marcá con una vertical corta dónde va a quedar el hombre, cerca del extremo derecho.',
      'Наметьте лодку двумя пологими дугами. Короткой вертикалью обозначьте человека ближе к правому концу.', [
        ['M284 309 Q394 355 559 301 M289 319 Q403 381 558 327', 1.1, 1420],
        ['M503 162 L504 317', .95, 940]
      ], { guide: true });

  add('Dibujá la borda cercana. Bajá un poco en el centro y levantá la curva al acercarte a cada extremo.',
      'Проведите ближний борт. Немного опустите середину дуги и поднимите её к обоим концам.', [
        ['M285 309 C336 340 431 340 499 319 Q535 310 561 301', 15, 1530],
        ['M286 315 C356 347 434 344 503 326 Q540 317 564 306', 10, 1360]
      ]);
  add('Cerrá la silueta del casco por abajo. Redondeá los extremos y dejá una pausa donde la espuma corta la línea.',
      'Замкните силуэт корпуса снизу. Скруглите концы и прервите линию там, где её перекрывает пена.', [
        ['M285 309 Q288 338 310 356 C377 368 477 362 542 358 Q557 346 564 326 L566 304', 14, 1470]
      ]);
  add('Dibujá la borda del otro lado con una curva más alta. Agregá el borde vertical de madera que remata cada extremo.',
      'Нарисуйте дальний борт более высокой дугой. Добавьте деревянные стойки на концах.', [
        ['M286 307 Q308 298 338 292 Q400 321 457 320 L484 319', 12, 1440],
        ['M550 355 Q561 334 555 307 Q555 295 565 300 Q570 320 557 350', 14, 1100]
      ]);
  add('Agregá los dos travesaños que se ven adentro. Usá pares de líneas inclinadas para darles grosor y mostrar cómo cruzan el bote.',
      'Добавьте две видимые поперечины внутри. Наклонными парами линий покажите их толщину и положение поперёк лодки.', [
        ['M336 294 Q343 308 350 324 L361 326 Q352 308 344 292 Z', 12, 1030],
        ['M378 327 Q387 321 392 315 L401 317 Q396 324 391 328', 11, 900],
        ['M420 326 Q426 321 434 319 L440 321', 11, 660]
      ]);
  add('Indicá las tablas del casco con curvas paralelas a la borda. Hacé más juntas las líneas cerca de la parte que toca el agua.',
      'Обозначьте доски корпуса дугами, параллельными борту. У воды располагайте линии ближе друг к другу.', [
        ['M289 321 C351 354 464 352 554 316', 17, 1430],
        ['M295 337 C354 363 472 360 550 337', 19, 1440],
        ['M306 352 Q408 370 549 349', 16, 1330]
      ]);

  add('Dibujá la cabeza de espaldas. Insinuá el perfil que mira a la izquierda y llevá las puntas del pelo hacia la derecha.',
      'Нарисуйте голову со спины. Наметьте профиль, обращённый влево, и направьте кончики волос вправо.', [
        ['M491 181 C485 172 489 160 497 162 Q507 159 514 167 Q520 172 518 175 L512 173 Q516 178 511 180 Q501 185 492 181', 10, 1310],
        ['M492 166 Q505 168 516 175', 17, 850]
      ]);
  add('Marcá la nuca y el cuello del abrigo. Hacé que la línea de los hombros baje un poco hacia el lado derecho.',
      'Наметьте шею и воротник пальто. Линию плеч слегка опустите вправо.', [
        ['M495 181 Q500 185 495 187 Q502 183 514 185 L510 189', 10, 960],
        ['M488 191 Q497 185 505 189 Q515 190 522 202', 11, 1010]
      ]);
  add('Dibujá el brazo que sostiene el remo. Diferenciá el volumen del hombro, la curva del codo y el puño angosto.',
      'Нарисуйте руку, держащую весло. Различите объём плеча, изгиб локтя и узкий манжет.', [
        ['M488 191 Q480 202 474 203 Q467 203 462 201 Q458 204 462 210 Q471 218 489 202', 12, 1290]
      ]);
  add('Marcá la mano con una curva chica alrededor del remo. Trazá la diagonal en dos tramos, interrumpiéndola donde cruza por detrás del cuerpo.',
      'Наметьте руку маленькой дугой вокруг весла. Проведите диагональ двумя участками, прерывая её за фигурой.', [
        ['M450 188 L465 205 Q460 201 461 205 Q462 210 468 212 L483 231', 10, 1170],
        ['M515 258 L550 296', 9, 1070]
      ]);
  add('Bajá por la espalda y abrí el abrigo al llegar a la cintura. Dibujá los bordes sueltos hacia la derecha para mostrar el viento.',
      'Спуститесь по спине и расширьте пальто у пояса. Направьте свободные края вправо, показывая ветер.', [
        ['M490 193 C494 208 485 226 483 238 Q480 249 483 264 Q487 257 491 260 Q500 274 514 262', 15, 1340],
        ['M518 195 Q527 207 533 219 Q548 224 560 236 Q549 228 543 231 Q560 240 572 249 Q553 242 548 248 Q554 253 550 254 Q540 246 533 248 Q539 257 545 258', 14, 1500]
      ]);
  add('Agregá los pliegues del abrigo. Empezá en el hombro con líneas más verticales y giralas hacia los bordes que levanta el viento.',
      'Добавьте складки пальто. У плеча ведите линии почти вертикально, а затем поворачивайте их к краям, поднятым ветром.', [
        ['M499 190 C497 211 497 238 508 263', 23, 1210],
        ['M515 195 C518 218 521 228 534 236 Q546 242 549 245', 24, 1260],
        ['M489 211 C489 230 488 248 494 260', 14, 900]
      ]);
  add('Dibujá los pantalones debajo del abrigo. Separá las piernas y cambiá la dirección del trazo en cada rodilla.',
      'Нарисуйте брюки под пальто. Разведите ноги и измените направление линии у каждого колена.', [
        ['M490 260 Q487 272 491 285 M495 262 Q498 273 495 285', 11, 930],
        ['M506 264 Q508 273 513 284 M513 261 Q519 273 520 283', 13, 930]
      ]);
  add('Apoyá las botas sobre la borda. Redondeá las puntas y marcá una suela fina para que los pies queden bien plantados.',
      'Поставьте сапоги на борт. Скруглите носки и обозначьте тонкую подошву, чтобы чувствовалась опора.', [
        ['M484 284 L498 285 Q494 297 495 307 Q496 315 480 317 Q473 317 478 314 Q485 310 487 306 Z', 13, 1170],
        ['M509 284 L522 283 Q521 298 524 307 Q520 312 514 309 Z', 11, 1060]
      ]);
  add('Reforzá algunos pliegues de la manga y los dobleces de las botas. Conservá líneas pequeñas en la figura para que se note la distancia.',
      'Уточните складки рукава и сапог. Сохраняйте мелкий штрих, чтобы фигура ощущалась удалённой.', [
        ['M466 209 Q475 215 483 204 M512 201 Q518 215 535 228', 19, 1000],
        ['M487 273 L496 308 M512 265 Q518 282 521 306', 22, 1110],
        ['M503 259 Q515 263 534 248', 22, 930]
      ]);

  add('Borrá las guías y fijá el horizonte. Dejá que el bote y la figura lo corten donde pasan por delante.',
      'Уберите направляющие и уточните горизонт. Прервите его там, где впереди проходят лодка и фигура.', [
        ['M0 303 L302 303', 6, 1260],
        ['M364 303 L486 303', 6, 750],
        ['M496 303 L517 303', 5, 520],
        ['M526 303 L768 303', 6, 1160]
      ], { erase: ['guide'] });
  add('Pasá algunas líneas breves por debajo del horizonte. Mantenelas bajas y casi rectas para que el agua lejana se vea tranquila.',
      'Проведите несколько коротких линий ниже горизонта. Делайте их низкими и почти прямыми, передавая спокойную дальнюю воду.', [
        ['M0 308 Q141 305 298 313', 13, 1390],
        ['M566 309 Q659 306 768 310', 16, 1320],
        ['M6 323 Q145 321 278 322 M573 323 Q683 325 768 324', 18, 1230]
      ]);

  add('Dibujá la nube grande que entra por la izquierda. Alterná curvas amplias y redondeos más chicos en su contorno.',
      'Нарисуйте крупное облако, входящее слева. Чередуйте на его контуре широкие дуги и небольшие округлости.', [
        ['M0 39 Q18 37 16 59 Q39 50 53 73 Q56 82 56 85 Q76 69 85 81 Q107 64 116 84 Q124 87 118 105 Q139 101 148 111 Q170 89 182 109 Q199 106 198 122', 18, 1450],
        ['M195 120 Q215 123 217 138 Q235 138 245 142 Q270 142 288 153 L305 157', 18, 1330]
      ]);
  add('Sugerí el volumen debajo de esa nube con algunas líneas oblicuas. A medida que se acerca al centro, estirá sus bordes y dejá más espacio blanco.',
      'Наметьте объём снизу облака косыми штрихами. Ближе к центру вытяните края и оставьте больше белого пространства.', [
        ['M0 177 C38 166 53 181 94 163 C127 153 160 153 195 151 Q234 159 305 157', 40, 1450],
        ['M2 110 Q26 100 48 113', 31, 980]
      ]);
  add('Encajá el banco de nubes bajo del lado derecho. Hacé crecer el contorno hacia el borde y mantené el centro abierto.',
      'Наметьте низкие облака справа. Увеличивайте объём к краю, оставляя центр открытым.', [
        ['M576 282 Q609 281 621 266 Q635 257 650 262 Q661 254 676 257 Q695 263 700 245 Q713 227 729 232 Q748 226 751 218 L768 211', 24, 1450],
        ['M611 279 Q673 287 721 267 Q747 257 768 254', 22, 1230]
      ]);
  add('Dibujá la nubecita que queda baja a la izquierda. Afiná sus curvas hacia el horizonte y dejá aire entre ella y el bote.',
      'Нарисуйте небольшое низкое облако слева. Утончите дуги к горизонту и оставьте просвет до лодки.', [
        ['M1 250 Q19 232 33 239 Q49 239 52 255 Q66 246 83 263 Q112 268 147 280 L172 279', 16, 1350],
        ['M0 278 Q49 268 95 277 Q116 281 165 281', 14, 1180]
      ]);
  add('Soltá algunas líneas largas y cortadas en el cielo. Dibujalas más finas que el bote y la figura para que se queden en segundo plano.',
      'Добавьте в небе несколько длинных прерывистых штрихов. Сделайте их тоньше лодки и фигуры, чтобы они остались на дальнем плане.', [
        ['M0 18 Q75 25 139 35 M82 54 Q164 46 304 54', 35, 1360],
        ['M209 19 Q258 15 311 15 M249 94 Q385 70 550 66', 41, 1430],
        ['M560 51 Q672 33 767 44 M446 116 Q627 96 767 111', 52, 1500],
        ['M82 220 Q264 210 413 196 M560 180 Q678 167 768 164 M210 278 Q342 265 474 258', 30, 1380]
      ]);

  add('Trazá la espuma junto al casco. Dibujá grupos de curvas cortas, separadas por pausas, y estiralas al alejarte de la madera.',
      'Прорисуйте пену у корпуса. Группируйте короткие дуги с просветами и вытягивайте их вдали от дерева.', [
        ['M178 356 Q217 355 233 347 Q248 337 260 348 Q279 344 291 356 Q309 365 334 364', 16, 1360],
        ['M527 359 Q554 365 573 353 Q589 343 603 355 Q619 362 641 363', 18, 1300]
      ]);
  add('Hacé el reflejo del casco con bandas horizontales oscuras que se van cortando. Dejá pequeñas franjas blancas entre ellas.',
      'Передайте отражение корпуса тёмными горизонтальными полосами с разрывами. Между ними оставьте белые промежутки.', [
        ['M278 368 Q350 374 435 371 Q502 366 571 372', 19, 1460],
        ['M289 383 Q327 377 376 389 Q412 384 452 384 Q502 378 562 382', 18, 1400],
        ['M313 399 Q335 394 359 400 M483 402 Q517 393 555 392', 14, 1110]
      ]);
  add('Prolongá un reflejo más angosto debajo de la figura. Alterná trazos cortos a ambos lados de su eje, como si las olas lo desplazaran.',
      'Продлите под фигурой более узкое отражение. Чередуйте короткие штрихи по обе стороны оси, словно их сдвигают волны.', [
        ['M506 377 Q499 389 505 402 Q518 417 509 432 Q505 445 499 462', 58, 1400]
      ]);
  add('Dibujá las olas medianas alrededor del bote con curvas bajas. Dejá que unas se pierdan al encontrarse con otras y con la estela.',
      'Прорисуйте средние волны вокруг лодки пологими дугами. Позвольте некоторым исчезнуть при встрече с другими волнами и следом лодки.', [
        ['M0 335 Q61 349 110 339 Q180 340 219 340 M0 355 Q73 350 101 347 Q166 365 215 346', 22, 1440],
        ['M616 342 Q655 345 684 342 Q733 330 768 349 M619 382 Q670 392 707 378 Q752 371 768 378', 29, 1380],
        ['M92 375 Q155 381 182 370 Q219 367 243 376', 19, 1150]
      ]);
  add('Construí la ola de la izquierda, en primer plano. Empezá por la cresta de espuma y bajá con líneas que se curvan siguiendo la cara de la ola.',
      'Постройте волну слева на переднем плане. Начните с пенного гребня и спуститесь линиями по изгибу волны.', [
        ['M0 364 Q12 359 27 369 Q49 367 57 381 Q71 378 83 393 Q102 399 125 403', 20, 1410],
        ['M0 418 Q36 391 63 405 Q102 419 157 423', 32, 1320]
      ]);
  add('Agregá la ola baja del centro. Estirá la curva y repetila con líneas más finas para que se entienda el ancho de la superficie.',
      'Добавьте низкую волну посередине. Вытяните дугу и повторите её более тонкими линиями, показывая ширину поверхности.', [
        ['M132 446 C190 444 222 432 263 439 C301 445 328 459 377 448', 29, 1490],
        ['M260 479 Q306 457 340 468 Q378 470 423 480', 33, 1350],
        ['M325 434 Q368 425 386 426 Q413 433 442 426 M567 415 Q606 418 664 403', 29, 1290]
      ]);
  add('Rematá el primer plano con las olas que entran desde las esquinas. Hacé más visibles sus crestas y mantené irregulares las curvas de la espuma.',
      'Завершите передний план волнами из углов листа. Увереннее обозначьте их гребни и разнообразьте изгибы пены.', [
        ['M0 464 Q13 450 31 454 Q43 460 53 459 Q72 453 85 472 Q112 478 132 480 Q153 489 198 496', 34, 1510],
        ['M525 475 Q567 468 607 459 Q629 441 658 449 Q679 426 702 429 Q715 420 728 430 Q751 431 768 424', 32, 1470],
        ['M537 484 Q585 481 635 465 C673 450 693 448 731 461 Q752 471 768 469', 40, 1420]
      ]);
  add('Afiná los últimos trazos del agua. Juntá algunas líneas en las zonas de sombra y mantené abiertas las zonas claras, especialmente alrededor de la figura.',
      'Уточните последние линии воды. Сгруппируйте штрихи в тенях и оставьте просветы, особенно вокруг фигуры.', [
        ['M6 447 Q120 452 181 458 M144 405 Q189 405 246 411 M175 491 Q222 487 284 502', 35, 1390],
        ['M406 495 Q461 485 526 489 Q558 484 599 503 M592 482 Q645 499 768 494', 45, 1360],
        ['M494 399 Q520 392 548 399 M374 403 Q409 412 449 406 M577 372 Q647 359 682 373', 26, 1190],
        ['M285 313 Q349 333 426 328 Q484 324 561 301', 29, 1240]
      ]);
  steps.push({
    t: {
      es: 'Compará el dibujo completo con la lámina. Alejá la hoja y comprobá que la figura y el bote se distingan aunque ocupen poco espacio entre el cielo y el mar.',
      ru: 'Сравните законченный рисунок с образцом. Отодвиньте лист и проверьте, читаются ли фигура и лодка среди большого пространства моря и неба.'
    },
    draw: [fill(onBoard('M0 0 L768 0 L768 512 L0 512 Z'), { kind: 'trace', dur: 850 })]
  });

  window.LESSONS.push({
    id: 'hombre-solitario-mar',
    module: 'paisaje',
    title: { es: 'Hombre solitario en el mar', ru: 'Одинокий человек в море' },
    intro: {
      es: 'Dibujá un bote con un hombre de espaldas en medio del mar. Vas a construir el casco, mostrar el viento en el abrigo y dar profundidad al paisaje con olas, nubes y reflejos.',
      ru: 'Нарисуйте лодку с человеком, стоящим спиной посреди моря. Постройте корпус, передайте ветер в складках пальто и создайте глубину волнами, облаками и отражениями.'
    },
    reference: src,
    ink,
    steps
  });
}());
