/* Luis Fader Arte — Perfil en acuarela. Recorridos sobre el original, en coordenadas de 622 × 560.
   Orden: formas en rojo → geometría → contornos → detalles → relleno con acuarela.
   La lección ya trae su propio esquema rojo: no necesita entrada en js/esquema.js. */
(function () {
  const { path, smoothD, polyD, ellipseD, hatch, fill } = window.G;
  const src = 'img/perfil-acuarela.webp';
  const scale = 580 / 560;
  const width = 622 * scale, height = 580;
  const x = (800 - width) / 2, y = 10;
  const ROJO = '#d62f22';

  const pt = s => s.split(' ').map(p => { const [a, b] = p.split(',').map(Number); return [x + a * scale, y + b * scale]; });
  const curve = (s, closed) => smoothD(pt(s), closed);
  const shape = s => polyD(pt(s));

  // Esquema en rojo; cada grupo se borra cuando ya está su línea definitiva
  const guide = (id, d, o) => path(d, { id, kind: 'guide', color: ROJO, width: 1.6, ...o });
  const gLine = (id, s) => guide(id, polyD(pt(s), false));
  const gOval = (id, cx, cy, rx, ry) => guide(id, ellipseD(x + cx * scale, y + cy * scale, rx * scale, ry * scale));
  // Línea definitiva
  const ink = (s, w = 2.2, closed) => path(curve(s, closed), { width: w });
  const thin = (s, closed) => ink(s, 1.3, closed);
  const box = (a, b, c, d) => [x + a * scale, y + b * scale, x + c * scale, y + d * scale];
  // Acuarela: descubre el original solo dentro de cada zona
  const wash = (clip, s, w, strength = 1, dur = 1100) =>
    path(curve(s), { kind: 'trace', clip, width: w * scale, strength, dur, lag: dur * .75 });
  const area = (d, strength = 1, dur = 1000) => fill(d, { kind: 'trace', strength, dur, lag: dur * .7 });

  const step = (es, en, ru, draw, erase) => ({ t: { es, en, ru }, draw, erase });

  // ---- contornos, compartidos por el dibujo y las zonas de color ---------
  const FRENTE = '195,111 183,122 178,131 173,142 169,155 165,170 162,185 160,197 163,210 161,220 154,230 145,240 136,249 130,258 128,265 133,272 142,277 152,282';
  const BOCA = '152,282 157,286 157,293 160,300 158,310 161,316 168,323 172,333 173,343 176,354 184,362';
  const MANDIBULA = '184,362 200,363 220,363 240,362 248,367 254,376';
  const GARGANTA = '254,376 260,387 262,400 258,415';
  const NACIMIENTO = '195,111 212,116 228,126 245,141 262,156 275,170 282,183 292,197 303,208 315,213';
  const PELO = '195,111 202,98 220,90 245,83 275,78 310,77 340,83 365,92 385,105 400,118 418,132 430,150 434,175 440,195 450,212 468,225 486,238 497,252 496,270 486,285 488,305 489,316';
  const NUCA = '360,218 362,250 365,290 367,320 372,345 381,370 392,390 403,412';
  const OREJA = '322,226 318,208 319,192 324,181 333,175 343,174 352,180 358,190 360,203 357,218 346,234 332,251';
  const HOMBRO_I = '104,437 75,450 45,463 22,480 10,505 3,535 1,558';
  const HOMBRO_D = '475,385 505,404 530,412 555,425 575,445 585,480 590,520 594,557';
  const ESCOTE = '222,497 250,502 285,507 330,509 380,508 410,502 438,494';

  // ---- zonas de color ----------------------------------------------------
  const zPiel = shape('195,111 178,131 169,155 160,197 163,210 161,220 145,240 130,258 128,265 133,272 152,282 157,293 160,300 158,310 168,323 173,343 184,362 240,362 254,376 262,400 258,415 245,426 190,434 222,497 285,507 330,509 380,508 438,494 447,476 422,437 403,412 381,370 367,320 361,250 360,203 343,174 324,181 317,212 303,208 282,183 262,156 228,126');
  const zPelo = shape('142,182 158,124 178,106 202,94 245,80 310,73 365,88 420,128 438,170 452,165 462,185 456,204 490,234 504,262 494,290 496,322 520,386 510,410 475,388 405,374 392,392 381,370 367,320 361,250 362,203 356,180 343,172 324,178 317,214 303,210 282,185 262,158 228,128 196,116 176,128 164,152 156,180');
  const zAbrigo = shape('0,562 0,500 20,474 60,450 104,433 145,465 190,505 206,562') + ' ' +
    shape('490,562 505,515 498,480 500,412 555,418 582,444 600,562');
  const zPunto = shape('155,360 175,374 254,376 262,400 258,416 190,434 222,497 285,507 380,508 438,494 450,475 425,440 403,412 383,372 440,376 480,382 505,400 502,440 498,480 507,515 490,562 206,562 190,505 145,465 104,440 108,412 116,388 132,368');
  const zFondo = shape('0,0 622,0 622,562 598,562 588,470 560,418 516,400 520,384 497,322 494,290 504,262 490,234 456,204 462,185 452,165 438,170 420,128 365,88 310,73 245,80 202,94 178,106 158,124 142,182 158,200 158,216 124,258 126,276 152,288 154,312 168,336 176,362 254,376 155,360 116,388 104,433 20,474 0,500');

  const formas = [
    step('Empieza por las formas, en rojo y sin apretar. Dibuja un círculo grande para el cráneo. Déjalo un poco a la izquierda del centro de la hoja.',
      'Start with the shapes, in red and without pressing. Draw a large circle for the skull, a little to the left of the centre of the sheet.',
      'Начните с форм: красным карандашом и без нажима. Нарисуйте большой круг для черепа, чуть левее центра листа.',
      [gOval('craneo', 280, 195, 118, 118)]),
    step('Añade la cuña de la cara. Baja casi recto desde el borde izquierdo del círculo, corta la barbilla en horizontal y vuelve a subir hacia la oreja.',
      'Add the wedge of the face. Go almost straight down from the left edge of the circle, cut the chin horizontally and climb back up towards the ear.',
      'Добавьте клин лица. Опуститесь почти прямо от левого края круга, срежьте подбородок горизонталью и поднимитесь обратно к уху.',
      [gLine('cara', '162,195 174,362 242,362 330,250')]),
    step('Sitúa el cuello con dos líneas inclinadas. La de la nuca empieza detrás de la oreja y se abre hacia la derecha.',
      'Place the neck with two slanted lines. The one at the nape starts behind the ear and opens out to the right.',
      'Наметьте шею двумя наклонными линиями. Линия затылка начинается за ухом и расходится вправо.',
      [gLine('cuello', '252,362 262,420'), gLine('nuca', '361,218 367,320 403,412')]),
    step('Encierra la melena en una forma sencilla de lados rectos. Sale de la frente, sobrepasa el círculo por detrás y cae hasta el hombro.',
      'Enclose the hair in a simple straight-sided shape. It leaves the forehead, goes past the circle at the back and falls to the shoulder.',
      'Заключите волосы в простую фигуру с прямыми сторонами. Она начинается у лба, выходит за круг сзади и опускается до плеча.',
      [gLine('melena', '195,111 230,84 320,76 425,138 500,252 510,400 403,412')]),
    step('Plantea el abrigo con formas grandes: un bloque para el cuello vuelto y una diagonal para cada hombro.',
      'Block in the coat with big shapes: one block for the turned-up collar and a diagonal for each shoulder.',
      'Наметьте пальто крупными формами: блок для поднятого воротника и по диагонали на каждое плечо.',
      [gLine('ropa', '104,437 118,382 155,363 254,376 258,415 190,434 104,437'), gLine('ropa', '104,437 22,480 2,558'),
        gLine('ropa', '475,385 575,440 594,557')])
  ];

  const geometria = [
    step('Divide la cara con tres horizontales: la del ojo, la de la base de la nariz y la de la boca. La del ojo pasa casi por el centro del círculo.',
      'Divide the face with three horizontals: the eye, the base of the nose and the mouth. The eye line passes almost through the centre of the circle.',
      'Разделите лицо тремя горизонталями: глаз, основание носа и рот. Линия глаз проходит почти через центр круга.',
      [gLine('ejes', '150,199 345,199'), gLine('ejes', '126,274 300,274'), gLine('ejes', '146,291 260,291')]),
    step('Construye la nariz con un triángulo. La punta es lo que más sobresale de todo el perfil.',
      'Build the nose with a triangle. Its tip sticks out further than anything else in the profile.',
      'Постройте нос из треугольника. Его кончик выступает дальше всего в профиле.',
      [gLine('perfil', '162,214 128,265 157,284 162,214')]),
    step('Completa el perfil con tramos rectos: frente, labios y barbilla. Busca los ángulos; ya los redondearás después.',
      'Complete the profile with straight segments: forehead, lips and chin. Look for the angles; you will round them later.',
      'Дополните профиль прямыми отрезками: лоб, губы, подбородок. Ищите углы, скруглите их позже.',
      [gLine('perfil', '195,111 176,133 160,197 162,214'), gLine('perfil', '157,284 159,300 158,312 172,333 176,356 186,362')]),
    step('Coloca la oreja, un óvalo detrás del centro del círculo. Empieza un poco por encima de la línea del ojo y casi llega a la base de la nariz.',
      'Place the ear, an oval behind the centre of the circle. It starts a little above the eye line and almost reaches the base of the nose.',
      'Разместите ухо — овал позади центра круга. Он начинается чуть выше линии глаз и почти доходит до основания носа.',
      [gOval('oreja', 339, 212, 21, 38)]),
    step('Termina el esquema con el borde del pelo sobre la cara, las dos solapas y la curva del escote. Compara las proporciones antes de seguir.',
      'Finish the sketch with the edge of the hair over the face, the two lapels and the curve of the neckline. Check the proportions before going on.',
      'Завершите схему краем волос у лица, двумя отворотами и дугой выреза. Проверьте пропорции, прежде чем продолжать.',
      [gLine('melena', '195,111 262,156 292,197 318,213'), gLine('ropa', '122,396 195,455 255,558'), gLine('ropa', '104,437 190,505 206,558'),
        gLine('ropa', '403,412 450,475 415,558'), gLine('ropa', '500,415 505,515 490,558'), guide('ropa', curve('222,497 330,511 438,494'))])
  ];

  const contornos = [
    step('Ahora, a lápiz, las líneas importantes. Baja por la frente, entra un poco a la altura del ojo y sal hasta la punta redonda de la nariz.',
      'Now, in pencil, the important lines. Come down the forehead, dip in slightly at eye level and move out to the round tip of the nose.',
      'Теперь карандашом — главные линии. Спуститесь по лбу, слегка уйдите внутрь на уровне глаза и выйдите к округлому кончику носа.',
      [ink(FRENTE, 2.4)]),
    step('Sigue con los labios y la barbilla. Son curvas pequeñas: sale el labio, entra debajo de él y vuelve a salir el mentón.',
      'Carry on with the lips and chin. The curves are small: the lip comes out, the line dips in below it and the chin comes out again.',
      'Продолжите губы и подбородок. Изгибы небольшие: губа выступает, под ней линия уходит внутрь, затем снова выходит подбородок.',
      [ink(BOCA, 2.4)], ['perfil']),
    step('Cierra el mentón por debajo con una línea casi horizontal. Gira y baja por la garganta.',
      'Close the underside of the chin with an almost horizontal line. Turn and go down the throat.',
      'Замкните подбородок снизу почти горизонтальной линией. Поверните и спуститесь по горлу.',
      [ink(MANDIBULA, 2.4), ink(GARGANTA)], ['cara', 'cuello']),
    step('Dibuja la oreja con una sola curva. Es ancha arriba y se estrecha hacia el lóbulo.',
      'Draw the ear with a single curve. It is wide at the top and narrows towards the lobe.',
      'Нарисуйте ухо одной дугой. Вверху оно широкое, к мочке сужается.',
      [ink(OREJA)], ['oreja']),
    step('Traza el nacimiento del pelo. Va en diagonal desde la frente hasta la oreja y separa la cara de la melena.',
      'Draw the hairline. It runs diagonally from the forehead to the ear and separates the face from the hair.',
      'Проведите линию роста волос. Она идёт по диагонали от лба к уху и отделяет лицо от волос.',
      [ink(NACIMIENTO), ink('315,213 317,196 328,177 344,167 358,171 363,188 360,218', 1.8)]),
    step('Rodea la melena por fuera. La curva es tranquila sobre la cabeza y se ondula al caer por detrás.',
      'Go around the outside of the hair. The curve is calm over the head and starts to wave as it falls behind.',
      'Обведите волосы снаружи. Над головой линия спокойная, а сзади, спускаясь, становится волнистой.',
      [ink(PELO), ink('489,316 479,325 492,332 498,350 507,370 512,385 506,399')], ['craneo']),
    step('Baja por la nuca, desde la oreja hasta el cuello del abrigo. Esta línea también marca el borde interior del pelo.',
      'Go down the nape, from the ear to the coat collar. This line is also the inner edge of the hair.',
      'Спуститесь по задней стороне шеи от уха до воротника пальто. Эта линия — ещё и внутренний край волос.',
      [ink(NUCA)], ['nuca', 'melena']),
    step('Dibuja el cuello vuelto de la izquierda. Es una banda gruesa que rodea la garganta y se dobla hacia fuera.',
      'Draw the turned-up collar on the left. It is a thick band that wraps around the throat and folds outwards.',
      'Нарисуйте слева поднятый воротник. Это толстая полоса, которая огибает горло и отворачивается наружу.',
      [ink('104,437 107,415 114,392 130,372 155,363 175,374 205,380 235,379 254,376'),
        ink('258,415 245,425 220,430 190,433 165,425 140,408 122,396')]),
    step('Traza las solapas y el escote. Las dos solapas caen hacia el centro y el escote las une con una curva suave.',
      'Draw the lapels and the neckline. Both lapels fall towards the centre and the neckline joins them with a gentle curve.',
      'Проведите отвороты и вырез. Оба отворота спускаются к центру, а вырез соединяет их плавной дугой.',
      [ink('122,396 145,410 175,432 195,455 215,480 228,505 245,535 256,558'), ink('104,437 120,447 145,465 170,485 190,505 200,525 206,558'),
        ink('403,412 412,425 425,440 443,458 450,475 444,495 430,522 415,558'), ink('498,412 500,440 498,480 505,515 497,540 490,558'), ink(ESCOTE)]),
    step('Termina el contorno con los hombros. El izquierdo cae en una curva larga; el derecho baja casi vertical al final.',
      'Finish the outline with the shoulders. The left one falls in a long curve; the right one ends almost vertical.',
      'Завершите контур плечами. Левое спускается длинной дугой, правое в конце идёт почти вертикально.',
      [ink(HOMBRO_I, 2.4), ink(HOMBRO_D, 2.4), ink('383,372 405,374 440,377 475,385', 1.8)], ['ropa'])
  ];

  const detalles = [
    step('Empieza los detalles por el ojo, que está casi cerrado. Traza el párpado con una curva fina y oscurece las pestañas de delante. Encima, insinúa la ceja.',
      'Begin the details with the eye, which is almost closed. Draw the eyelid with a fine curve and darken the lashes at the front. Above it, hint at the eyebrow.',
      'Начните детали с глаза, он почти закрыт. Проведите веко тонкой дугой и затемните ресницы спереди. Выше едва наметьте бровь.',
      [ink('183,201 190,198 198,197 205,201 210,203', 1.7), thin('183,194 187,198 190,203'), thin('182,199 187,201 194,204'), thin('189,200 187,206 186,213'),
        thin('166,180 175,172 188,166 200,166')], ['ejes']),
    step('Dibuja la aleta de la nariz y la fosa. La fosa es un óvalo estrecho, no un círculo.',
      'Draw the wing of the nose and the nostril. The nostril is a narrow oval, not a circle.',
      'Нарисуйте крыло носа и ноздрю. Ноздря — узкий овал, а не круг.',
      [ink('168,255 174,260 173,268 168,272', 1.7), ink('143,266 150,263 158,265 163,269 158,272 149,271', 1.6, true)]),
    step('Separa los labios con una línea que sube un poco hacia la comisura. Esa subida es la que da la sonrisa.',
      'Separate the lips with a line that rises slightly towards the corner. That rise is what makes the smile.',
      'Разделите губы линией, которая слегка поднимается к уголку. Именно этот подъём создаёт улыбку.',
      [ink('160,299 172,296 186,291 199,289', 1.9), thin('158,294 166,289 178,287 190,287 199,289'), thin('162,306 171,301 183,299')]),
    step('Añade el pliegue de la mejilla y la línea suave de la mandíbula. Casi no aprietes el lápiz.',
      'Add the fold of the cheek and the soft line of the jaw. Barely press the pencil.',
      'Добавьте складку щеки и мягкую линию челюсти. Почти не нажимайте на карандаш.',
      [thin('192,263 202,272 207,281'), thin('240,359 258,353 272,347 284,341 294,330 303,316')]),
    step('Dibuja el interior de la oreja: una curva paralela al borde y el hueco del centro.',
      'Draw the inside of the ear: a curve parallel to the edge and the hollow in the centre.',
      'Нарисуйте ухо внутри: дугу вдоль края и углубление в центре.',
      [ink('327,214 325,198 329,186 337,181 346,184 352,194 351,207', 1.6), thin('328,206 331,198 338,197 343,205 341,215 334,219 329,214', true)]),
    step('Cuelga el pendiente del lóbulo: una piedra pequeña arriba y una gota debajo.',
      'Hang the earring from the lobe: a small stone above and a drop below.',
      'Подвесьте к мочке серьгу: маленький камень сверху и каплю под ним.',
      [path(shape('320,232 325,223 330,231 325,241'), { width: 1.5 }), thin('325,253 325,263'), ink('325,262 331,271 332,278 326,281 321,277 321,270', 1.6, true)]),
    step('Marca el tendón del cuello con una línea larga. Añade las clavículas y los dos tirantes.',
      'Mark the tendon of the neck with a long line. Add the collarbones and the two straps.',
      'Обозначьте мышцу шеи длинной линией. Добавьте ключицы и две бретели.',
      [thin('338,358 331,390 325,420 319,445 317,462'), thin('338,459 368,459'), thin('218,444 240,442 265,438 282,438 295,443'),
        thin('248,424 245,445 247,475 255,501'), thin('253,421 252,450 257,480 263,503'), thin('406,418 402,450 395,480 386,507'), thin('411,424 406,452 398,482 390,507')]),
    step('Peina la parte alta de la cabeza. Los mechones salen de la frente y se curvan por encima de la oreja.',
      'Comb the top of the head. The locks start at the forehead and curve over the ear.',
      'Прочешите верх головы. Пряди начинаются у лба и огибают ухо сверху.',
      [thin('205,106 240,94 280,91 320,99 350,110 384,136'), thin('258,102 285,104 300,113 335,111 360,125 382,146'), thin('212,111 240,121 262,137 285,157 303,169 322,172'),
        thin('230,113 260,127 290,146 325,155 356,164'), thin('255,117 290,130 330,138 365,158'), thin('268,160 284,172 300,186 313,200'), thin('300,84 340,93 372,110 402,136')]),
    step('Deja caer los mechones largos por detrás. Sigue la onda de la melena y no los hagas todos iguales.',
      'Let the long locks fall behind. Follow the wave of the hair and avoid making them all the same.',
      'Опустите сзади длинные пряди. Следуйте волне волос и не делайте их одинаковыми.',
      [thin('363,176 379,192 395,215 398,250 401,300 406,362'), thin('375,152 400,185 425,225 440,265 445,310 450,370'), thin('386,142 415,175 445,215 470,250 476,290 470,330 478,376'),
        thin('368,215 373,260 377,310 388,350 398,370'), thin('384,170 408,215 420,260 424,310 428,368'), thin('404,136 422,165 428,195 452,228 480,250 484,272 474,300'),
        thin('432,195 446,202 455,192 452,173'), thin('480,330 486,350 492,370 494,390')]),
    step('Suelta unos cabellos finos junto a la frente y en las puntas. Rompen el contorno y le dan vida.',
      'Let a few fine hairs loose by the forehead and at the ends. They break up the outline and bring it to life.',
      'Выпустите несколько тонких волосков у лба и на концах. Они разбивают контур и оживляют его.',
      [thin('195,111 180,111 168,122 163,140 159,156 151,177'), thin('190,112 176,119 167,133 162,150'), thin('468,225 484,232 492,248 488,266 478,280'), thin('496,335 494,356 500,376 497,394'), thin('516,407 529,402 538,393'), thin('536,412 547,408 553,400')]),
    step('Raya el cuello del abrigo con líneas cortas que siguen la forma de la banda. Déjalas sueltas: el color hará el resto.',
      'Hatch the coat collar with short lines that follow the shape of the band. Keep them loose: the colour will do the rest.',
      'Заштрихуйте воротник короткими линиями по форме полосы. Пусть они будут свободными, остальное сделает цвет.',
      [hatch(box(104, 360, 264, 436), 8, 80, { clip: shape('122,396 132,374 155,365 175,375 205,381 254,377 261,400 257,415 220,429 190,432 165,424 140,407') }),
        hatch(box(400, 372, 505, 560), 10, 65, { clip: shape('384,373 440,378 475,386 498,412 500,440 498,480 505,515 490,558 415,558 444,495 450,475 425,440 403,412') }),
        hatch(box(104, 396, 256, 560), 10, 20, { clip: shape('122,396 145,410 175,432 195,455 215,480 228,505 256,558 206,558 200,525 190,505 145,465 104,437 110,410') })])
  ];

  const relleno = [
    step('Llega el relleno. Diluye azul con mucha agua y pinta el fondo. Deja sin pintar un borde claro alrededor de la figura.',
      'Now for the fill. Thin some blue with plenty of water and paint the background. Leave a pale unpainted edge around the figure.',
      'Переходим к заливке. Разведите голубую краску большим количеством воды и напишите фон. Оставьте вокруг фигуры светлую незакрашенную кайму.',
      [wash(zFondo, '-20,280 640,280', 760, .5, 2600)]),
    step('Con el papel aún húmedo, carga más azul a la izquierda, frente a la cara. Deja que el agua forme los bordes por su cuenta.',
      'While the paper is still damp, add more blue on the left, in front of the face. Let the water form the edges by itself.',
      'Пока бумага влажная, добавьте больше голубого слева, перед лицом. Пусть вода сама создаст края пятен.',
      [wash(zFondo, '190,40 120,110 60,190 100,250 50,320 120,350 40,450', 150, 1, 1700), area(zFondo, 1, 1200)]),
    step('Espera a que seque. Cubre la cara, la oreja y el cuello con un rosa anaranjado muy aguado.',
      'Wait for it to dry. Cover the face, the ear and the neck with a very watery orange-pink.',
      'Дождитесь высыхания. Покройте лицо, ухо и шею очень жидким розово-оранжевым тоном.',
      [wash(zPiel, '285,40 285,530', 460, .5, 2400)]),
    step('Pon una segunda capa en las sombras: debajo de la barbilla, detrás del tendón del cuello y junto a la nuca. Ahí el tono es más naranja.',
      'Add a second layer in the shadows: under the chin, behind the neck tendon and along the nape. The tone is more orange there.',
      'Положите второй слой в тенях: под подбородком, за мышцей шеи и вдоль затылка. Там тон более оранжевый.',
      [wash(zPiel, '345,250 350,330 340,450', 60, 1, 1100), wash(zPiel, '370,340 400,420 420,480', 50, 1, 900), wash(zPiel, '215,470 265,460 320,490', 80, 1, 900), wash(zPiel, '340,180 340,215', 60, 1, 500)]),
    step('Da un toque de rojo a los labios y un rubor suave a la mejilla. Difumina el rubor con el pincel limpio.',
      'Give the lips a touch of red and the cheek a soft blush. Blend the blush with a clean brush.',
      'Добавьте губам немного красного, а щеке — мягкий румянец. Растушуйте румянец чистой кистью.',
      [wash(zPiel, '156,296 178,291 202,290', 24, 1, 700), wash(zPiel, '225,290 250,297 270,290', 60, 1, 800), area(zPiel, 1, 1200)]),
    step('Pinta toda la melena con amarillo y ocre. Este color claro será la luz del pelo.',
      'Paint all the hair with yellow and ochre. This light colour will be the light in the hair.',
      'Напишите все волосы жёлтым и охрой. Этот светлый цвет станет светом в волосах.',
      [wash(zPelo, '160,150 200,102 300,85 400,120 440,190 490,250 485,330 505,390', 60, 1, 1900), fill(zPelo, { color: '#e3ad3c', fo: .75, dur: 1400 })]),
    step('Superpón marrones, desde la frente hacia atrás y luego hacia abajo. Oscurece más detrás de la oreja y deja asomar el amarillo entre los mechones.',
      'Layer browns over it, from the forehead backwards and then downwards. Go darker behind the ear and let the yellow show between the locks.',
      'Наложите коричневые тона: ото лба назад, затем вниз. За ухом сделайте темнее, а между прядями оставьте просветы жёлтого.',
      [wash(zPelo, '205,110 270,140 330,150 375,180', 70, 1, 1300), wash(zPelo, '370,190 385,270 400,370', 60, 1, 1300), area(zPelo, 1, 1200)]),
    step('Rellena los hombros con gris y mucha agua. Varía la carga del pincel para que queden manchas claras y oscuras.',
      'Fill the shoulders with grey and plenty of water. Vary the load on the brush so that light and dark patches remain.',
      'Залейте плечи серым с большим количеством воды. Меняйте количество краски на кисти, чтобы остались светлые и тёмные пятна.',
      [wash(zAbrigo, '100,460 30,490 150,510 20,550 190,550', 70, 1, 1700), wash(zAbrigo, '510,430 570,460 520,500 590,550', 80, 1, 1300), area(zAbrigo, 1, 700)]),
    step('Haz la textura del cuello y del jersey con rayas cortas en negro, verde y azul. Sigue la dirección del punto.',
      'Create the texture of the collar and the jumper with short strokes in black, green and blue. Follow the direction of the knit.',
      'Передайте фактуру воротника и джемпера короткими штрихами чёрного, зелёного и синего. Следуйте направлению вязки.',
      [wash(zPunto, '240,395 170,395 130,400 170,450 230,550', 60, 1, 1500), wash(zPunto, '230,530 330,535 430,530', 60, 1, 1000), wash(zPunto, '400,385 470,410 470,500 450,560', 80, 1, 1100), area(zPunto, 1, 700)]),
    step('Deja secar y mira el retrato de lejos. Repasa con tinta fina solo el perfil, la oreja y los hombros, donde la línea haya perdido fuerza.',
      'Let it dry and look at the portrait from a distance. With fine ink, go over only the profile, the ear and the shoulders, where the line has faded.',
      'Дайте портрету высохнуть и посмотрите на него издалека. Тонкой тушью обведите только профиль, ухо и плечи — там, где линия ослабла.',
      [area(shape('0,0 622,0 622,560 0,560'), 1, 1400)])
  ];

  const lineal = [...formas, ...geometria, ...contornos, ...detalles];
  const steps = lineal.concat(relleno);

  window.LESSONS.push({
    id: 'perfil-acuarela', module: 'color', level: 'avanzado',
    title: { es: 'Perfil en acuarela', en: 'Profile in watercolour', ru: 'Профиль акварелью' },
    intro: {
      es: 'Dibuja a una mujer de perfil y píntala con acuarela. Empezarás por formas sencillas en rojo, las completarás con geometría y encima trazarás las líneas importantes y los detalles. El color llega al final. Prepara papel de acuarela, un lápiz rojo, un lápiz HB, dos pinceles redondos y un rotulador fino resistente al agua.',
      en: 'Draw a woman in profile and paint her in watercolour. You will start with simple shapes in red, complete them with geometry, and then draw the important lines and the details on top. Colour comes last. Prepare watercolour paper, a red pencil, an HB pencil, two round brushes and a fine waterproof pen.',
      ru: 'Нарисуйте женщину в профиль и раскрасьте портрет акварелью. Вы начнёте с простых форм красным, дополните их геометрией, а поверх проведёте главные линии и детали. Цвет — в самом конце. Приготовьте акварельную бумагу, красный карандаш, карандаш HB, две круглые кисти и тонкий водостойкий линер.'
    },
    paper: '#fff',
    ink: { src, x, y, width, height, color: true, foreground: true, softness: 1.6 },
    reference: src,
    referenceText: { es: 'Abrir la acuarela en grande', en: 'Open the watercolour full size', ru: 'Открыть акварель в полном размере' },
    stages: [
      { id: 'esquema', end: formas.length + geometria.length, title: { es: 'Esquema', en: 'Sketch', ru: 'Схема' },
        link: { es: 'Ver el esquema', en: 'See the sketch', ru: 'Показать схему' } },
      { id: 'lineal', end: lineal.length, title: { es: 'Dibujo lineal', en: 'Line drawing', ru: 'Линейный рисунок' },
        link: { es: 'Ver el lineal', en: 'See the line drawing', ru: 'Показать контур' } },
      { id: 'color', end: steps.length, title: { es: 'Acuarela', en: 'Watercolour', ru: 'Акварель' },
        link: { es: 'Ver la acuarela', en: 'See the watercolour', ru: 'Показать акварель' } }
    ],
    steps
  });
}());
