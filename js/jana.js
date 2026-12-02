/* Luis Fader Arte — Jana junto a la puerta. Contornos del retrato de 421 × 500. */
(function () {
  const { path, dot } = window.G;
  const scale = 1.14;
  const position = (x, y) => [160 + x * scale, 15 + y * scale];
  const steps = [];
  const guide = { kind: 'guide', tip: false };
  const door = { color: '#746c63', tip: false };

  function add(es, ru, curves, style = {}) {
    const draw = curves.map(([d, width, dur = 620]) => {
      const curve = d.replace(/(\d+(?:\.\d+)?) (\d+(?:\.\d+)?)/g, (_, x, y) =>
        position(Number(x), Number(y)).map(n => n.toFixed(1)).join(' '));
      return path(curve, { width, dur, tip: width >= 1.35, ...style });
    });
    steps.push({ t: { es, ru }, draw });
  }

  add('Reserva la izquierda del papel para la puerta. Con dos guías, marca hacia dónde se inclina el canto y en qué tramo irán los dedos.',
      'Оставьте слева место для двери. Двумя направляющими обозначьте наклон торца и участок, где будут пальцы.',
      [
        ['M199 13 L92 489', .88, 1250],
        ['M176 111 L149 233', .72, 560]
      ], guide);
  add('Encaja la cabeza por detrás del canto. Marca la inclinación de los ojos y de la boca para que el rostro gire hacia la derecha del papel.',
      'Наметьте голову за торцом двери. Обозначьте наклон линии глаз и рта, чтобы лицо было повёрнуто вправо по листу.',
      [
        ['M208 65 C226 32 291 21 319 60 C346 100 362 170 354 235 C345 298 326 358 285 366 C239 375 198 331 185 275 C172 222 180 119 208 65', .85, 1450],
        ['M200 203 L345 171', .72, 790],
        ['M247 306 L329 281', .71, 590]
      ], guide);
  add('Dibuja la arista de la puerta. Es una recta inclinada con cuatro interrupciones, por donde los dedos pasan sobre la madera.',
      'Нарисуйте ребро двери наклонной прямой. Оставьте четыре промежутка там, где пальцы огибают дерево.',
      [
        ['M199 13 L177 110', 1.65, 890],
        ['M173.2 127 L171.2 136', 1.55, 390],
        ['M165.4 162 L164 169', 1.55, 360],
        ['M157.7 197 L156.3 203.5', 1.55, 360],
        ['M150 232 L92 489', 1.65, 1450]
      ]);
  add('Traza una segunda línea paralela y una tercera más fina. La franja que queda entre ellas muestra el grosor de la puerta.',
      'Проведите вторую параллельную линию и ещё одну, потоньше. Полоса между ними показывает толщину двери.',
      [
        ['M189 13 L82 489', 1.35, 1850],
        ['M185 13 L78 489', .62, 1650]
      ], door);
  add('Marca el panel dentro de la hoja de la puerta. Haz que el lado cercano siga el mismo ángulo que el canto.',
      'Наметьте филёнку на полотне двери. Ближний край филёнки идёт под тем же углом, что и торец.',
      [
        ['M17 76 L158 76 L88 395 L17 395 Z', 1.05, 1650],
        ['M25 86 L147 86 L81 385 L25 385 Z', .74, 1450]
      ], door);
  add('Por debajo del panel, prolonga el travesaño con dos líneas. Detén ambas al llegar al borde interior de la puerta.',
      'Под филёнкой проведите две линии поперечины. Остановите обе у внутреннего края двери.',
      [
        ['M17 417 L96 417', .82, 640],
        ['M17 426 L94 426', .61, 630],
        ['M17 52 L180 52', .68, 860]
      ], door);
  add('Empieza por el dedo más alto. Haz que asome desde atrás y que su yema se curve por delante del canto.',
      'Начните с верхнего пальца. Выпустите его из-за двери и загните подушечку перед торцом.',
      [
        ['M184 106 C180 107 176 110 175 114 C173 118 173 123 172 126 Q177 127 182 124 C187 121 190 116 188 111 Q187 108 184 106', 1.12, 890],
        ['M180 110 Q184 109 186 112', .6, 370]
      ]);
  add('Agrega el siguiente dedo. La punta se apoya en el canto y el contorno se ensancha un poco al volver hacia la mano.',
      'Добавьте следующий палец. Кончик опирается на торец, а контур немного расширяется к кисти.',
      [
        ['M185 133 C179 132 173 134 170.5 139 C167 145 165 152 165.2 158 Q167 163 174 163 C180 163 185 159 188 153 C191 147 190 138 185 133', 1.27, 1050],
        ['M174 139 C173 143 171 148 171 151 Q175 153 179 151', .65, 495],
        ['M182 124 Q188 127 188 136', .77, 420]
      ]);
  add('Dibuja otro dedo un poco más abajo. Mantén un espacio pequeño entre las yemas y une los contornos en su nacimiento.',
      'Чуть ниже нарисуйте ещё один палец. Оставьте небольшой просвет между кончиками и соедините контуры у основания.',
      [
        ['M179 168 C173 166 166 168 163.2 172 C160 178 158.3 186 157.8 192 C158 196 161 198 166 199 C174 200 181 194 184 187 C187 179 185 172 179 168', 1.28, 1130],
        ['M166 174 Q163 179 163 186 Q167 189 172 185', .66, 460],
        ['M185 159 Q190 165 184 173', .78, 450]
      ]);
  add('Completa el agarre con el dedo que queda más abajo. Redondea la yema y deja que el lado de la mano se pierda junto al pelo.',
      'Завершите хват нижним пальцем. Скруглите подушечку, а контур кисти мягко прервите возле волос.',
      [
        ['M170 203 C164 201 159 202 156 206 C153 213 151 221 150.6 227 C151 231 155 233 161 233 C168 233 173 229 176 222 C180 214 177 206 170 203', 1.23, 1060],
        ['M159 208 Q156 215 156 221 Q160 223 165 221', .64, 460],
        ['M179 194 Q182 201 175 207', .77, 440],
        ['M172 232 Q172 243 165 252', .73, 480]
      ]);
  add('Dibuja la línea donde nace el pelo en la frente. La raya queda arriba a la derecha y el mechón cercano desciende hacia la sien.',
      'Проведите линию роста волос на лбу. Пробор находится сверху справа, а ближняя прядь спускается к виску.',
      [
        ['M288 33 C264 34 242 34 225 45 C211 54 204 68 202 87 C199 106 204 123 219 137', 1.43, 1190],
        ['M298 31 C314 38 328 51 334 70 C342 94 344 119 340 144', 1.3, 1060]
      ]);
  add('Del lado de la luz, traza la silueta desde la sien hasta el mentón. Haz una curva suave al redondear la mandíbula.',
      'Со стороны света проведите контур от виска до подбородка. Плавно скруглите линию челюсти.',
      [
        ['M340 144 C342 154 339 167 341 177 C341 189 335 202 334 215 C334 229 337 242 332 252 C328 265 325 274 323 289 C321 304 322 322 313 339 C306 352 294 360 278 362 C259 365 242 362 227 357', 1.54, 1530],
        ['M185 161 C194 186 197 213 193 239 C189 265 193 281 203 295', 1.14, 1080],
        ['M199 303 Q211 325 233 337', .61, 570]
      ]);
  add('Construye la ceja cercana con un arco bajo. Reúne varios trazos finos en el centro y afina la punta junto a la sien.',
      'Нарисуйте ближнюю бровь низкой дугой. Сблизьте штрихи в середине и сведите кончик на нет у виска.',
      [
        ['M196 166 C213 155 229 150 248 150 Q268 151 280 156', 1.51, 980],
        ['M199 164 C221 156 243 154 260 160 Q274 162 280 156', .8, 820],
        ['M212 159 Q225 154 238 154', .68, 370],
        ['M232 154 Q248 153 262 156', .7, 420],
        ['M251 154 Q265 154 275 157', .65, 370]
      ]);
  add('Ubica la otra ceja por encima del ojo más lejano. Su arco es más corto y sube con el giro de la cara.',
      'Наметьте вторую бровь над дальним глазом. Её дуга короче и поднимается по наклону лица.',
      [
        ['M315 160 C322 153 328 148 335 146 Q337 145 339 145', 1.27, 730],
        ['M318 158 Q330 153 337 149', .71, 490],
        ['M326 151 Q333 147 338 146', .68, 420]
      ]);
  add('Dibuja el párpado superior del ojo más cercano con una curva firme. El pliegue de arriba lleva menos presión.',
      'У ближнего глаза проведите выразительную дугу верхнего века. Складку над ним рисуйте более лёгким нажимом.',
      [
        ['M216 191 C224 184 235 178 247 178 C255 178 261 181 264.5 186', 1.67, 950],
        ['M219 188 C226 180 235 175 244 174 Q254 173 261 178', .7, 670],
        ['M221 188 Q229 182 236 181', .73, 430]
      ]);
  add('Cierra ese ojo con una línea fina y redondeada. Deja un pequeño espacio en el rincón junto a la nariz.',
      'Замкните глаз тонкой округлой линией. Оставьте небольшой просвет у внутреннего уголка.',
      [
        ['M216.7 191.5 C227 197 240 197.5 248 194.5 C255 192 260 189 264.5 186', .98, 880],
        ['M226 200 Q239 203 252 198', .53, 580]
      ]);
  add('Repite la forma en el ojo lejano. Su abertura se estrecha al acercarse al borde del rostro.',
      'Повторите форму у дальнего глаза. Его разрез сужается у края лица.',
      [
        ['M310 183 C315 176 324 172 332 172 Q337 172 339.4 174.7', 1.34, 840],
        ['M311 183 C319 186.5 328 185.5 338.5 179', .9, 770],
        ['M312 178 Q324 166 335 168.5', .64, 620]
      ]);
  add('Coloca los dos iris mirando hacia el mismo lado de la puerta. El párpado superior interrumpe cada círculo.',
      'Направьте обе радужки в одну сторону, вдоль двери. Верхнее веко перекрывает часть каждой окружности.',
      [
        ['M244 179 C241.5 183 241.5 188 245 192 C249 195.5 254 192 255.5 187 Q256.5 183 254 180', .99, 740],
        ['M328 173 C326 176 327 181 330.3 182 Q335 182.3 336 177 Q336 174.6 334 173', .91, 660],
        ['M244 187 Q246 192 251 191', .53, 355],
        ['M329 179 Q331 181 333 180', .46, 325]
      ]);
  steps.push({
    t: {
      es: 'Marca las pupilas en la misma dirección y deja un brillo pequeño en cada una. Así la mirada queda viva.',
      ru: 'Обозначьте зрачки, направленные в одну сторону, и оставьте на каждом небольшой блик. Так взгляд оживёт.'
    },
    draw: [
      dot(...position(249,185.6), { r: 3.04, color: '#211f1c' }),
      dot(...position(331.7,176.8), { r: 2.45, color: '#211f1c' }),
      dot(...position(249.8,184.35), { r: .84, color: '#fbf8f1' }),
      dot(...position(332.35,175.8), { r: .69, color: '#fbf8f1' })
    ]
  });
  add('Agrega unas pocas pestañas que sigan la curva del párpado. Deja las de abajo más cortas y separadas.',
      'Добавьте несколько ресниц по изгибу века. Нижние ресницы сделайте короче и реже.',
      [
        ['M218.5 188 Q213 189 210 186.5', .71, 320],
        ['M222 184 Q217 184 215 182', .67, 300],
        ['M225.5 182 Q222 182 220 179', .62, 290],
        ['M225 194.5 Q222 196 221 197.5', .5, 270],
        ['M234 196 Q232 198.5 232 199.3', .49, 255],
        ['M337 173 Q340 171 340.5 168.5', .61, 270],
        ['M338 175 Q341 174 342 172', .6, 280]
      ]);
  add('Sugiere el puente con un trazo breve. Dibuja la punta de la nariz con una curva suave hacia la luz.',
      'Короткой линией наметьте переносицу. Плавной дугой передайте кончик носа со стороны света.',
      [
        ['M307 171 C302 183 306 197 313 210', .84, 870],
        ['M320 217 Q329 225 331 235 C330 244 320 251 309 252', 1.02, 930],
        ['M276 241 C271 248 274 255 280 258 Q285 260 289 256', .92, 750]
      ]);
  add('Completa la nariz con una línea corta para el orificio y un trazo más liviano para el ala. Deja limpio el blanco de la punta.',
      'Коротким штрихом обозначьте ноздрю, а более лёгким — крыло носа. Кончик оставьте светлым.',
      [
        ['M291 258 Q297 254.4 303 256.7 Q306 258 309 257.3', 1.14, 515],
        ['M290 262 Q297 260 303 261', .58, 440],
        ['M314 260 Q317 265 317 269', .52, 460],
        ['M282 270 Q281 275 284 279', .49, 400]
      ]);
  add('Marca la línea de los labios. La boca está apenas entreabierta. Afina la línea hasta tocar cada comisura.',
      'Наметьте линию губ. Рот слегка приоткрыт. Ослабляйте нажим к обоим уголкам.',
      [
        ['M250 299 C259 300 269 292 279 291 Q289 290 299 288 C306 286 313 285.5 319.5 285.5', 1.18, 970],
        ['M258 300 C270 302 281 300 292 297 C302 294 311 293 317 288', .79, 730],
        ['M248.5 299 Q251 297 254 296', .57, 310]
      ]);
  add('Dibuja el arco del labio superior y redondea el inferior. Un trazo leve debajo sugiere el volumen de la barbilla.',
      'Обозначьте изгиб верхней губы и скруглите нижнюю. Лёгкий штрих под губой передаст объём подбородка.',
      [
        ['M252 298 C264 292 276 281 286 282 C292 282 295 285 300 282 Q310 278 319.5 285.5', .97, 850],
        ['M256 301 C269 309 279 314 292 314 C304 314 312 308 315.5 300', .92, 890],
        ['M280 310 Q293 312 302 308', .53, 470],
        ['M282 324 Q295 324 301 321', .57, 475]
      ]);
  add('Borra las guías. Desde la mandíbula, sigue el cuello hasta el hombro con una curva larga y deja libre el espacio de la clavícula.',
      'Сотрите направляющие. От челюсти плавно проведите линию шеи до плеча и оставьте свободное место для ключицы.',
      [
        ['M227 357 C217 377 206 394 206 414 C208 438 226 461 244 481', 1.33, 1250],
        ['M129 359 C122 391 123 421 133 449 Q136 462 136 477', .97, 1080],
        ['M165 465 Q181 472 195 476', .61, 540],
        ['M138 484 C147 473 153 461 158 447', .72, 580]
      ]);
  steps.at(-1).erase = ['guide'];
  add('Traza el borde de la blusa donde asoma entre el hombro y el pelo. Un segundo trazo corto basta para indicar la costura.',
      'Наметьте видимый край блузки между плечом и волосами. Второй короткий штрих обозначит шов.',
      [
        ['M244 481 L236 490', 1.17, 430],
        ['M250 482 Q247 486 244 490', .68, 370],
        ['M117 473 Q121 482 122 490', .81, 480]
      ]);
  add('Completa el contorno de la coronilla. Con dos curvas amplias, lleva el pelo desde la raya hacia la puerta y hacia el otro lado.',
      'Завершите контур макушки. Двумя широкими дугами направьте волосы от пробора к двери и в противоположную сторону.',
      [
        ['M289 31 C280 15 261 11 244 12 C226 13 209 23 200 39 Q191 56 189 73', 1.44, 1280],
        ['M295 30 C298 17 314 13 328 18 C353 26 364 49 373 74 C385 106 396 145 397 172', 1.4, 1340],
        ['M212 49 Q224 25 252 21 Q273 19 285 29', .69, 920]
      ]);
  add('Deja caer el pelo del lado derecho en una onda larga. Se ensancha por debajo del mentón y vuelve a curvarse cerca del hombro.',
      'Справа опустите волосы длинной волной. Ниже подбородка прядь расширяется и снова изгибается у плеча.',
      [
        ['M397 172 C399 205 385 236 385 267 C385 301 403 327 402 356 C401 384 410 417 415 449 Q417 470 411 490', 1.39, 1650],
        ['M363 170 C369 205 356 229 350 261 C343 294 351 331 366 359 C381 386 391 408 410 424', 1.21, 1480],
        ['M313 339 C318 362 325 386 337 408 C348 429 359 455 360 488', 1.16, 1350]
      ]);
  add('Traza los mechones de la sien que pasan frente al cuello. Sepáralos con curvas finas y detén cada línea donde entra detrás de la puerta.',
      'Нарисуйте височные пряди, проходящие перед шеей. Разделите их тонкими дугами и прервите линии у двери.',
      [
        ['M184 237 C181 266 193 295 212 317 C228 337 249 344 271 341', .89, 1280],
        ['M172 246 C174 275 186 310 201 328 C214 342 235 352 255 357', .8, 1200],
        ['M158 264 C165 302 174 329 194 354 Q204 368 207 376', .83, 1120],
        ['M155 279 C162 326 151 366 154 400 C156 425 164 447 157 470', .68, 1270],
        ['M197 321 Q219 342 238 348', .55, 520]
      ]);
  add('Dentro de la melena, agrupa las ondas largas. Deja un espacio ancho entre algunos mechones para que el pelo se vea liviano.',
      'Внутри массы волос сгруппируйте длинные волны. Между некоторыми прядями оставьте широкие просветы, чтобы волосы выглядели лёгкими.',
      [
        ['M308 24 C338 31 353 53 360 80 C368 110 375 131 374 160', .91, 1180],
        ['M324 29 C353 46 368 77 375 109 C381 132 387 154 385 177', .75, 1200],
        ['M356 107 C365 143 358 182 351 210', .88, 990],
        ['M380 192 C378 230 365 253 368 286 C371 323 388 350 387 376', .87, 1360],
        ['M361 267 C358 300 369 336 382 363 Q393 388 405 397', .74, 1180],
        ['M325 323 C324 352 346 385 356 407 C368 433 377 459 379 485', .9, 1440],
        ['M337 348 C346 384 363 403 370 428 Q378 446 383 467', .67, 1110],
        ['M355 392 C371 420 393 451 395 487', .72, 960]
      ]);
  add('Saca unos pocos cabellos sueltos. Hazlos más finos y deja que se aparten del borde principal de la melena.',
      'Добавьте несколько выбившихся волосков. Рисуйте их тоньше, слегка отводя от основного контура.',
      [
        ['M352 51 C374 79 378 109 392 133 Q403 150 412 153', .56, 1060],
        ['M393 126 C402 151 407 177 404 198 Q401 215 396 227', .56, 1060],
        ['M292 29 Q289 18 281 14', .59, 490],
        ['M294 26 Q299 13 311 12', .6, 540],
        ['M389 275 Q394 298 409 316', .59, 660],
        ['M382 372 Q398 410 416 416', .58, 820],
        ['M190 257 Q214 277 220 302', .54, 730],
        ['M182 249 Q200 261 211 266', .5, 580]
      ]);
  add('Termina con algunas vetas de madera dentro del panel y en el canto. Mantén la mirada y los dedos como los puntos más claros del dibujo.',
      'В конце добавьте несколько прожилок дерева на филёнке и торце. Следите, чтобы взгляд и пальцы оставались хорошо читаемыми.',
      [
        ['M66 109 Q60 153 62 183', .52, 730],
        ['M116 117 Q110 152 101 181', .56, 760],
        ['M65 241 C63 273 57 294 53 319', .58, 780],
        ['M86 287 Q76 325 74 351', .53, 690],
        ['M155 176 L151 192', .51, 370],
        ['M136 260 L130 287', .55, 470],
        ['M111 373 L105 399', .52, 490]
      ], door);

  window.LESSONS.push({
    id: 'jana',
    module: 'retrato',
    level: 'avanzado',
    title: { es: 'Jana junto a la puerta', ru: 'Яна у двери' },
    intro: {
      es: 'Dibuja a Jana asomándose junto a una puerta de madera. Empieza por el canto y la mano que lo sujeta. Después trabaja la mirada, los labios y las ondas del pelo. Usa un lápiz HB y una goma.',
      ru: 'Нарисуйте Яну, выглядывающую из-за деревянной двери. Начните с торца и кисти, которая за него держится. Затем проработайте взгляд, губы и волны волос. Возьмите карандаш HB и ластик.'
    },
    reference: 'img/jana.webp',
    steps
  });
})();
