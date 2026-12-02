/* Luis Fader Arte — retratos de la máscara veneciana y la capucha rosa. */
(function () {
  const { path, fill } = window.G;

  function study(id, width, height, scale, color = false) {
    const src = 'img/' + id + '.webp';
    const x = (800 - width * scale) / 2;
    const y = (600 - height * scale) / 2;
    const ink = { src, x, y, width: width * scale, height: height * scale, color };
    const steps = [];
    function add(es, ru, curves, { kind = 'main', section, erase } = {}) {
      const draw = curves.map(([d, weight, dur = 620]) => {
        const points = d.replace(/(\d+(?:\.\d+)?) (\d+(?:\.\d+)?)/g, (_, px, py) =>
          `${(x + px * scale).toFixed(1)} ${(y + py * scale).toFixed(1)}`);
        if (kind === 'reveal') return fill(points, { kind: 'trace', dur, lag: dur });
        return path(points, {
          kind, id: section, width: weight * scale, dur,
          color: kind === 'main' && color ? '#6d4933' : undefined,
          tip: kind !== 'trace' || weight < 42
        });
      });
      steps.push({ t: { es, ru }, draw, erase });
    }
    function register(title, intro) {
      window.LESSONS.push({ id, title, intro, module: 'retrato', level: 'avanzado', reference: src, ink, steps });
    }
    return { add, register };
  }

  const child = study('nina-capucha', 768, 512, .9375, true);
  const girl = child.add;
  const skin = { section: 'piel' };
  const hair = { section: 'pelo' };
  const clothing = { section: 'tela' };

  girl('Ubicá el rostro en el centro y dejá espacio arriba para la capucha. Encajá la cabeza con un óvalo y bajá un eje suave hasta el mentón.',
       'Расположите лицо по центру и оставьте сверху место для капюшона. Наметьте голову овалом и проведите лёгкую ось до подбородка.', [
         ['M282 112 C311 82 432 76 464 120 C490 158 476 262 446 300 C418 333 401 342 377 339 C335 335 294 302 284 270 C274 230 269 150 282 112 Z', 1.05, 1410],
         ['M374 84 L387 344', 1]
       ], { kind: 'guide' });
  girl('Marcá la altura de los ojos, la base de la nariz y la boca. Usá tres líneas suaves para comparar las distancias.',
       'Наметьте высоту глаз, основание носа и рот. Тремя лёгкими линиями обозначьте расстояния между ними.', [
         ['M294 201 L463 202', 1, 770],
         ['M348 264 L413 264', 1],
         ['M341 290 L426 291', 1]
       ], { kind: 'guide' });
  girl('Empezá el contorno a la izquierda donde el pelo toca la frente. Bajá por la sien y redondeá la primera mejilla.',
       'Начните левый контур там, где волосы касаются лба. Спуститесь от виска и скруглите первую щёку.', [
         ['M274 120 C279 145 284 170 286 192 C291 231 286 268 300 288 Q309 302 322 309', 1.55, 1250]
       ], skin);
  girl('Completá la mejilla derecha. Uní ambos lados con una mandíbula suave y un mentón ancho y redondeado.',
       'Завершите правую щёку. Соедините обе стороны плавной линией челюсти и широким округлым подбородком.', [
         ['M474 130 C473 159 474 190 472 224 C471 260 468 284 452 301 C433 321 408 337 393 338', 1.58, 1230],
         ['M322 309 C336 320 351 331 365 336 C374 338 385 336 393 338', 1.45, 870]
       ], skin);
  girl('Dibujá el arco interior de la capucha sobre el flequillo. Cerralo a los lados con dos curvas que bajen cerca del pelo.',
       'Прорисуйте внутреннюю дугу капюшона над чёлкой. Продолжите её по бокам рядом с волосами.', [
         ['M266 123 C268 92 286 84 310 83 C354 82 390 71 422 81 C451 89 472 108 477 137', 1.75, 1350],
         ['M266 123 C260 176 266 208 263 249 L260 334', 1.7, 1000],
         ['M477 137 C486 182 481 229 480 271 L479 336', 1.65, 1030]
       ], clothing);
  girl('Trazá el borde de afuera de la capucha. En el dibujo original, la punta llega al borde superior de la hoja.',
       'Проведите наружный контур капюшона. На оригинале его вершина доходит до верхней границы листа.', [
         ['M329 0 C307 26 282 32 265 65 Q247 96 249 137', 1.7, 1100],
         ['M429 0 C453 19 471 43 485 67 C507 105 513 142 511 187', 1.7, 1220]
       ], clothing);
  girl('Prolongá los bordes exteriores hasta los hombros. Dejá que la tela se abra y se arrugue en la parte baja.',
       'Продлите наружные края до плеч. Внизу ткань расходится и собирается в складки.', [
         ['M253 125 C255 176 258 214 252 265 C249 303 242 342 243 380 C242 431 234 470 256 511', 1.6, 1330],
         ['M511 178 C511 222 508 260 512 303 C515 349 513 372 528 385 C538 393 531 408 527 419', 1.6, 1290]
       ], clothing);
  girl('Encajá los hombros con dos curvas bajas. Continuá el contorno de la prenda hasta el borde inferior.',
       'Наметьте плечи двумя пологими линиями. Продолжите контур одежды до нижней границы листа.', [
         ['M246 373 C228 377 208 380 194 392 C176 408 173 471 169 511', 1.6, 1070],
         ['M523 381 C547 393 574 396 605 401 Q634 406 646 420 C656 437 664 483 678 511', 1.55, 1090]
       ], clothing);

  girl('Marcá las cejas con trazos que sigan la dirección del pelo. Una sube en arco y la otra se mantiene más horizontal.',
       'Обозначьте брови штрихами по росту волосков. Одна слегка изгибается дугой, другая лежит почти горизонтально.', [
         ['M292 185 C307 168 324 171 345 176 Q351 176 359 173', 1.7, 980],
         ['M398 173 C416 172 436 177 446 175 Q453 174 460 179', 1.65, 970],
         ['M296 181 Q307 173 316 171 M313 177 L319 172 M326 177 L331 173 M344 180 L350 175 M403 176 L399 172 M418 177 L414 172 M432 178 L430 173 M447 177 L448 173', .91, 830]
       ], skin);
  girl('Dibujá el ojo de la izquierda. Arrancá por el párpado superior y cerrá la forma con una curva más fina debajo.',
       'Нарисуйте левый глаз. Начните с верхнего века и замкните форму более тонкой нижней дугой.', [
         ['M308 201 C319 189 342 188 355 196 Q363 201 365 206', 2.1, 1050],
         ['M309 201 C322 215 344 215 365 206', 1.12, 810],
         ['M315 191 C330 181 352 184 362 197', .82, 660]
       ], skin);
  girl('Trabajá el otro ojo a la misma altura. Dejá el arco superior un poco más marcado que el borde inferior.',
       'Нарисуйте второй глаз на той же высоте. Верхнюю дугу обозначьте чуть увереннее нижней.', [
         ['M406 205 C420 189 440 190 452 201', 2.1, 1030],
         ['M406 205 C422 215 438 214 452 201', 1.12, 790],
         ['M405 196 C415 185 436 184 447 193', .82, 650]
       ], skin);
  girl('Colocá los iris bajo ambos párpados. Centrá las pupilas y reservá un brillo pequeño para que los dos ojos miren en la misma dirección.',
       'Расположите радужки под веками. Поместите зрачки в центре и оставьте небольшие блики, чтобы взгляд был направлен одинаково.', [
         ['M326 193 C320 202 326 212 336 211 C346 211 350 200 343 193 M326 202 C326 191 344 191 344 202 C343 211 327 211 326 202', 1.28, 890],
         ['M417 194 C412 203 416 212 426 212 C436 212 440 202 433 194 M418 202 C418 193 434 193 434 202 C434 212 418 212 418 202', 1.28, 890],
         ['M332 200 C332 196 340 197 339 202 Q338 208 333 204 Z M334 199 L335 199 M422 201 C421 196 431 197 430 203 Q429 208 423 204 Z M424 199 L426 199', 1.4, 830]
       ], skin);
  girl('Agregá pocas pestañas, curvadas desde una raíz más marcada hacia una punta fina. Abrilas hacia los extremos.',
       'Добавьте несколько изогнутых ресниц. Делайте их толще у основания и тоньше к кончикам, направляя к уголкам.', [
         ['M310 198 Q303 199 300 194 Q304 198 308 196 Z M315 194 Q309 193 308 187 Q311 192 316 192 Z M320 192 Q315 190 315 184 Q317 189 322 191 Z M328 191 Q325 187 325 183 Q328 188 330 190 Z', 1, 850],
         ['M433 192 Q439 190 440 186 Q440 191 436 193 Z M440 194 Q446 192 447 187 Q448 193 443 195 Z M446 197 Q451 195 453 191 Q452 197 449 199 Z M451 201 Q456 199 458 196 Q458 201 453 202 Z', 1, 830]
       ], skin);
  girl('Insinuá el puente de la nariz con una línea suave que desaparece a mitad de camino. Reservá la luz del centro.',
       'Лёгкой линией наметьте переносицу и постепенно сведите её на нет. Оставьте центр светлым.', [
         ['M365 198 C374 203 376 209 374 217 L370 232 M391 237 Q397 241 399 250', 1.04, 850]
       ], skin);
  girl('Dibujá las dos aletas y la punta con curvas cortas. Oscurecé apenas las fosas debajo de la nariz.',
       'Короткими дугами нарисуйте крылья и кончик носа. Слегка затемните ноздри.', [
         ['M359 250 Q354 262 363 266 M403 251 Q412 263 405 266 M374 262 Q379 271 387 267 Q392 268 395 261', 1.35, 930],
         ['M365 263 Q367 258 374 262 Q370 261 368 264 M395 263 Q399 257 403 261', 1.25, 690]
       ], skin);
  girl('Marcá la línea donde se juntan los labios y las dos ondas pequeñas del arco de Cupido.',
       'Проведите линию смыкания губ и две небольшие дуги верхней губы.', [
         ['M348 289 Q365 293 377 289 Q386 285 395 289 Q405 291 421 291', 1.65, 910],
         ['M348 289 C362 290 367 278 377 282 Q383 284 388 281 C397 280 406 286 421 291', 1.27, 820]
       ], skin);
  girl('Redondeá el labio inferior y afiná las comisuras. Sumá debajo una línea corta para sugerir el mentón.',
       'Скруглите нижнюю губу и утончите уголки. Под ней короткой линией наметьте подбородок.', [
         ['M351 291 C362 297 369 304 379 304 C399 306 406 301 416 292 M347 285 Q345 290 347 295 M421 286 Q422 291 421 295', 1.23, 950],
         ['M378 317 Q384 311 391 315', .9, 510]
       ], skin);
  girl('Bajá desde la mandíbula para encajar el cuello. Hacé la curva suave del escote y dejá espacio para los mechones largos.',
       'Спуститесь от челюсти к шее. Наметьте плавный вырез и оставьте место для длинных прядей.', [
         ['M335 320 C342 350 335 370 329 382 M442 312 C436 350 439 367 451 378', 1.12, 920],
         ['M354 423 Q368 434 386 430 M347 464 C376 485 431 494 463 473', 1.32, 1270]
       ], skin);

  girl('Formá el lado izquierdo del flequillo con curvas cortas. Desde la capucha, seguí la caída del pelo hasta las puntas.',
       'Левую часть чёлки сформируйте короткими дугами. Ведите линии от капюшона к кончикам волос.', [
         ['M269 120 C279 135 284 145 293 137 Q301 146 309 139 Q317 146 323 139 Q331 145 337 138 Q345 143 351 137 Q358 142 362 135 L366 81', 1.55, 1120],
         ['M291 88 Q278 117 294 139 M302 85 Q287 114 304 142 M314 83 Q301 113 316 141 M326 83 Q313 115 328 141 M336 82 Q325 114 338 139 M347 81 Q335 113 349 139 M357 81 Q348 110 359 136', .99, 1040]
       ], hair);
  girl('Abrí la raya en el centro y dibujá el flequillo del otro lado. Variá un poco el largo de las puntas para que caigan con naturalidad.',
       'Раскройте центральный пробор и нарисуйте вторую половину чёлки. Немного меняйте длину кончиков для естественной формы.', [
         ['M367 82 C372 102 391 122 395 134 Q400 136 404 130 Q409 137 415 131 Q420 138 426 131 Q432 139 437 132 Q443 140 448 132 Q452 138 457 134 Q462 141 470 132', 1.57, 1100],
         ['M378 81 Q382 107 403 133 M390 80 Q394 105 414 133 M403 80 Q407 105 426 133 M416 81 Q425 108 436 133 M430 86 Q440 109 447 134 M442 93 Q452 111 456 134 M454 104 Q465 119 466 134', .97, 1020]
       ], hair);
  girl('Dibujá la masa larga del pelo alrededor del rostro. Doblá las puntas al llegar cerca del escote.',
       'Нарисуйте массу длинных волос вокруг лица. Изогните кончики возле выреза.', [
         ['M271 127 C266 191 276 243 278 295 C277 344 281 421 307 465 C321 488 343 491 362 493', 1.8, 1310],
         ['M290 202 C296 256 300 284 303 324 C306 389 320 446 353 471 Q369 487 366 511', 1.5, 1240],
         ['M473 136 C480 217 467 307 470 370 C471 415 485 454 493 511 M454 301 Q438 339 439 357 Q447 378 465 377', 1.6, 1210]
       ], hair);
  girl('Agregá hebras largas a ambos lados. Seguí las curvas de cada mechón, sobre todo donde se juntan cerca del cuello.',
       'Добавьте длинные волоски с обеих сторон. Следуйте изгибам прядей, особенно там, где они сходятся у шеи.', [
         ['M279 162 C278 263 288 392 310 446 Q327 476 347 483 M286 192 C284 271 296 401 322 453 Q332 470 354 479 M304 320 Q298 365 313 389 M318 313 Q322 350 329 375 M328 321 Q337 359 334 374', .92, 1130],
         ['M471 258 C466 317 457 373 468 419 Q482 458 484 510 M464 319 C460 358 461 392 471 434 Q476 456 477 511 M454 325 Q447 355 456 374', .93, 1110]
       ], hair);
  girl('Marcá las franjas de arriba de la capucha. Hacé que sus bordes acompañen la curva de la tela sobre la cabeza.',
       'Наметьте полосы в верхней части капюшона. Пусть их края следуют изгибу ткани над головой.', [
         ['M289 44 Q303 55 297 66 Q304 68 309 79 M331 10 Q322 25 335 42 Q328 58 346 69 M380 0 Q375 19 378 35 Q371 51 387 71 M407 1 Q398 20 406 38 Q393 64 405 72 M448 20 Q443 35 458 45 Q459 53 451 85', 1.05, 1200],
         ['M264 126 C280 91 308 79 357 77 Q404 68 433 77 Q462 88 481 119', 1.25, 910]
       ], clothing);
  girl('Continuá las franjas en los dos bordes largos. Interrumpí algunas líneas donde la tela se dobla.',
       'Продолжите полосы на длинных боковых краях. Прерывайте отдельные линии на сгибах ткани.', [
         ['M256 168 Q261 177 266 169 M254 242 Q260 234 263 249 M247 319 Q256 309 260 326 M245 385 Q251 374 258 385 M240 459 Q249 446 256 463', 1, 1020],
         ['M490 148 Q501 150 509 140 M488 241 Q500 248 509 240 M487 305 Q499 317 511 311 M484 379 Q495 383 512 372 M496 429 Q507 423 517 431', 1, 1010]
       ], clothing);
  girl('Dibujá los pliegues de los hombros y los bordes del escote. Dejá respirar las zonas claras entre las franjas.',
       'Прорисуйте складки на плечах и края выреза. Оставьте светлые промежутки между полосами.', [
         ['M215 384 C199 399 196 426 190 455 L176 468 M236 392 C215 415 224 462 233 490 M174 487 Q194 479 222 477 M175 500 Q202 490 226 489', 1.02, 1100],
         ['M536 390 C537 414 526 430 536 455 L546 511 M575 400 C555 424 576 476 580 511 M617 406 C608 429 631 465 640 511 M483 402 Q513 452 518 511', 1.04, 1100],
         ['M346 470 C367 483 425 494 466 475', 1.26, 810]
       ], clothing);
  girl('Borrá las guías y compará los contornos con la lámina. Mirá la distancia entre los ojos y cómo la capucha enmarca el rostro.',
       'Уберите направляющие и сравните контуры с оригиналом. Проверьте расстояние между глазами и форму капюшона вокруг лица.', [],
       { erase: ['guide'] });

  girl('Pasá al color. Usá el tono cálido del dibujo para la piel y un rosa suave para los labios. La lámina muestra cómo cambia la presión del lápiz.',
       'Перейдите к цвету. Для кожи возьмите тёплый тон оригинала, для губ — мягкий розовый. На рисунке видно, как меняется нажим карандаша.', [
         ['M272 115 C300 105 348 101 367 84 C394 106 452 106 476 128 L476 242 C476 293 454 311 437 323 C434 353 444 369 467 379 L473 471 C435 506 355 490 329 460 L334 381 Q345 344 335 322 C302 302 288 286 286 238 Z', 0, 1000]
       ], { kind: 'reveal', erase: ['piel'] });
  girl('Recuperá el castaño del pelo. Compará los trazos más oscuros junto al rostro con las hebras claras que bajan al escote.',
       'Верните каштановый цвет волос. Сравните тёмные штрихи у лица со светлыми волосками у выреза.', [
         ['M270 114 C267 87 310 81 367 78 C424 72 470 92 477 127 C487 219 473 339 469 386 Q480 466 509 512 L463 512 C450 476 463 403 467 376 Q438 384 438 354 L440 312 Q468 287 470 225 L471 134 Q429 142 394 132 L366 85 L362 138 Q316 150 277 129 Q290 179 289 219 Q293 285 336 325 Q344 373 333 383 Q326 380 313 372 Q314 442 346 470 Q374 490 367 512 L316 512 Q275 462 273 354 C274 266 264 180 270 114 Z', 0, 1050]
       ], { kind: 'reveal', erase: ['pelo'] });
  girl('Coloreá la capucha y los hombros. Alterná el rosa suave con los espacios claros y seguí las curvas al dibujar las franjas.',
       'Раскрасьте капюшон и плечи. Чередуйте мягкий розовый со светлыми участками и ведите полосы по изгибам ткани.', [
         ['M328 0 L430 0 C487 50 517 91 512 187 L516 330 Q511 370 537 387 C585 405 628 396 649 425 L682 512 L502 512 Q467 446 470 372 L481 231 Q485 161 473 122 C458 85 419 70 375 78 C336 82 276 72 267 119 Q259 164 263 228 L267 356 Q267 465 302 512 L164 512 C176 448 165 390 220 380 L244 375 Q235 360 254 276 L257 196 Q250 156 248 131 Q240 65 298 30 Z', 0, 1080]
       ], { kind: 'reveal', erase: ['tela'] });
  girl('Completá el fondo celeste con un tono parejo. Compará el resultado con el dibujo original, que aparece con sus colores y su firma.',
       'Завершите фон ровным голубым тоном. Сравните результат с оригиналом, который показан в исходных цветах и с подписью.', [
         ['M0 0 L768 0 L768 512 L0 512 Z', 0, 880]
       ], { kind: 'reveal' });

  const man = study('hombre-mascara', 660, 841, .685);
  const drawMan = man.add;
  const trace = { kind: 'trace' };

  drawMan('Encajá la cabeza con un óvalo inclinado. Marcá el eje del rostro y una diagonal que suba hacia el ojo de la derecha.',
          'Наметьте голову наклонным овалом. Проведите ось лица и диагональ, поднимающуюся к правому глазу.', [
            ['M215 133 C228 91 339 80 423 114 C488 152 513 211 485 296 C465 382 415 467 367 473 C332 484 303 441 275 393 C246 340 226 286 214 243 Q196 181 215 133 Z', 1.15, 1500],
            ['M217 316 L404 254 M279 220 C304 295 352 369 367 468', 1.12, 1180]
          ], { kind: 'guide' });
  drawMan('Ubicá la máscara más abajo, en el primer plano. Una guía para el borde superior y otra para el eje te ayudan a encajarla entre las manos.',
          'Расположите маску ниже на переднем плане. Наметьте её верхний край и ось между руками.', [
            ['M14 529 Q176 566 366 518', 1.1, 960],
            ['M165 542 L184 818', 1]
          ], { kind: 'guide' });
  drawMan('Dibujá desde la sien izquierda hasta la mejilla. Seguí el quiebre junto al pómulo y bajá hacia la mandíbula.',
          'Проведите контур от левого виска к щеке. Наметьте поворот у скулы и спуститесь к челюсти.', [
            ['M209 187 C211 227 215 270 230 308 C236 339 251 352 274 378 C283 401 298 420 309 433', 14, 1250]
          ], trace);
  drawMan('Redondeá la barbilla y subí por la mandíbula del otro lado. El tramo que va hacia la oreja se hace más recto.',
          'Скруглите подбородок и поднимитесь по другой стороне челюсти. Участок к уху становится прямее.', [
            ['M309 433 C325 461 354 479 374 472 C412 470 440 438 462 413 Q485 388 493 364 Q501 340 492 314', 20, 1300]
          ], trace);
  drawMan('Dibujá el borde de la oreja y plegalo hacia el lóbulo. Una curva corta adentro muestra el relieve del cartílago.',
          'Обведите ухо к мочке. Короткой внутренней дугой покажите рельеф хряща.', [
            ['M470 216 C471 186 491 175 504 187 C521 199 524 234 511 256 Q493 284 476 280', 17, 1190],
            ['M479 216 Q490 193 501 201 C516 216 498 231 487 237 Q501 246 485 265', 18, 990]
          ], trace);
  drawMan('Trazá las dos cejas con una inclinación firme. La parte más llena queda cerca del entrecejo y cada extremo se afina.',
          'Прорисуйте брови под наклоном. У переносицы они гуще, а к концам утончаются.', [
            ['M223 291 C237 292 252 300 266 292 Q278 287 291 285', 16, 1050],
            ['M306 278 C328 275 351 261 365 250 Q381 242 398 242', 17, 1100]
          ], trace);
  drawMan('Encajá el ojo de la izquierda debajo de la ceja. Marcá más el párpado superior y cerrá la forma con una curva más fina.',
          'Впишите левый глаз под бровью. Верхнее веко проведите увереннее, нижнее — тоньше.', [
            ['M235 306 Q255 291 287 300 Q276 314 258 312 Q243 314 235 306', 10, 1120]
          ], trace);
  drawMan('Trazá el otro ojo siguiendo la diagonal que marcaste. Dejá que el extremo se pierda junto a la sien.',
          'Постройте второй глаз по намеченной диагонали. У виска ослабьте линию внешнего уголка.', [
            ['M338 276 Q355 253 382 260 Q373 274 350 280 L338 276', 10, 1120]
          ], trace);
  drawMan('Dibujá iris y pupilas mirando en la misma dirección. Dejá un reflejo pequeño y suavizá las líneas bajo los párpados.',
          'Нарисуйте радужки и зрачки с одинаковым направлением взгляда. Оставьте маленькие блики и смягчите линии под веками.', [
            ['M262 297 Q262 301 263 307', 17, 830],
            ['M361 258 Q362 263 366 273', 17, 830],
            ['M247 312 Q264 319 279 309 M344 280 Q359 285 379 272', 12, 800]
          ], trace);
  drawMan('Seguí el puente de la nariz desde el entrecejo. Conservá el centro claro y curvá la línea al llegar a la punta.',
          'Проведите спинку носа от переносицы. Оставьте светлый центр и скруглите линию у кончика.', [
            ['M285 291 C291 310 295 334 302 353 C301 366 306 373 316 376', 19, 1220],
            ['M308 289 C318 304 328 330 346 345 Q359 355 351 365', 17, 1160]
          ], trace);
  drawMan('Cerrá la base de la nariz con tres curvas cortas. Marcá la fosa y dejá clara la separación con el labio.',
          'Замкните основание носа тремя короткими дугами. Наметьте ноздрю и оставьте просвет над губой.', [
            ['M305 371 Q317 381 327 373 Q335 369 343 371 Q352 370 353 361', 15, 1020]
          ], trace);
  drawMan('Trazá la línea de la boca. Conservá la inclinación, con una comisura más alta, y definí el arco del labio superior.',
          'Проведите линию рта. Сохраните наклон с одним приподнятым уголком и наметьте дугу верхней губы.', [
            ['M308 411 C325 408 338 408 348 403 Q364 397 395 388', 13, 1180],
            ['M315 409 C328 400 339 396 348 396 Q367 393 392 387', 12, 890]
          ], trace);
  drawMan('Dibujá el labio inferior y la sombra que cae debajo. Usá un trazo suave para redondear el comienzo del mentón.',
          'Нарисуйте нижнюю губу и тень под ней. Мягкой линией скруглите начало подбородка.', [
            ['M316 412 Q353 441 395 393', 24, 1080],
            ['M328 429 Q351 442 374 425', 15, 740]
          ], trace);
  drawMan('Retirá las guías del rostro. Insinuá la barba corta con marcas breves siguiendo el borde de la mandíbula.',
          'Уберите направляющие лица. Короткими штрихами наметьте щетину вдоль челюсти.', [
            ['M312 420 C326 455 347 469 370 467 C422 454 462 410 486 371', 35, 1220],
            ['M317 394 C328 384 342 386 353 387 C372 376 390 373 407 391', 34, 900],
            ['M446 402 C463 374 482 347 479 312', 48, 1010]
          ], { ...trace, erase: ['guide'] });

  drawMan('Ubicá la raya y el mechón que cae sobre la frente. Llevá los trazos hacia arriba al principio y curvalos en la punta.',
          'Наметьте пробор и прядь над лбом. У корней ведите линии вверх, затем изгибайте их к кончикам.', [
            ['M211 223 C225 191 251 163 282 163 C310 167 335 190 342 223 Q351 244 340 255', 31, 1360],
            ['M271 180 C292 174 320 198 331 218 Q337 240 332 252', 27, 1050]
          ], trace);
  drawMan('Desarrollá los mechones levantados a la izquierda. Cada arco sale cerca de la raya y se abre al separarse de los demás.',
          'Разверните приподнятые пряди слева. Каждая дуга выходит рядом с пробором и раскрывается к концу.', [
            ['M271 25 C238 42 204 72 186 100 C164 131 166 173 140 180 C120 186 106 174 99 163', 81, 1270],
            ['M292 50 C262 76 211 104 190 133 C157 171 207 189 158 210 Q125 239 112 218', 82, 1360],
            ['M240 127 C204 180 190 196 168 218 Q142 251 173 282 Q190 295 216 297', 68, 1280]
          ], trace);
  drawMan('Trazá la silueta de arriba con curvas superpuestas. Variá la longitud de cada onda para que la masa tenga volumen.',
          'Соберите верхний силуэт из перекрывающихся дуг. Меняйте длину волн, чтобы волосы выглядели объёмно.', [
            ['M219 89 C245 28 290 15 324 25 C370 8 418 24 445 49 Q484 64 495 88', 78, 1400],
            ['M244 115 C270 55 317 43 370 52 C419 57 461 75 493 109', 86, 1350]
          ], trace);
  drawMan('Completá la masa del lado derecho. Llevá los mechones en diagonal hasta la oreja y arqueá los más cortos en la sien.',
          'Завершите массу волос справа. Ведите пряди по диагонали к уху, а короткие у виска изогните.', [
            ['M230 141 C287 111 345 122 382 150 C432 189 470 175 504 165', 100, 1460],
            ['M272 86 C329 73 405 85 450 111 C501 136 509 151 505 186', 104, 1390],
            ['M308 161 C342 167 377 197 405 210 C434 220 450 212 474 197 C492 181 505 185 519 205', 72, 1310]
          ], trace);
  drawMan('Terminá los mechones detrás de la oreja y las puntas sueltas de la frente. Dejá visibles las franjas claras del pelo.',
          'Дорисуйте волосы за ухом и свободные кончики над лбом. Сохраните светлые полосы в прядях.', [
            ['M476 207 Q502 184 516 223 Q525 258 519 284 Q535 312 523 335', 35, 1130],
            ['M118 131 C122 173 158 158 184 163 Q208 168 221 202 C225 251 196 278 215 304', 58, 1220],
            ['M291 177 C321 187 347 210 369 219 Q394 226 411 214', 44, 1040]
          ], trace);
  drawMan('Bajá desde la mandíbula hacia el cuello. Curvá la línea del otro lado hacia la solapa y encajá el cuello redondo de la camiseta.',
          'Спуститесь от челюсти к шее. С другой стороны изогните линию к лацкану и наметьте круглый вырез футболки.', [
            ['M521 327 C531 363 548 388 570 408', 24, 1040],
            ['M338 465 C344 500 357 539 381 560 Q431 599 530 494', 33, 1320],
            ['M367 569 C409 600 475 580 530 502', 34, 1220]
          ], trace);

  drawMan('Marcá el remate de arriba de la máscara. Trazá un borde curvo entre las esquinas elevadas, como una cinta que se curva frente al pecho.',
          'Наметьте верхний край маски. Между приподнятыми уголками проведите изогнутый ободок.', [
            ['M11 529 Q13 517 26 525 C129 559 245 540 353 518 Q366 510 370 529', 13, 1470]
          ], trace);
  drawMan('Bajá por el costado de la máscara y redondeá la barbilla. Interrumpí el borde donde lo tapan los dedos.',
          'Спуститесь по боковому краю маски и скруглите подбородок. Прерывайте линию там, где её перекрывают пальцы.', [
            ['M11 531 Q6 573 26 625 M38 670 C54 720 92 785 137 809 Q174 830 216 811 C244 802 268 783 293 749', 22, 1280],
            ['M370 529 Q375 565 357 617 M334 669 Q323 707 296 745', 20, 1030]
          ], trace);
  drawMan('Abrí el hueco del primer ojo de la máscara. Dibujá primero su borde interior y repetí la forma con un reborde fino.',
          'Наметьте первый вырез для глаза на маске. Проведите внутренний край и повторите форму тонким ободком.', [
            ['M44 610 Q69 614 82 618 C110 614 145 639 148 664 C134 652 122 649 109 651 Q73 658 44 610', 22, 1430]
          ], trace);
  drawMan('Dibujá el segundo hueco. Dale el mismo ritmo al borde de arriba y cerrá la curva inferior cerca del puente.',
          'Нарисуйте второй вырез. Повторите ритм верхнего края и замкните нижнюю дугу у переносицы.', [
            ['M195 661 C198 631 217 614 249 614 Q279 614 307 602 C288 637 264 654 231 649 Q208 649 195 661', 23, 1430]
          ], trace);
  drawMan('Bajá por la nariz de la máscara. Marcá el puente angosto y abrí la curva al llegar a la punta.',
          'Спуститесь по носу маски. Наметьте узкую переносицу и раскройте дугу у кончика.', [
            ['M166 635 C157 657 165 677 151 692 C131 711 152 726 170 722 Q176 714 188 721 C207 724 215 708 201 696 C188 683 190 659 189 638', 27, 1380]
          ], trace);
  drawMan('Trazá la boca y el mentón de la máscara. Usá labios más pulidos y simétricos que los que dibujaste en el rostro.',
          'Прорисуйте рот и подбородок маски. Губы здесь более гладкие и симметричные, чем на лице.', [
            ['M135 751 Q157 744 172 747 Q183 741 199 748 Q215 753 229 750', 20, 1050],
            ['M134 752 Q150 773 173 768 Q207 776 229 752', 22, 1040],
            ['M178 787 Q183 799 173 811 Q171 814 161 814 M181 791 Q193 819 209 811', 25, 830]
          ], trace);
  drawMan('Agregá una segunda línea de borde y las piezas redondas de arriba. Volvé más firme el contorno de la medalla central.',
          'Добавьте второй край и круглые детали сверху. Увереннее обведите центральный медальон.', [
            ['M12 538 C124 565 240 552 362 525', 21, 1360],
            ['M19 546 Q8 556 18 571 Q31 573 28 552 Z', 19, 850],
            ['M165 561 Q153 562 153 574 Q153 590 168 590 Q184 585 181 572 Q177 562 165 561', 27, 1000],
            ['M354 545 Q345 543 345 556 Q343 571 354 570 Q367 566 365 551 Q360 544 354 545', 21, 900]
          ], trace);
  drawMan('Dibujá los adornos de arriba, desde la medalla hacia los extremos. Variá el tamaño de las curvas para dar ritmo a la filigrana.',
          'Прорисуйте верхний орнамент от медальона к краям. Меняйте размер завитков, чтобы узор выглядел живым.', [
            ['M24 549 C66 562 92 564 116 582 Q150 596 163 638', 41, 1260],
            ['M178 619 Q196 582 235 568 C275 552 322 547 354 546', 45, 1220]
          ], trace);
  drawMan('Trabajá el adorno del lado izquierdo. Seguí las hojas que se doblan y los rizos que se enrollan hacia adentro.',
          'Прорисуйте узор слева. Обведите изогнутые листья и завитки, закрученные внутрь.', [
            ['M43 634 C58 665 85 660 98 661 Q122 654 136 677 C124 697 132 713 122 732 Q123 747 140 784', 82, 1450],
            ['M42 674 C68 704 92 733 118 777 Q136 798 153 803', 44, 1100]
          ], trace);
  drawMan('Completá la filigrana del otro lado. La curva grande nace cerca del ojo y se afina al acercarse a la barbilla.',
          'Завершите узор справа. Большой завиток начинается у глазного выреза и сужается к подбородку.', [
            ['M354 574 C340 606 320 636 300 660 C275 665 235 658 225 685 C243 701 269 712 261 751 Q260 773 242 790', 78, 1440],
            ['M170 641 L171 690', 16, 900]
          ], trace);

  drawMan('Hacé asomar los dedos de la mano izquierda. Curvá las yemas por delante del borde para que se entienda cómo sujetan la máscara.',
          'Прорисуйте видимые пальцы левой руки. Изогните подушечки перед краем маски, показывая хват.', [
            ['M0 629 Q15 625 32 625 Q49 629 44 647 Q42 660 0 667', 27, 960],
            ['M0 679 Q46 686 69 699 Q82 707 71 721 Q59 732 0 720', 29, 1000],
            ['M0 731 Q47 732 77 740 Q93 746 88 757 Q83 770 0 773', 25, 990],
            ['M0 775 Q45 775 77 764 Q96 764 95 776 Q93 795 0 813', 26, 970]
          ], trace);
  drawMan('Trazá el dedo más alto de la otra mano. Apoyá la yema en el borde y seguí la curva hasta los nudillos.',
          'Нарисуйте верхний палец другой руки. Прижмите подушечку к краю и ведите дугу к суставам.', [
            ['M322 624 C334 611 377 626 407 637 Q457 658 482 692 C463 694 436 684 417 678 Q382 664 345 663 C330 658 314 645 322 624', 34, 1350]
          ], trace);
  drawMan('Agregá los dedos doblados que quedan debajo. Separalos con curvas cortas y hacé que se solapen al volver hacia la palma.',
          'Добавьте согнутые пальцы ниже. Разделите их короткими дугами и покажите перекрытия у ладони.', [
            ['M326 673 C300 687 310 711 340 710 Q385 708 415 733', 32, 1130],
            ['M316 709 C288 724 304 751 328 747 Q375 735 406 766', 33, 1130],
            ['M320 747 C290 760 313 785 340 798 Q366 808 387 826', 34, 1140]
          ], trace);
  drawMan('Cerrá la curva de la palma y la muñeca. Indicá las uñas y los pliegues junto a las articulaciones con líneas más finas.',
          'Замкните контур ладони и запястья. Ногти и складки у суставов обозначьте более тонкими линиями.', [
            ['M475 684 C495 700 502 719 500 750 Q502 785 520 812 Q528 827 520 841', 38, 1250],
            ['M331 626 Q344 621 354 627 Q359 637 346 641 Q331 642 331 626', 19, 840],
            ['M0 640 Q17 632 36 636 M5 696 Q29 689 55 702 M342 696 Q352 681 372 685 M342 735 Q351 720 372 727 M330 777 Q340 767 356 775', 52, 1240]
          ], trace);

  drawMan('Trazá los hombros por detrás de la máscara. Practicá el cambio de dirección desde cada hombro hasta la solapa.',
          'Наметьте плечи позади маски. Проследите, как меняется направление линии от плеча к лацкану.', [
            ['M114 541 C144 510 214 498 266 468 Q282 443 301 420', 32, 1260],
            ['M528 346 Q575 342 597 369 Q629 397 659 436', 32, 1220],
            ['M264 470 C245 496 223 520 200 542 Q255 544 283 529 C308 510 327 493 337 473', 46, 1320]
          ], trace);
  drawMan('Definí la solapa abierta de la derecha. Dibujá la costura siguiendo el borde y redondeá la punta donde la tela gira.',
          'Прорисуйте правый открытый лацкан. Проведите шов вдоль края и скруглите угол сгиба.', [
            ['M574 360 C579 402 552 455 521 501 Q504 521 514 555 C534 547 549 573 582 568 Q623 569 659 550 C656 504 655 458 652 425', 38, 1470],
            ['M587 368 Q628 414 642 441 Q651 490 652 548 Q613 560 580 563 Q550 560 516 553', 30, 1240]
          ], trace);
  drawMan('Dibujá el cierre principal en diagonal. Repetí los dientes con marcas cortas y mantené la línea entre la mano y la solapa.',
          'Прорисуйте основную молнию по диагонали. Повторите зубцы короткими штрихами между рукой и лацканом.', [
            ['M520 552 C483 575 464 620 460 671', 30, 1230],
            ['M307 735 Q290 785 274 840', 27, 1110],
            ['M504 715 C557 691 610 676 659 672 L659 693 Q579 710 504 734 Z', 33, 1290]
          ], trace);
  drawMan('Agregá pliegues largos en la chaqueta. Orientalos hacia la costura, las solapas y la muñeca para que sigan la caída de la tela.',
          'Добавьте длинные складки на куртке. Направьте их к швам, лацканам и запястью по падению ткани.', [
            ['M654 568 C604 600 564 646 531 692', 78, 1400],
            ['M654 700 C605 748 586 805 570 841', 135, 1410],
            ['M455 582 Q416 631 386 635 M327 762 Q340 806 355 841 M94 760 Q100 805 113 841', 61, 1140],
            ['M0 798 Q13 827 39 841 M62 773 L63 841 M142 811 L132 841', 58, 920]
          ], trace);
  drawMan('Revisá los contrastes. Dejá los detalles de la barba más livianos que los bordes de la máscara, y cerrá con las líneas finas de la ropa y el pelo.',
          'Проверьте контраст. Сделайте щетину легче контуров маски и завершите рисунок тонкими линиями одежды и волос.', [
            ['M215 283 C263 321 262 358 285 389 M375 292 C426 302 442 333 437 371', 70, 990],
            ['M232 508 C264 488 310 484 329 457 M540 480 Q573 454 588 433', 74, 1030],
            ['M31 540 C114 601 203 554 349 534 M23 608 Q132 656 179 677 Q228 684 327 612', 92, 1160],
            ['M4 792 Q58 811 105 830 M346 808 Q385 822 433 840', 94, 890]
          ], trace);
  drawMan('Compará el retrato completo con la lámina. Alejá un poco la hoja y comprobá la inclinación de la mirada, el peso de la máscara y el agarre de los dedos.',
          'Сравните законченный портрет с образцом. Отодвиньте лист и проверьте наклон взгляда, объём маски и хват пальцев.', [
            ['M0 0 L660 0 L660 841 L0 841 Z', 0, 900]
          ], { kind: 'reveal' });

  man.register({ es: 'Retrato de un hombre con máscara veneciana', ru: 'Портрет мужчины с венецианской маской' }, {
    es: 'Un retrato lineal con dos focos. Primero construí la mirada y la caída del pelo. Después dibujá la máscara veneciana por delante del pecho, con las manos y el relieve de sus adornos.',
    ru: 'Линейный портрет с двумя акцентами. Сначала постройте взгляд и волосы, затем прорисуйте венецианскую маску перед грудью, руки и рельефный орнамент.'
  });

  child.register({ es: 'Retrato de una niña con capucha', ru: 'Портрет девочки в капюшоне' }, {
    es: 'Construí el rostro de frente y dibujá el flequillo y los pliegues de la capucha. Al final se revela la ilustración original a color de Luis Fader.',
    ru: 'Постройте лицо анфас и прорисуйте чёлку и складки капюшона. В конце откроется оригинальный цветной рисунок Луиса Фадера.'
  });
}());
