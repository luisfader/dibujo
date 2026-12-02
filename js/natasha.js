/* Luis Fader Arte — Nátasha. Recorridos de la lámina lineal de 660 × 660. */
(function () {
  const { path, fill } = window.G;
  const src = 'img/natasha.webp';
  const scale = .855;
  const width = 660 * scale;
  const x = (800 - width) / 2;
  const y = (600 - width) / 2;
  const steps = [];

  function map(d) {
    return d.replace(/(\d+) (\d+)/g, (_, px, py) =>
      `${(x + px * scale).toFixed(1)} ${(y + py * scale).toFixed(1)}`);
  }

  function add(es, ru, curves, { guide = false, erase } = {}) {
    const draw = curves.map(([d, weight, dur = 620]) => path(map(d), {
      kind: guide ? 'guide' : 'trace',
      width: weight * scale, dur, tip: guide || weight < 40
    }));
    steps.push({ t: { es, ru }, draw, erase });
  }

  add('Encajá el rostro con un óvalo y reservá espacio arriba para la diadema. Dibujá un eje suave desde la raya hasta el mentón.',
      'Наметьте лицо овалом и оставьте сверху место для диадемы. Проведите лёгкую ось от пробора к подбородку.', [
        ['M210 219 C210 162 236 114 292 111 C349 106 397 159 417 224 C452 309 361 397 313 389 C255 395 214 321 210 219 Z', 1.15, 1470],
        ['M291 117 Q287 254 310 388', 1.08, 970]
      ], { guide: true });
  add('Marcá la inclinación de los ojos, la base de la nariz y las comisuras. La mirada sube un poquito hacia la derecha del papel.',
      'Наметьте наклон глаз, основание носа и уголки рта. Линия глаз немного поднимается вправо по листу.', [
        ['M215 240 L394 222', 1.08, 870],
        ['M272 304 L331 295', 1],
        ['M263 331 L362 317', 1]
      ], { guide: true });

  add('Dibujá desde la sien izquierda hasta la mejilla. Al llegar al pómulo, incliná el contorno hacia el mentón con una curva suave.',
      'Проведите контур от левого виска до щеки. От скулы мягко изогните его к подбородку.', [
        ['M208 217 C203 253 213 286 225 312 C241 344 269 366 285 381', 13, 1350]
      ]);
  add('Trazá el otro lado del rostro. Redondeá el mentón y subí por la mandíbula hasta donde empieza el pelo.',
      'Прорисуйте другую сторону лица. Скруглите подбородок и поднимитесь по челюсти до линии волос.', [
        ['M284 380 Q306 397 335 386 C350 383 366 366 382 350 Q411 322 415 305 C417 288 420 258 420 235', 14, 1470]
      ]);
  add('Hacé asomar las orejas entre el rostro y las ondas. Del lado derecho, una curva corta indica dónde se pliega el cartílago.',
      'Покажите уши между лицом и волнами волос. Справа короткой дугой обозначьте складку хряща.', [
        ['M421 232 Q440 238 449 232 Q447 254 431 273 Q423 278 418 270', 13, 1010],
        ['M436 239 Q429 246 429 251', 11, 560],
        ['M207 256 Q207 284 219 296', 9, 690]
      ]);
  add('Marcá el nacimiento del pelo sobre la frente. Seguí una curva a cada lado de la raya para que se entienda de dónde salen los mechones.',
      'Наметьте линию роста волос над лбом. Проведите по дуге с каждой стороны пробора, показывая начало прядей.', [
        ['M291 119 C274 116 252 126 237 141 C221 156 224 192 208 217', 21, 1240],
        ['M293 117 C313 115 333 132 342 150 C352 174 361 206 414 230', 21, 1310]
      ]);

  add('Dibujá la ceja izquierda desde la parte más llena. Afiná progresivamente la presión al acercarte al extremo.',
      'Нарисуйте левую бровь от самой густой части. Постепенно ослабляйте нажим к концу.', [
        ['M209 214 C220 213 240 217 252 220 Q263 223 274 225', 14, 1020]
      ]);
  add('Encajá la otra ceja en un arco más alto. Agregá trazos cortos con la dirección de sus pelitos.',
      'Поместите вторую бровь на более высокой дуге. Добавьте короткие штрихи по росту волосков.', [
        ['M308 220 C324 207 347 199 366 191', 15, 1020]
      ]);
  add('Dibujá el párpado superior izquierdo con una línea firme. Cerrá el ojo con una curva más fina y dejá el lagrimal angosto.',
      'Левое верхнее веко проведите увереннее. Замкните глаз более тонкой дугой и оставьте узкий слёзник.', [
        ['M218 238 C227 229 242 228 253 230 Q264 232 273 243', 10, 1060],
        ['M218 240 C231 251 248 246 273 243', 10, 840]
      ]);
  add('Dibujá el segundo ojo siguiendo la diagonal. Hacé un poco más alto el párpado de este lado y suave el extremo exterior.',
      'Нарисуйте второй глаз по диагонали. Верхнее веко поднимите чуть выше, а внешний угол смягчите.', [
        ['M324 237 C332 223 356 210 371 216 Q377 220 380 221', 11, 1120],
        ['M324 237 C345 237 369 238 380 221', 10, 860]
      ]);
  add('Encajá los iris bajo ambos párpados. Centrá las pupilas en sus círculos y reservá un brillo pequeño para unificar la mirada.',
      'Впишите радужки под обоими веками. Поместите зрачки в их центры и оставьте маленькие блики, чтобы взгляд был единым.', [
        ['M248 229 Q249 234 249 244', 22, 970],
        ['M350 219 Q350 225 351 233', 21, 940]
      ]);
  add('Agregá las pestañas de arriba con raíces marcadas y puntas finas. Abajo, hacé trazos más cortos y separados.',
      'Добавьте верхние ресницы, утолщая у основания и утончая к кончику. Нижние штрихи делайте короче и реже.', [
        ['M213 237 C230 219 249 222 268 231', 17, 1070],
        ['M223 246 C238 254 253 251 267 244', 14, 810],
        ['M324 234 C338 214 362 207 384 215', 16, 1030],
        ['M329 238 C348 244 369 236 381 227', 13, 830]
      ]);
  add('Insinuá el puente de la nariz cerca del entrecejo y bajá con presión ligera. Conservá el centro de la nariz claro.',
      'Легко наметьте переносицу у бровей и спуститесь с мягким нажимом. Середину носа оставьте светлой.', [
        ['M272 225 C282 232 287 250 286 270 Q285 281 281 293', 16, 1160],
        ['M315 223 Q296 241 309 260', 19, 840]
      ]);
  add('Cerrá la base de la nariz con tres curvas cortas. Marcá cada aleta y dejá que la punta se redondee entre las fosas.',
      'Замкните основание носа тремя короткими дугами. Наметьте крылья и скруглите кончик между ноздрями.', [
        ['M281 288 Q274 305 288 304 Q300 312 312 301 Q329 304 328 287', 15, 1050]
      ]);

  add('Trazá la línea donde se juntan los labios. Levantá apenas una comisura y marcá las dos curvas chicas del arco de Cupido.',
      'Проведите линию смыкания губ. Слегка приподнимите один уголок и наметьте две небольшие дуги верхней губы.', [
        ['M271 329 C290 331 307 329 321 325 Q339 321 354 317', 11, 1100],
        ['M274 329 C289 324 298 317 307 320 Q314 321 320 319 Q337 320 354 318', 14, 950]
      ]);
  add('Redondeá el labio inferior y afiná las comisuras. Dejá una franja clara en el centro para conservar el volumen.',
      'Скруглите нижнюю губу и утончите уголки. В центре оставьте светлую полоску, чтобы сохранить объём.', [
        ['M275 330 C293 345 307 350 328 339 Q345 328 353 318', 23, 1090]
      ]);
  add('Borrá las guías. Mirá si la inclinación de los ojos y de la boca sigue acompañando el giro leve de la cabeza.',
      'Уберите направляющие. Проверьте, следуют ли линии глаз и рта лёгкому повороту головы.', [], { erase: ['guide'] });

  add('Construí el primer pendiente empezando por el broche y la pieza redonda. Debajo, encajá la piedra en forma de gota.',
      'Постройте первую серьгу от крепления и круглой детали. Ниже впишите камень в форме капли.', [
        ['M219 292 Q215 300 220 310 L222 321', 15, 860],
        ['M221 321 Q229 332 237 346 Q237 356 224 372 Q216 369 212 356 Q207 343 221 321', 27, 1190]
      ]);
  add('Dibujá el pendiente del otro lado. Completá las cuentas del borde y marcá las facetas de la piedra con líneas finas.',
      'Нарисуйте серьгу с другой стороны. Добавьте бусины по краю и обозначьте грани камня тонкими линиями.', [
        ['M429 264 Q424 274 430 280 L430 297', 15, 840],
        ['M429 295 Q439 307 443 316 Q444 328 430 343 Q422 341 417 328 Q410 317 429 295', 31, 1210]
      ]);

  add('Ubicá la diadema sobre la coronilla. Empezá por la curva de arriba y mantené el mismo giro al pasar por el centro.',
      'Расположите диадему на макушке. Начните с верхней дуги и сохраните её изгиб в середине.', [
        ['M158 120 C179 72 237 38 297 35 C352 33 410 64 455 106', 12, 1440]
      ]);
  add('Trazá otro borde paralelo para darle grosor a la diadema. Dentro de la tira, alterná flores pequeñas y cuentas.',
      'Проведите второй параллельный край, придавая диадеме толщину. Внутри чередуйте маленькие цветы и бусины.', [
        ['M161 128 C189 86 244 51 295 49 C348 46 401 73 457 115', 18, 1390],
        ['M169 112 C207 72 250 43 296 43 C347 41 404 71 449 108', 16, 1300]
      ]);
  add('Trazá el nacimiento del pelo arriba de la diadema. Dibujá dos grupos de arcos que se juntan cerca de la raya.',
      'Наметьте волосы над диадемой. Проведите две группы дуг, сходящихся у пробора.', [
        ['M157 111 C167 61 203 23 254 15 Q284 6 300 21', 41, 1260],
        ['M298 19 C327 0 374 10 410 38 Q447 70 462 113', 43, 1330]
      ]);
  add('Bajá la raya desde la diadema hasta la frente. Dejá que los primeros trazos salgan juntos y después se abran a cada lado.',
      'Продлите пробор от диадемы ко лбу. Начните штрихи близко друг к другу и постепенно разведите их в стороны.', [
        ['M296 54 C297 69 291 92 292 116', 19, 950],
        ['M295 59 C272 54 233 76 213 96 M296 56 C336 59 374 85 395 108', 33, 1140]
      ]);
  add('Dibujá el primer mechón sobre la sien izquierda. Abrí las curvas al llegar al costado de la cabeza y volvé hacia la cara.',
      'Нарисуйте первую прядь над левым виском. Раскройте дуги сбоку головы и поверните их обратно к лицу.', [
        ['M284 66 C239 46 208 100 169 135 C150 156 135 158 130 153', 57, 1360],
        ['M290 95 C251 81 232 120 207 159 C188 189 158 198 127 182', 63, 1350]
      ]);
  add('Trabajá el mechón que va hacia la otra sien. Dibujá una onda amplia y seguí las líneas hasta la vuelta junto a la oreja.',
      'Прорисуйте прядь к другому виску. Сделайте широкую волну и ведите линии до поворота у уха.', [
        ['M301 70 C349 59 389 115 426 132 Q467 152 477 128', 69, 1440],
        ['M298 101 C333 99 359 136 372 158 C402 208 448 201 480 176', 72, 1430],
        ['M337 137 C354 170 373 206 414 222 Q472 245 494 199', 47, 1340]
      ]);
  add('Agregá los mechones que quedan a la izquierda de la cara. Solapá los arcos y afiná las puntas cerca del pendiente.',
      'Добавьте пряди слева от лица. Накладывайте дуги друг на друга, утончая концы возле серьги.', [
        ['M130 151 C114 171 129 209 149 212 C177 214 199 188 218 162', 41, 1200],
        ['M140 205 C124 227 131 255 155 254 Q189 252 207 216', 54, 1270],
        ['M183 237 C159 264 117 263 102 295 Q96 308 110 322', 42, 1170]
      ]);
  add('Prolongá la primera onda larga de la izquierda. Llevá los trazos hacia el hombro y doblalos al llegar al punto más ancho.',
      'Продлите первую длинную волну слева. Ведите линии к плечу и изгибайте у самой широкой части.', [
        ['M205 245 C200 278 162 280 137 312 C112 344 116 379 142 410', 63, 1370],
        ['M206 293 C180 321 156 351 163 384 Q176 408 190 428', 72, 1440]
      ]);
  add('Separá la onda que cae por delante del hombro. Hacé una curva hacia afuera y volvé con otra hacia la prenda.',
      'Отделите волну, падающую перед плечом. Сначала изогните её наружу, затем верните к одежде.', [
        ['M217 327 C199 368 224 396 242 421 C267 453 238 486 209 508', 64, 1490],
        ['M128 333 C90 369 102 419 82 458 C64 501 38 541 33 575', 81, 1460]
      ]);
  add('Completá las ondas de abajo a la izquierda. Dejá franjas blancas entre grupos de trazos para mostrar el brillo sobre cada curva.',
      'Завершите нижние волны слева. Между пучками штрихов оставьте белые полосы бликов.', [
        ['M144 425 C166 465 134 508 96 539 C63 568 32 605 32 658', 104, 1510],
        ['M201 432 C222 482 178 525 143 551 C106 589 82 624 83 660', 102, 1500],
        ['M224 485 C199 522 230 564 181 616 Q154 642 145 659', 104, 1450]
      ]);
  add('Trazá los mechones que bajan detrás del pendiente derecho. Cambiá la dirección de las curvas al doblarlas sobre el hombro.',
      'Прорисуйте пряди за правой серьгой. Меняйте направление дуг, укладывая волосы на плечо.', [
        ['M452 228 C435 259 445 292 434 331 C424 381 440 424 477 437', 64, 1390],
        ['M479 223 C494 268 472 306 479 348 C489 382 501 419 529 440', 78, 1410]
      ]);
  add('Seguí la onda exterior de la derecha hasta el hombro. Afiná las puntas al acercarte a la tela.',
      'Продлите внешнюю волну справа до плеча. Утончите кончики возле ткани.', [
        ['M501 217 C509 257 548 295 548 342 C547 376 582 419 609 442', 88, 1420],
        ['M537 280 C556 307 568 354 589 383 C610 409 620 443 640 469 Q657 502 651 543', 71, 1510]
      ]);

  add('Bajá las líneas del cuello desde la mandíbula. Sugerí las clavículas con pocas marcas claras sobre el pecho.',
      'Проведите линии шеи от челюсти. Наметьте ключицы несколькими лёгкими штрихами.', [
        ['M280 376 C292 414 305 452 318 468', 34, 1110],
        ['M407 332 C400 370 385 407 374 440', 39, 1100],
        ['M236 478 Q272 479 297 493 M323 493 Q335 488 348 465 M348 481 Q374 466 457 459', 26, 1170]
      ]);
  add('Trazá el borde diagonal de la blusa. Acompañá la curva hacia el centro y marcá el giro donde se abre el escote.',
      'Проведите диагональный край блузки. Продолжите дугу к центру и наметьте поворот у выреза.', [
        ['M555 447 C527 442 499 473 478 497 C456 525 425 549 396 559 Q358 579 321 588 Q304 596 289 658', 23, 1590],
        ['M115 578 Q241 581 255 591 Q263 609 271 660', 17, 1050]
      ]);
  add('Dibujá una línea paralela para el ribete. Hacé que la franja se estreche al pasar por el giro de la tela.',
      'Проведите параллельную линию окантовки. Сузьте полоску на повороте ткани.', [
        ['M559 452 C531 447 506 484 483 507 Q438 559 397 573 Q364 585 325 596 Q310 605 298 660', 22, 1450],
        ['M217 577 Q246 581 252 594 L264 660', 19, 1040]
      ]);
  add('Trazá la primera serie de triángulos del bordado. Alterná el sentido de las puntas y adaptá el tamaño a la curvatura del ribete.',
      'Прорисуйте первый ряд треугольников вышивки. Чередуйте направление вершин и меняйте размер по изгибу окантовки.', [
        ['M312 638 C345 610 379 608 414 587 Q433 576 448 565', 57, 1390]
      ]);
  add('Continuá el bordado hacia el hombro. Agregá las puntadas pequeñas del borde y algunas líneas paralelas dentro de cada figura.',
      'Продлите вышивку к плечу. Добавьте мелкие стежки по краю и несколько параллельных линий внутри фигур.', [
        ['M434 563 C468 543 487 514 509 498 Q538 469 566 472', 59, 1400]
      ]);
  add('Marcá la caída de la tela desde arriba del hombro. Definí cada pliegue con una línea larga y otra más tenue a su lado.',
      'Покажите спад ткани от плеча. Обозначьте складки длинной линией и более лёгкой рядом.', [
        ['M533 457 C582 447 625 477 644 526 Q658 569 659 653', 29, 1450],
        ['M574 472 C556 505 554 582 565 655', 47, 1230],
        ['M613 481 C603 529 627 605 627 654', 66, 1310],
        ['M486 510 C476 554 474 616 482 657 M443 542 Q435 595 436 657', 42, 1220]
      ]);
  add('Añadí los trazos más tenues entre el pelo y el cuello, y entre los pliegues de la blusa. Conservá el contraste más fuerte cerca de los ojos.',
      'Добавьте самые лёгкие штрихи между волосами и шеей и в складках блузки. Сохраните самый сильный контраст около глаз.', [
        ['M209 258 Q233 292 258 316 M275 375 Q301 415 327 446', 49, 1040],
        ['M314 650 Q371 617 405 610 M504 517 C501 577 516 615 523 659', 62, 1090],
        ['M50 367 Q85 354 123 310 M260 421 Q277 391 261 365 M562 364 Q600 395 616 438', 65, 1070]
      ]);
  steps.push({
    t: {
      es: 'Compará el retrato completo con la lámina. Alejá la hoja y revisá la mirada, el ritmo de las ondas y la dirección del bordado.',
      ru: 'Сравните законченный портрет с образцом. Отодвиньте лист и проверьте взгляд, ритм волн волос и направление вышивки.'
    },
    draw: [fill(map('M0 0 L660 0 L660 660 L0 660 Z'), { kind: 'trace', dur: 850 })]
  });

  window.LESSONS.push({
    id: 'natasha',
    module: 'retrato',
    level: 'avanzado',
    title: { es: 'Retrato lineal de Nátasha', ru: 'Линейный портрет Наташи' },
    intro: {
      es: 'Dibujá a Nátasha desde el encaje del rostro hasta el bordado de la blusa. Vas a practicar una mirada suave, las ondas largas del pelo y el relieve de la diadema y los pendientes.',
      ru: 'Нарисуйте Наташу от построения лица до вышивки на блузке. Потренируйтесь передавать мягкий взгляд, длинные волны волос и рельеф диадемы и серёг.'
    },
    reference: src,
    ink: { src, x, y, width, height: width },
    steps
  });
}());
