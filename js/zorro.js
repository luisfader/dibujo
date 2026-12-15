/* Luis Fader Arte · El zorro de fuego
   Curvas en las coordenadas del modelo (512 × 539). Las líneas y los lápices
   de color comparten contornos para que el dibujo conserve su posición. */
(function () {
  const { path, fill, ellipse, circle } = window.G;
  const scale = 1.15, x = 108, y = -12;
  const X = v => +(x + scale * v).toFixed(2);
  const Y = v => +(y + scale * v).toFixed(2);
  // Solo comandos absolutos M, L, Q y C, con pares x y.
  const D = d => d.replace(/(-?\d+) (-?\d+)/g, (_, a, b) => X(a) + ' ' + Y(b));
  const close = (...parts) => parts.join(' ').replace(/ M/g, ' L') + ' Z';
  const step = (es, ru, draw, erase) => ({ t: { es, ru }, draw, erase });
  const guide = { kind: 'guide', color: '#aaa', width: 1.15 };
  const sketch = (d, id) => path(D(d), { ...guide, id });
  const pen = (d, w = 1.65, opts) => path(D(d), { width: w * scale, color: '#232323', ...opts });
  const details = (ds, w = .82) => ds.map(d => pen(d, w, { dur: 410, lag: 170, tip: false }));
  const base = (d, color, lag = 480) => fill(D(d), { color, dur: 800, lag });
  // Las reservas blancas de la máscara dejan ver el lápiz del original por zonas.
  const pencil = (d, dur = 1050, lag = 530) => fill(D(d), { kind: 'trace', dur, lag });
  const brush = (d, width, dur = 1150, lag = 680) =>
    path(D(d), { kind: 'trace', width: width * scale, dur, lag, tip: false });

  // Cabeza. Las dos orejas, los ojos y los mechones son asimétricos.
  const earL = 'M261 217 C217 202 216 153 215 109 C244 129 277 139 303 170';
  const earR = 'M375 168 C387 148 406 130 420 107 C426 124 435 149 434 168 C434 193 416 206 411 226';
  const innerL = 'M261 217 C230 203 225 160 224 122 C254 138 263 169 282 182';
  const innerR = 'M390 185 C394 162 410 142 419 125 C432 167 426 180 407 220';
  const templeL = 'M261 217 C268 198 281 178 303 170';
  const templeR = 'M379 178 C401 183 391 208 411 226';
  const crest = 'M303 170 C321 164 341 157 331 134 Q345 144 346 160 Q359 143 349 133 C360 138 364 148 362 162 Q371 152 368 140 Q376 150 375 168';
  const cheekL = 'M228 252 Q240 251 252 236 L247 235 Q255 231 259 224 L253 225 Q258 222 261 217';
  const cheekR = 'M411 226 L421 230 L412 230 Q423 250 439 258 Q421 258 406 267 L415 273 Q402 272 395 279 L398 279 L383 284';
  const chin = 'M383 284 C366 290 354 300 337 294 L339 296 Q331 295 323 292 C308 289 285 287 263 272 Q246 260 228 252';
  const maskL = 'M232 252 Q243 248 251 243 L249 246 Q258 240 267 239 L264 241 Q274 236 282 235';
  const maskR = 'M390 233 Q399 235 405 240 L404 238 Q417 244 429 253';
  const earHair = [
    'M236 131 Q238 145 247 155 L242 152 Q245 162 253 167 L246 164 Q248 178 264 185 L254 182 Q260 189 269 192',
    'M238 176 Q244 185 255 190 L250 190 Q255 197 263 199 L258 199 Q261 202 265 204',
    'M264 172 Q275 178 282 179 M270 181 L278 184 L272 184 L275 188',
    'M417 139 Q415 155 405 163 L412 159 Q407 170 395 174 L404 173 Q400 180 391 183',
    'M419 156 Q419 168 409 180 L415 177 Q410 190 400 196 L406 195 Q404 200 400 201',
    'M399 206 Q404 202 407 201 M393 190 L399 189 L395 194'
  ];
  const fringe = [
    'M337 142 Q338 158 330 171 Q342 166 346 160',
    'M357 141 Q357 157 348 170 M362 162 L356 170',
    'M374 156 Q371 165 364 172 M375 168 L370 174',
    'M294 167 Q302 169 307 176 M379 161 L374 173'
  ];
  const lidL = 'M282 235 C278 227 286 210 301 209 C315 208 321 218 320 237 Q313 244 302 243 Q290 242 282 235 Z';
  const lidR = 'M355 235 C354 222 362 207 374 207 C385 207 391 218 390 233 Q374 243 355 235 Z';
  const irisL = 'M300 209 C285 212 285 241 302 243 C314 244 321 236 320 224 C319 215 310 208 300 209 Z';
  const irisR = 'M373 207 C359 208 352 237 371 238 C384 239 388 219 382 211 Q379 207 373 207 Z';
  const pupilL = 'M305 210 C319 210 321 234 306 235 C292 236 289 210 305 210 Z';
  const pupilR = 'M374 208 C386 207 386 232 373 232 C360 232 360 209 374 208 Z';
  const nose = 'M332 246 C332 240 354 238 357 244 C359 247 349 254 345 255 C342 254 335 249 332 246 Z';
  const smile = 'M316 258 L319 254 Q331 267 345 257 Q355 264 366 253 L368 258';
  const mouth = 'M321 256 C328 267 331 280 344 279 Q356 279 357 259';
  const tongue = 'M330 270 Q332 260 344 259 Q352 259 353 274';
  const whiskers = [
    'M239 254 Q251 254 266 250 M258 255 L269 254',
    'M256 264 Q271 266 281 262 M274 269 Q283 269 291 265',
    'M283 277 Q295 277 303 273 M302 281 L313 278',
    'M348 288 Q361 289 369 285 M369 279 Q374 282 383 281',
    'M397 244 Q410 246 419 253 M386 251 Q399 254 407 259',
    'M393 259 Q400 261 405 264 M380 269 Q389 274 397 273'
  ];

  // Pechera. Las puntas se solapan sobre el lomo y las dos patas.
  const ruffL = 'M263 272 C255 278 252 295 243 301 Q251 303 257 300 Q252 309 246 312 Q252 314 258 314 Q273 321 290 317 Q282 330 274 331 Q287 341 302 336';
  const bib = 'M302 336 C292 363 314 365 308 392 Q306 400 308 409 L306 407 L308 438 Q328 425 344 406 Q364 382 377 368';
  const ruffR = 'M377 368 Q389 359 391 347 Q392 352 391 357 Q399 350 399 344 Q401 352 408 355 C399 348 406 339 396 324 Q409 331 410 341 Q413 321 402 310 Q415 310 421 294 Q399 307 383 284';
  const locks = [
    'M257 300 Q262 294 265 285 M249 312 Q264 307 270 289',
    'M255 314 Q280 312 289 294 Q286 308 266 316',
    'M290 317 Q298 310 302 300 M281 332 Q304 325 321 295',
    'M302 336 Q307 327 312 321 C302 344 306 369 334 375 Q310 379 301 361',
    'M312 340 Q316 333 323 329 L321 334 Q339 325 339 304 C350 338 316 342 324 372',
    'M334 343 C330 361 351 365 351 384 Q371 365 360 340',
    'M337 294 Q338 304 345 315 M355 308 C348 343 379 340 377 368',
    'M353 297 Q368 310 380 318 Q390 327 385 355',
    'M365 292 C377 308 389 305 399 331 M382 292 L402 310',
    'M391 314 Q399 319 405 326 M365 372 Q360 385 350 398',
    'M322 373 Q333 388 316 413 M340 371 Q343 393 329 404 L333 403 Q322 418 309 425'
  ];
  const back = 'M256 314 C255 328 215 332 190 347 C167 360 159 381 158 416 Q155 444 162 452 L171 453';
  const hip = 'M204 365 C170 365 151 405 171 453 C185 474 220 458 238 455 C267 437 249 365 204 365 Z';
  const rear = 'M197 464 C208 476 229 479 243 479 C263 478 274 461 238 455';
  const belly = 'M261 464 Q272 468 282 465 M308 453 Q321 449 326 424';
  const foreL = 'M257 315 C243 337 252 368 261 390 Q264 398 259 411 L263 407 C267 426 281 450 283 469 C284 480 285 486 307 487 C320 489 333 481 329 470 Q328 464 324 461 Q324 455 312 453 L308 438';
  const foreR = 'M329 421 C328 434 327 455 331 468 Q335 479 362 477 Q382 476 379 466 C378 451 359 456 358 447 C355 418 389 388 397 349';
  const socks = [
    'M271 428 Q274 431 277 430 L277 425 L282 433 L283 427 Q287 433 291 433 L291 429 L295 431 L295 425 L298 427 L300 422 L302 425 L306 419 L308 422',
    'M329 430 L334 426 L334 429 L341 423 L341 428 Q347 426 349 421 L350 425 L354 422 L355 425 L361 421'
  ];
  const toes = [
    'M306 473 Q313 476 310 487 M312 453 Q309 462 315 464 Q326 469 321 484 M314 464 Q319 459 326 463',
    'M347 464 Q350 458 358 460 Q368 464 365 476 M358 453 Q377 458 374 475',
    'M224 464 Q234 466 232 477 M241 465 Q254 468 249 478'
  ];
  // Cola, desde el suelo hasta la punta dorada y de vuelta a la mejilla.
  const lower = 'M162 452 C105 453 66 431 50 365 Q61 390 88 404 C62 374 69 290 101 271 C81 297 82 331 93 354 Q91 314 111 275';
  const outer = 'M111 275 C108 257 93 246 76 242 Q103 242 116 262 C123 209 121 179 87 132 Q109 148 119 177 C116 88 207 -8 338 84';
  const inner = 'M338 84 C264 46 206 71 187 121 C172 167 199 199 227 221 Q215 207 204 186 Q223 202 254 229';
  const flame = 'M60 385 Q96 442 158 444 M88 404 Q98 418 114 426 M95 284 C66 355 111 420 157 434 M93 354 Q100 387 124 411 M111 275 C102 333 105 395 158 428';
  const longHair = [
    'M157 422 C81 351 178 207 98 144',
    'M145 397 C101 320 155 226 119 177',
    'M159 406 C118 315 148 300 130 223',
    'M166 379 C142 303 107 233 125 142 C142 67 220 19 307 66',
    'M175 360 C170 322 145 277 135 229',
    'M190 348 C139 249 96 114 211 59',
    'M201 340 C194 309 158 288 131 194',
    'M233 329 C199 309 158 269 142 201',
    'M247 322 C207 292 160 254 144 178 C126 97 217 16 322 76',
    'M256 305 C218 277 166 232 155 193',
    'M263 272 C177 231 115 131 217 70',
    'M233 251 C181 228 133 119 205 87',
    'M244 244 Q211 229 189 200 M250 235 Q235 230 227 221',
    'M196 195 C145 117 217 42 310 72'
  ];
  const sparks = [
    'M89 70 Q101 69 106 60 Q103 76 105 86 Q99 74 89 70 Z',
    'M122 114 Q124 92 131 79 L135 84 Q126 97 122 114 Z',
    'M66 134 Q77 137 86 154 Z', 'M87 181 L103 193 L101 205 Z',
    'M50 223 Q59 223 52 208 L73 224 Z', 'M38 255 L45 258 L43 265 Z',
    'M30 287 Q36 287 41 297 L36 298 Z', 'M52 285 Q61 302 66 307 Q58 300 57 314 Q51 311 52 285 Z',
    'M41 331 Q51 336 56 346 Q46 345 41 331 Z',
    'M149 471 L168 467 Q176 474 187 476 Q171 482 161 478 Z',
    'M203 38 Q205 32 211 32 Z', 'M258 89 Q261 84 268 86 L273 82 Q270 92 274 97 Z',
    'M311 50 L322 45 L320 41 Q336 49 346 56 Q326 48 311 50 Z', 'M351 48 Q358 49 363 56 Z',
    'M395 112 Q400 92 405 89 Q410 91 395 112 Z', 'M458 197 L464 212 L458 211 Z',
    'M449 248 L456 237 L464 242 Z', 'M446 294 Q458 283 463 266 Q464 282 446 294 Z',
    'M443 320 Q463 310 477 298 Q465 315 443 320 Z',
    'M421 356 Q429 352 432 341 L442 342 Q433 352 421 356 Z',
    'M400 400 Q411 391 417 389 L408 400 Z', 'M384 421 Q389 409 398 411 L386 421 Z',
    'M383 429 Q396 432 407 446 Z'
  ];

  const lineal = [
    step('Deja libre la mitad izquierda para la cola. A la derecha, dibuja un óvalo ancho. La línea de los ojos sube un poco hacia la derecha.',
      'Оставьте левую половину листа для хвоста. Справа наметьте широкий овал. Линия глаз слегка поднимается вправо.',
      [ellipse(X(336), Y(230), 79 * scale, 64 * scale, { ...guide, id: 'head' }),
        sketch('M254 228 L417 220', 'eyes'), sketch('M334 157 L348 298', 'head')]),
    step('Apoya dos triángulos sobre el óvalo. Pon las puntas a la misma altura. El triángulo de la izquierda se abre un poco más.',
      'По бокам овала наметьте два треугольника. Вершины расположите на одной высоте. Левое ухо чуть шире правого.',
      [sketch('M261 217 L215 109 L303 170 Z', 'ears'), sketch('M375 168 L420 107 L411 226 Z', 'ears')]),
    step('Debajo de la cabeza, traza un óvalo para el torso. Añade a la izquierda un círculo más pequeño para el muslo y marca el suelo.',
      'Под головой нарисуйте овал туловища. Слева добавьте круг поменьше для бедра и наметьте линию земли.',
      [ellipse(X(321), Y(365), 73 * scale, 89 * scale, guide),
        circle(X(205), Y(414), 48 * scale, guide), sketch('M141 477 L397 477')]),
    step('Desde el muslo sube con una curva amplia por la izquierda. Gira sobre la oreja y termina por encima de la frente.',
      'От бедра проведите большую дугу слева вверх. Обогните ухо и закончите линию над лбом.',
      [sketch('M174 439 C89 325 73 13 265 56 Q308 61 338 84')]),
    step('Dibuja los bordes de las orejas. Redondea la base y afina las puntas. Traza otra curva por dentro para marcar el pliegue.',
      'Обведите уши. Скруглите их у основания и заострите кончики. Внутри каждого уха проведите ещё одну дугу для складки.',
      [pen(earL, 2), pen(innerL, 1.4), pen(earR, 2), pen(innerR, 1.4)]),
    step('Une las orejas con tres mechones curvos. Empieza cada uno con una curva larga y vuelve con otra más corta. Baja por las sienes.',
      'Соедините уши тремя изогнутыми прядями. Одну сторону каждой пряди рисуйте длинной дугой, другую короткой. Обведите виски.',
      [pen(templeL, 1.9), pen(crest, 1.9), pen(templeR, 1.9), details(fringe, 1.05)], ['ears']),
    step('Saca una punta a cada lado de la cara, a la altura de la nariz. Une las mejillas con una curva suave por debajo del mentón.',
      'Вытяните щёчки в стороны на уровне носа. Соедините их снизу плавной дугой подбородка.',
      [pen(cheekL), pen(cheekR), pen(chin, 1.35)]),
    step('Coloca los ojos sobre la guía, separados por el ancho de un ojo. Engrosa el párpado superior. El ojo de la derecha queda un poco más alto.',
      'Наметьте глаза на направляющей. Оставьте между ними расстояние в один глаз. Утолстите верхнее веко. Правый глаз чуть выше левого.',
      [pen(lidL, 1.5), pen(lidR, 1.5), pen('M281 232 C279 208 316 197 320 230', 2.25),
        pen('M355 230 C358 206 383 196 389 222', 2.25)]),
    step('Traza los iris y las pupilas mirando un poco hacia arriba. Reserva un pequeño círculo de luz arriba a la derecha en cada pupila.',
      'Нарисуйте радужки и зрачки. Лисёнок смотрит чуть вверх. Справа вверху каждого зрачка оставьте круглый блик.',
      [pen(irisL, 1.75), pen(irisR, 1.75), pen(pupilL, 1.4), pen(pupilR, 1.4),
        circle(X(309.5), Y(220), 4.5 * scale, { color: '#232323', width: 1.2 }),
        circle(X(376.6), Y(216.3), 4.2 * scale, { color: '#232323', width: 1.2 })], ['eyes']),
    step('Justo debajo de los ojos, redondea las tres esquinas de la nariz. Una rayita en el centro la une con la sonrisa.',
      'Чуть ниже глаз нарисуйте нос в форме треугольника со скруглёнными углами. Соедините его коротким штрихом с улыбкой.',
      [pen(nose, 1.55), pen('M336 246 Q343 242 352 245', .85),
        pen('M345 255 L345 257', 2), pen(smile, 1.9), pen(mouth, 1.7), pen(tongue, 1.15)]),
    step('Borra las guías de la cara. Marca el límite del hocico claro bajo los ojos. Abre trazos cortos hacia las puntas de las mejillas.',
      'Сотрите направляющие на голове. Наметьте верхний край светлой мордочки под глазами. Проведите короткие штрихи от центра к кончикам щёк.',
      [pen(maskL, 1.05), pen('M319 237 Q327 236 332 239 M352 236 Q355 234 358 235', 1.2),
        pen(maskR, 1.05), details(whiskers, .66)], ['head']),
    step('Dibuja el pelo de las orejas con trazos cortos y finos. Cambia la dirección del trazo en cada pliegue y deja libre el centro.',
      'Короткими тонкими линиями наметьте шерсть внутри ушей. Меняйте направление штриха на складках. Середину оставьте свободной.',
      [details(earHair, .79)]),
    step('Debajo de la cara, abre el pelo del cuello hacia los lados. A la izquierda se curva hacia el lomo. A la derecha se levanta bajo la mejilla.',
      'Под мордочкой разведите пряди воротника в стороны. Слева они загибаются к спине, а справа приподнимаются под щекой.',
      [pen(ruffL, 1.8), pen(ruffR, 1.8)]),
    step('Dibuja la punta larga del pecho entre las patas. Encima, superpone mechones más cortos que caen desde el mentón.',
      'Вытяните нижний край манишки между лапами. Выше нарисуйте короткие пряди, которые спускаются от подбородка и перекрывают друг друга.',
      [pen(bib, 1.45), details(locks.slice(0, 7), 1.2)]),
    step('Completa la parte derecha del pecho. Sigue la curva de cada mechón con una línea más fina y deja espacio entre las puntas.',
      'Закончите правую сторону манишки. Повторите изгиб каждой пряди более тонкой линией. Оставьте просветы между кончиками.',
      [details(locks.slice(7), 1), details([
        'M269 282 Q280 289 305 292 M301 309 L312 297 M288 328 Q302 323 311 310',
        'M316 347 Q315 356 319 360 M324 304 Q318 311 317 323 M329 321 L335 311',
        'M338 351 Q341 360 347 364 M349 353 L351 374 M362 322 Q367 333 377 339',
        'M371 306 Q386 314 391 327 M308 369 Q316 385 312 395 M347 383 Q343 395 334 406'
      ], .63)]),
    step('Del cuello al muslo, baja por el lomo en una curva continua. Redondea el muslo dejando la base algo plana, como si descansara en el suelo.',
      'Проведите плавную линию спины от воротника к бедру. Обведите округлое бедро и слегка уплощите его снизу, где оно касается земли.',
      [pen(back, 1.95), pen(hip, 1.55, { dur: 1360 }),
        pen('M165 388 C178 351 223 347 251 318', .91),
        details(['M171 398 Q177 379 198 373 M209 371 Q228 375 235 390',
          'M172 436 Q178 448 190 451 M205 456 Q226 455 238 444'], .68)]),
    step('Bajo el muslo asoma un pie trasero. Dibuja también los dos tramos del vientre que se verán entre las patas.',
      'Из-под бедра видна задняя лапка. Наметьте также две короткие линии живота между лапами.',
      [pen(rear, 1.9), pen(belly, 1.7)]),
    step('La pata delantera más cercana baja desde el cuello y se adelanta un poco. La otra nace detrás del pecho. Redondea los dos pies.',
      'Ближняя передняя лапа идёт от воротника и выступает чуть вперёд. Вторая выходит из-за манишки. Скруглите обе лапки внизу.',
      [pen(foreL, 1.95, { dur: 1530 }), pen(foreR, 1.95, { dur: 1450 })]),
    step('Separa los dedos con pequeñas curvas. Indica el cambio de pelaje sobre los pies con puntas irregulares. Elimina las guías.',
      'Разделите пальцы короткими дугами. Наметьте неровный край тёмной шерсти над лапками. Сотрите вспомогательные линии.',
      [details(toes, 1.28), details(socks, .87), details([
        'M251 375 Q255 390 251 402 M266 410 L267 399 M284 443 L280 429',
        'M354 432 L357 424 M344 453 Q340 449 342 440 M269 339 Q264 353 271 369',
        'M291 365 Q299 373 299 383 M292 399 Q294 410 291 417 M344 417 Q356 403 364 389'
      ], .75)], ['guide']),
    step('Desde el muslo, lleva la cola hacia la izquierda rozando el suelo. Dibuja dos puntas que se abren y vuelven hacia el cuerpo.',
      'Ведите хвост от бедра влево вдоль земли. Нарисуйте два язычка пламени, которые расходятся в стороны и загибаются к туловищу.',
      [pen(lower, 1.5, { dur: 1950 })]),
    step('Sube por el borde exterior. Al llegar a la altura de los ojos, deja dos puntas finas. Gira por encima de la oreja en un arco amplio.',
      'Поднимайтесь по внешнему краю хвоста. На уровне глаз вытяните два тонких язычка. Над ухом проведите широкую дугу.',
      [pen(outer, 1.45, { dur: 2300 })]),
    step('Vuelve desde la punta hasta la mejilla. Deja una franja de papel entre la cola y la oreja. Añade curvas en la base de la cola.',
      'Вернитесь от кончика хвоста к щеке. Оставьте просвет между хвостом и ухом. Проведите несколько дуг у основания хвоста.',
      [pen(inner, 1.4, { dur: 1520 }), details(flame.split(/ (?=M)/), .91)]),
    step('Dentro de la cola, alterna líneas largas y cortas. Júntalas en las curvas y sepáralas donde la cola se ensancha.',
      'Внутри хвоста чередуйте длинные и короткие линии. На изгибах сближайте их, а в широкой части хвоста оставляйте между ними больше места.',
      longHair.map((d, i) => pen(d, [.8, .6, .95][i % 3], { dur: 990, lag: 214, tip: false }))),
    step('Termina el dibujo lineal con chispas de distintos tamaños. Comprueba los espacios blancos de los ojos y del pecho antes de tomar los lápices de color.',
      'Завершите линейный рисунок искрами разного размера. Прежде чем брать цветные карандаши, проверьте белые участки в глазах и на грудке.',
      [details(sparks, .77)])
  ];

  // Las mismas siluetas delimitan las capas de base y las pasadas de lápiz.
  const face = close(cheekL, templeL, crest, 'M375 178', templeR,
    'M411 226 L421 230 L412 230 Q419 243 429 253 Q409 239 390 233 Q376 244 355 235 Q349 241 332 239 L320 237 Q306 250 282 235 Q260 239 232 252');
  const insideL = close(innerL, 'M282 182 Q269 194 261 217');
  const insideR = close(innerR, 'M407 220 C399 214 398 192 390 185');
  const ears = close(earL, 'M303 170 Q292 173 282 182 C263 169 254 138 224 122 C225 160 230 203 261 217') + ' ' +
    close(earR, 'M411 226 L407 220 C426 180 432 167 419 125 C410 142 394 162 390 185 Q384 178 375 178');
  const muzzle = close('M228 252 Q256 243 282 235 Q306 250 320 237 Q341 242 355 235 Q375 244 390 233 Q416 244 439 258 Q421 258 406 267 L415 273 Q402 272 395 279 L398 279 L383 284', chin);
  const coat = close(back, 'M171 453 C185 474 220 458 238 455 Q254 456 261 464 Q272 468 282 465 L271 428 Q293 439 308 422 L308 392 C314 365 292 363 302 336 Q287 341 274 331 Q282 330 290 317 Q278 321 256 314');
  const leg = 'M329 421 Q371 381 397 349 C389 388 370 400 361 421 L329 430 Z';
  const footL = close(socks[0], 'M308 422 L312 453 Q324 455 324 461 Q328 464 329 470 C333 481 320 489 307 487 C285 486 284 480 283 469 Q282 450 271 428');
  const footR = close(socks[1], 'M361 421 Q356 437 358 447 C359 456 378 451 379 466 Q382 476 362 477 Q335 479 331 468 Q328 459 329 430');
  const footBack = close(rear, 'M238 455 Q216 463 197 464');
  const chest = close(ruffL, bib, ruffR, 'M383 284 Q349 296 337 294 Q293 290 263 272');
  const tail = close(lower, outer, inner, 'M254 229 Q243 249 228 252 Q246 260 263 272 Q252 295 243 301 L257 300 L246 312 L256 314', back);

  const color = [
    step('Empieza el color por las pupilas y la nariz. Con un lápiz muy oscuro, rodea los reflejos sin taparlos. Deja una franja clara bajo cada pupila.',
      'Начните со зрачков и носа. Очень тёмным карандашом аккуратно обойдите блики. Под каждым зрачком оставьте светлую полоску.',
      [pencil(pupilL, 750), pencil(pupilR, 750), pencil(nose, 750)]),
    step('Pinta de amarillo dorado la media luna de cada iris y añade ocre junto al párpado. Usa rojo coral para la lengua y marrón oscuro en las comisuras.',
      'Закрасьте полумесяцы радужек золотисто-жёлтым, а у верхних век добавьте охру. Язычок сделайте коралловым, уголки рта тёмно-коричневыми.',
      [pencil(lidL), pencil(lidR), pencil('M312 258 L320 252 Q342 258 345 254 Q357 261 366 250 L371 259 L359 263 Q355 282 343 282 Q329 281 320 260 Z')]),
    step('Pasa una capa ligera de naranja por la frente y los bordes de las orejas. Respeta las zonas claras del hocico y el interior de las orejas.',
      'Легко закрасьте оранжевым лоб и края ушей. Оставьте светлыми мордочку и внутреннюю часть ушей.',
      [base(face, '#ffa236'), base(ears, '#f78132')]),
    step('Oscurece con rojo anaranjado los bordes de las orejas y las raíces del flequillo. Dirige los trazos hacia el puente de la nariz.',
      'Красно-оранжевым затемните края ушей и основания прядей на макушке. Направляйте штрихи на лбу к переносице.',
      [brush(earL, 8), brush(earR, 8), brush(crest, 7), pencil(face), pencil(ears)]),
    step('En las orejas, sombrea los pliegues con ocre. En las mejillas, combina crema y gris cálido. Deja casi blanco el centro del hocico.',
      'Складки внутри ушей оттените охрой. На щёчках соедините кремовый и тёплый серый. Середину мордочки оставьте почти белой.',
      [pencil(insideL), pencil(insideR), pencil(muzzle), brush(chin, 5), brush(cheekR, 5)]),
    step('Cubre de naranja el lomo, el muslo y la parte alta de las patas. Detente al llegar a los bordes dentados de los calcetines.',
      'Покройте оранжевым спину, бедро и верхнюю часть лап. Остановитесь у зубчатых краёв тёмных носочков.',
      [base(coat, '#ff962a'), base(leg, '#ff8b23'), base('M308 438 L326 424 Q321 449 308 453 Z', '#c95b1c')]),
    step('Redondea el muslo con trazos curvos. Refuerza el borde de abajo con siena tostada. En el hombro, mueve el lápiz de arriba abajo.',
      'Штрихуйте бедро по дуге. Нижний край затемните жжёной сиеной. На плече ведите карандаш сверху вниз.',
      [brush('M171 443 Q219 460 244 432', 14), pencil(hip), brush(back, 6), pencil(coat), pencil(leg),
        pencil('M307 437 L328 420 Q321 450 307 453 Z')]),
    step('Usa marrón castaño en las patas. Oscurece la separación entre los dedos. Sube con trazos cortos para mezclar el marrón con el naranja.',
      'Раскрасьте лапки каштановым. Углубите тени между пальцами. Короткими штрихами вверх соедините коричневый цвет с оранжевым.',
      [pencil(footBack), pencil(footL), pencil(footR), brush(socks[0], 7, 620), brush(socks[1], 7, 620),
        brush('M269 421 Q278 445 283 469 M362 421 L383 383 M194 463 Q205 465 238 455', 7, 720)]),
    step('En el pecho, conserva el blanco del papel. Añade sombra bajo la barbilla y en los huecos entre mechones con gris cálido y ocre claro.',
      'Сохраните белизну бумаги на грудке. Тёплым серым и светлой охрой добавьте тени под подбородком и между прядями.',
      [brush(ruffL, 6), brush(ruffR, 6), pencil(chest, 1350), brush(bib, 6)]),
    step('Da una base amarilla a la cola. Sigue el arco con la mano suelta y presiona muy poco cerca de la punta.',
      'Нанесите на хвост первый слой жёлтого. Свободно ведите руку по дуге. У кончика едва нажимайте на карандаш.',
      [base(tail, '#ffdc56')]),
    step('Añade naranja en la base y junto al lomo. Lleva trazos largos hacia arriba y deja una franja dorada en el centro de la curva.',
      'Добавьте оранжевый у основания хвоста и вдоль спины. Тяните длинные штрихи вверх. В середине изгиба сохраните золотистую полосу.',
      [brush('M157 440 Q70 417 79 318', 22), brush('M157 418 C103 303 131 250 125 158', 24, 1450),
        brush('M240 309 Q161 242 162 150', 30), brush('M162 150 Q164 49 267 56', 18), pencil(tail, 1500)]),
    step('Colorea las chispas con amarillo y oro. Con el lápiz casi tumbado, extiende una sombra gris muy suave bajo las patas y la cola.',
      'Раскрасьте искры жёлтым и золотистым. Почти плашмя проведите карандашом под лапками и хвостом, чтобы получилась лёгкая серая тень.',
      [sparks.map(d => pencil(d, 270, 56)),
        brush('M155 452 Q200 491 252 480 Q331 491 378 475', 21, 1120),
        // Incluye los trazos sueltos del lápiz en el borde y omite el texto del margen izquierdo.
        pencil('M19 18 L493 18 L493 512 L19 512 Z', 850)])
  ];

  window.LESSONS.push({
    id: 'zorro', module: 'color',
    title: { es: 'El zorro de fuego', ru: 'Огненный лисёнок' },
    intro: {
      es: 'Primero dibuja el zorro completo con lápiz HB. En el paso 24 tendrás el dibujo lineal listo para colorear. Prepara amarillo, naranja, rojo, marrón, gris y negro.',
      ru: 'Сначала нарисуйте лисёнка карандашом HB. На шаге 24 линейный рисунок будет готов. Для раскрашивания приготовьте жёлтый, оранжевый, красный, коричневый, серый и чёрный карандаши.'
    },
    ink: { src: 'img/zorro.webp', x, y, width: 512 * scale, height: 539 * scale, color: true, foreground: true },
    paper: '#fff',
    stages: [
      { id: 'lineal', end: lineal.length, title: { es: 'Dibujo lineal', ru: 'Линейный рисунок' },
        link: { es: 'Ver el lineal', ru: 'Показать контур' } },
      { id: 'color', end: lineal.length + color.length, title: { es: 'Color', ru: 'Цвет' },
        link: { es: 'Ver a color', ru: 'В цвете' } }
    ],
    steps: lineal.concat(color)
  });
})();
