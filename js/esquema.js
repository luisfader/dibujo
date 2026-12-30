/* Luis Fader Arte — esquema en rojo.
   Antes de las líneas definitivas, cada dibujo se plantea entero con un esquema
   lineal rojo. Aquí se decide qué líneas lo forman y en qué momento aparece.

   PLAN[lección] = lista de pasos nuevos:
     tras    después de qué paso de la lección aparece (0 = al principio)
     texto   clave de TEXTOS
     de      líneas de la lección que se repiten en rojo: '5' son todas las del
             paso 5; '5:0,2', solo la primera y la tercera de ese paso
     trazos  curvas propias: [paso que las sustituye, 'x,y x,y …']
   Los números de paso son los de la lección, sin contar los pasos del esquema.
   Cada línea roja se borra cuando ya está dibujada su línea definitiva. */
(function () {
  const { path, smooth } = window.G;

  const TEXTOS = {
    retratoS: {
      es: 'Dibuja en rojo el esquema del retrato, sin apretar. Por ahora solo las líneas grandes: el contorno de la cara, el pelo, el cuello y los hombros.',
      en: 'Sketch the whole portrait in red, pressing lightly. For now, only the big lines: the outline of the face, the hair, the neck and the shoulders.',
      ru: 'Наметьте красным схему всего портрета, не нажимая на карандаш. Пока только большие линии: контур лица, волосы, шея и плечи.'
    },
    retratoF: {
      es: 'Completa el esquema rojo con los rasgos: cejas, ojos, nariz y boca. Haz líneas sencillas, sin sombras ni detalles. A partir de aquí dibujarás encima todo lo demás.',
      en: 'Complete the red sketch with the features: eyebrows, eyes, nose and mouth. Use simple lines, with no shading or detail. From here on you will draw everything else on top.',
      ru: 'Дополните красную схему чертами лица: брови, глаза, нос и рот. Только простые линии, без теней и деталей. Дальше поверх схемы вы нарисуете всё остальное.'
    },
    cervantesS: {
      es: 'Dibuja en rojo el esquema del retrato, sin apretar. Por ahora solo las líneas grandes: la cabeza, la oreja, la gola con sus rollos y los hombros.',
      en: 'Sketch the whole portrait in red, pressing lightly. For now, only the big lines: the head, the ear, the ruff with its rolls and the shoulders.',
      ru: 'Наметьте красным схему всего портрета, не нажимая на карандаш. Пока только большие линии: голова, ухо, воротник с его складками и плечи.'
    },
    cervantesF: {
      es: 'Completa el esquema rojo con las cejas, los ojos, la nariz larga y el bigote. Haz líneas sencillas, sin sombras. A partir de aquí dibujarás encima todo lo demás.',
      en: 'Complete the red sketch with the eyebrows, the eyes, the long nose and the moustache. Use simple lines, with no shading. From here on you will draw everything else on top.',
      ru: 'Дополните красную схему бровями, глазами, длинным носом и усами. Только простые линии, без теней. Дальше поверх схемы вы нарисуете всё остальное.'
    },
    figuraS: {
      es: 'Dibuja en rojo el esquema de toda la figura, sin apretar: la cara, la silueta del pelo, los brazos y las grandes curvas del vestido.',
      en: 'Sketch the whole figure in red, pressing lightly: the face, the silhouette of the hair, the arms and the big curves of the dress.',
      ru: 'Наметьте красным схему всей фигуры, не нажимая на карандаш: лицо, силуэт волос, руки и большие изгибы платья.'
    },
    figuraF: {
      es: 'Completa el esquema rojo con los rasgos de la cara y la mano que toma la tela. Bastan unas líneas muy sencillas. A partir de aquí dibujarás encima todo lo demás.',
      en: 'Complete the red sketch with the features of the face and the hand holding the fabric. A few very simple lines are enough. From here on you will draw everything else on top.',
      ru: 'Дополните красную схему чертами лица и рукой, которая держит ткань. Достаточно нескольких очень простых линий. Дальше поверх схемы вы нарисуете всё остальное.'
    },
    bogatirS: {
      es: 'Dibuja en rojo el esquema de toda la figura, sin apretar: el casco, la mano alzada, la barba, los brazos, el torso y el escudo.',
      en: 'Sketch the whole figure in red, pressing lightly: the helmet, the raised hand, the beard, the arms, the torso and the shield.',
      ru: 'Наметьте красным схему всей фигуры, не нажимая на карандаш: шлем, поднятая рука, борода, руки, торс и щит.'
    },
    bogatirF: {
      es: 'Completa el esquema rojo con las cejas, los ojos, la nariz y el bigote. Haz líneas sencillas, sin detalles. A partir de aquí dibujarás encima todo lo demás.',
      en: 'Complete the red sketch with the eyebrows, the eyes, the nose and the moustache. Use simple lines, with no detail. From here on you will draw everything else on top.',
      ru: 'Дополните красную схему бровями, глазами, носом и усами. Только простые линии, без деталей. Дальше поверх схемы вы нарисуете всё остальное.'
    },
    eugeniaS: {
      es: 'Dibuja en rojo el esquema del retrato, sin apretar. Por ahora solo las líneas grandes: el contorno de la cara, la hoja, la melena, el cuello y los hombros.',
      en: 'Sketch the whole portrait in red, pressing lightly. For now, only the big lines: the outline of the face, the leaf, the hair, the neck and the shoulders.',
      ru: 'Наметьте красным схему всего портрета, не нажимая на карандаш. Пока только большие линии: контур лица, лист, волосы, шея и плечи.'
    },
    janaS: {
      es: 'Dibuja en rojo el esquema de toda la escena, sin apretar: el canto de la puerta, los dedos, el contorno de la cara y la silueta del pelo.',
      en: 'Sketch the whole scene in red, pressing lightly: the edge of the door, the fingers, the outline of the face and the silhouette of the hair.',
      ru: 'Наметьте красным схему всей сцены, не нажимая на карандаш: край двери, пальцы, контур лица и силуэт волос.'
    },
    trenzaS: {
      es: 'Dibuja en rojo el esquema del retrato, sin apretar. Por ahora solo las líneas grandes: la cara, el pelo con la trenza, la mano, el antebrazo y los hombros.',
      en: 'Sketch the whole portrait in red, pressing lightly. For now, only the big lines: the face, the hair with the braid, the hand, the forearm and the shoulders.',
      ru: 'Наметьте красным схему всего портрета, не нажимая на карандаш. Пока только большие линии: лицо, волосы с косой, кисть, предплечье и плечи.'
    },
    mascaraS: {
      es: 'Dibuja en rojo el esquema de toda la escena, sin apretar: la cabeza y el pelo, el contorno de la máscara, las manos y la chaqueta.',
      en: 'Sketch the whole scene in red, pressing lightly: the head and hair, the outline of the mask, the hands and the jacket.',
      ru: 'Наметьте красным схему всей сцены, не нажимая на карандаш: голова и волосы, контур маски, руки и куртка.'
    },
    mascaraF: {
      es: 'Completa el esquema rojo con los rasgos del hombre y los de la máscara: ojos, nariz y boca. Haz líneas sencillas, sin adornos. A partir de aquí dibujarás encima todo lo demás.',
      en: 'Complete the red sketch with the man’s features and those of the mask: eyes, nose and mouth. Use simple lines, with no ornament. From here on you will draw everything else on top.',
      ru: 'Дополните красную схему чертами мужчины и маски: глаза, нос и рот. Только простые линии, без украшений. Дальше поверх схемы вы нарисуете всё остальное.'
    },
    capuchaS: {
      es: 'Dibuja en rojo el esquema del retrato, sin apretar. Por ahora solo las líneas grandes: la cara, la capucha, el pelo largo y los hombros.',
      en: 'Sketch the whole portrait in red, pressing lightly. For now, only the big lines: the face, the hood, the long hair and the shoulders.',
      ru: 'Наметьте красным схему всего портрета, не нажимая на карандаш. Пока только большие линии: лицо, капюшон, длинные волосы и плечи.'
    },
    natashaS: {
      es: 'Dibuja en rojo el esquema del retrato, sin apretar. Por ahora solo las líneas grandes: la cara, la diadema, la silueta del pelo, el cuello y el borde de la blusa.',
      en: 'Sketch the whole portrait in red, pressing lightly. For now, only the big lines: the face, the headband, the silhouette of the hair, the neck and the edge of the blouse.',
      ru: 'Наметьте красным схему всего портрета, не нажимая на карандаш. Пока только большие линии: лицо, ободок, силуэт волос, шея и край блузки.'
    },
    fernandoS: {
      es: 'Dibuja en rojo el esquema del retrato, sin apretar. Por ahora solo las líneas grandes: la cara, la oreja, el pelo, el cuello de la camisa y el abrigo.',
      en: 'Sketch the whole portrait in red, pressing lightly. For now, only the big lines: the face, the ear, the hair, the shirt collar and the coat.',
      ru: 'Наметьте красным схему всего портрета, не нажимая на карандаш. Пока только большие линии: лицо, ухо, волосы, воротник рубашки и пальто.'
    },
    fernandoF: {
      es: 'Completa el esquema rojo con las gafas y los rasgos: cejas, ojo, nariz y boca. Haz líneas sencillas, sin rayado. A partir de aquí dibujarás encima todo lo demás.',
      en: 'Complete the red sketch with the glasses and the features: eyebrows, eye, nose and mouth. Use simple lines, with no hatching. From here on you will draw everything else on top.',
      ru: 'Дополните красную схему очками и чертами лица: брови, глаз, нос и рот. Только простые линии, без штриховки. Дальше поверх схемы вы нарисуете всё остальное.'
    },
    dragonS: {
      es: 'Con todas las formas en su sitio, une el conjunto en un solo esquema rojo: el dragón, la cara, el pelo, las manos y el vestido. A partir de aquí dibujarás encima, en negro.',
      en: 'With all the shapes in place, join everything into a single red sketch: the dragon, the face, the hair, the hands and the dress. From here on you will draw on top, in black.',
      ru: 'Когда все формы на местах, объедините их в одну красную схему: дракон, лицо, волосы, руки и платье. Дальше вы будете рисовать поверх, чёрным.'
    },
    vista: {
      es: 'Dibuja en rojo el esquema completo de esta vista con pocas líneas, sin apretar. Después repasarás cada parte con la línea definitiva.',
      en: 'Sketch this whole view in red with just a few lines, pressing lightly. Then you will go over each part with the final line.',
      ru: 'Наметьте красным всю схему этого ракурса несколькими линиями, не нажимая на карандаш. Затем вы обведёте каждую часть окончательной линией.'
    },
    objeto: {
      es: 'Dibuja en rojo el esquema completo, sin apretar: la forma de la manzana, el rabito, la hoja y el borde de la mesa. Después dibujarás encima la línea definitiva.',
      en: 'Sketch the whole drawing in red, pressing lightly: the shape of the apple, the stem, the leaf and the edge of the table. Then you will draw the final line on top.',
      ru: 'Наметьте красным всю схему, не нажимая на карандаш: форма яблока, черенок, листик и край стола. Затем поверх вы проведёте окончательную линию.'
    },
    objetos: {
      es: 'Completa el esquema rojo del bodegón, sin apretar: el contorno de la jarra, el asa, la manzana y el borde de la mesa. Después dibujarás encima la línea definitiva.',
      en: 'Complete the red sketch of the still life, pressing lightly: the outline of the jug, the handle, the apple and the edge of the table. Then you will draw the final line on top.',
      ru: 'Дополните красную схему натюрморта, не нажимая на карандаш: контур кувшина, ручка, яблоко и край стола. Затем поверх вы проведёте окончательную линию.'
    },
    marisla: {
      es: 'Empieza con el esquema de todo el paisaje en rojo, sin apretar: el horizonte, la isla con sus palmeras, el velero, el sol y las nubes. Así compruebas que todo cabe en su sitio.',
      en: 'Start with a red sketch of the whole landscape, pressing lightly: the horizon, the island with its palm trees, the sailboat, the sun and the clouds. That way you can check that everything fits in its place.',
      ru: 'Начните с красной схемы всего пейзажа, не нажимая на карандаш: горизонт, остров с пальмами, парусник, солнце и облака. Так видно, что всё помещается на своих местах.'
    },
    lago: {
      es: 'Empieza con el esquema de todo el paisaje en rojo, sin apretar: las montañas, la línea del bosque, las dos orillas y los abetos como simples triángulos.',
      en: 'Start with a red sketch of the whole landscape, pressing lightly: the mountains, the tree line, the two shores and the fir trees as simple triangles.',
      ru: 'Начните с красной схемы всего пейзажа, не нажимая на карандаш: горы, линия леса, два берега и ели в виде простых треугольников.'
    },
    desierto: {
      es: 'Empieza con el esquema de todo el paisaje en rojo, sin apretar: las mesetas, las curvas de las dunas, el sol y el saguaro.',
      en: 'Start with a red sketch of the whole landscape, pressing lightly: the mesas, the curves of the dunes, the sun and the saguaro.',
      ru: 'Начните с красной схемы всего пейзажа, не нажимая на карандаш: столовые горы, изгибы дюн, солнце и кактус-сагуаро.'
    },
    siberia: {
      es: 'Empieza con el esquema de todo el paisaje en rojo, sin apretar: las colinas, la taiga, la isba con su humo, el abedul, el sol y los abetos como simples triángulos.',
      en: 'Start with a red sketch of the whole landscape, pressing lightly: the hills, the taiga, the log cabin with its smoke, the birch, the sun and the fir trees as simple triangles.',
      ru: 'Начните с красной схемы всего пейзажа, не нажимая на карандаш: холмы, тайга, изба с дымом, берёза, солнце и ели в виде простых треугольников.'
    },
    montana: {
      es: 'Completa el esquema rojo del paisaje, sin apretar: las dos montañas, sus aristas, el borde de la nieve, la orilla y las rocas. Después dibujarás encima la línea definitiva.',
      en: 'Complete the red sketch of the landscape, pressing lightly: the two mountains, their ridges, the edge of the snow, the shore and the rocks. Then you will draw the final line on top.',
      ru: 'Дополните красную схему пейзажа, не нажимая на карандаш: две горы, их рёбра, граница снега, берег и камни. Затем поверх вы проведёте окончательную линию.'
    },
    rialto: {
      es: 'Dibuja en rojo el esquema de toda la vista, sin apretar: los palacios, el puente con su gran arco, la arcada y las barcas. Todavía sin ventanas ni sombras.',
      en: 'Sketch the whole view in red, pressing lightly: the palaces, the bridge with its great arch, the arcade and the boats. No windows or shading yet.',
      ru: 'Наметьте красным схему всего вида, не нажимая на карандаш: дворцы, мост с большой аркой, аркада и лодки. Пока без окон и теней.'
    },
    barca: {
      es: 'Dibuja en rojo el esquema de toda la escena, sin apretar: el horizonte, el bote, el hombre con el remo y la nube grande. Después dibujarás encima la línea definitiva.',
      en: 'Sketch the whole scene in red, pressing lightly: the horizon, the boat, the man with the oar and the large cloud. Then you will draw the final line on top.',
      ru: 'Наметьте красным схему всей сцены, не нажимая на карандаш: горизонт, лодка, мужчина с веслом и большое облако. Затем поверх вы проведёте окончательную линию.'
    },
    zorro: {
      es: 'Completa el esquema rojo del zorro, sin apretar: las orejas, la cara, los ojos, el pecho, las patas y la gran cola. Después dibujarás encima la línea definitiva.',
      en: 'Complete the red sketch of the fox, pressing lightly: the ears, the face, the eyes, the chest, the legs and the big tail. Then you will draw the final line on top.',
      ru: 'Дополните красную схему лисёнка, не нажимая на карандаш: уши, мордочка, глаза, грудь, лапы и большой хвост. Затем поверх вы проведёте окончательную линию.'
    },
    pinguino: {
      es: 'Completa el esquema rojo con el contorno del pingüino, sin apretar: el pico, la cabeza, las alas, el cuerpo y los pies. Después dibujarás encima la línea definitiva.',
      en: 'Complete the red sketch with the outline of the penguin, pressing lightly: the beak, the head, the wings, the body and the feet. Then you will draw the final line on top.',
      ru: 'Дополните красную схему контуром пингвина, не нажимая на карандаш: клюв, голова, крылья, туловище и лапы. Затем поверх вы проведёте окончательную линию.'
    },
    matrioshka: {
      es: 'Completa el esquema rojo de la muñeca, sin apretar: el contorno, la cara, el pelo, el pañuelo, las mangas, el delantal y un círculo para cada rosa.',
      en: 'Complete the red sketch of the doll, pressing lightly: the outline, the face, the hair, the headscarf, the sleeves, the apron and a circle for each rose.',
      ru: 'Дополните красную схему матрёшки, не нажимая на карандаш: контур, лицо, волосы, платок, рукава, передник и круг для каждой розы.'
    }
  };

  const PLAN = {
  manzana: [
    { tras: 1, texto: 'objeto', de: '2 3 5' }
  ],
  bodegon: [
    { tras: 2, texto: 'objetos', de: '3 4 5 6' }
  ],
  'mar-isla': [
    { tras: 0, texto: 'marisla', de: '1 2 3:0,1,2,3,4,5,10,11,17 4 5:0,1,2' }
  ],
  'lago-montanas': [
    { tras: 0, texto: 'lago', de: '1 4 7:0 8:0,39', trazos: [
      [8, '10,570 111,248'],
      [8, '111,248 220,570'],
      [8, '140,560 207,335'],
      [8, '207,335 280,560']
    ] }
  ],
  desierto: [
    { tras: 0, texto: 'desierto', de: '1 2 3 4:0' }
  ],
  siberia: [
    { tras: 0, texto: 'siberia', de: '1 3 4:0,1 5:0,2,12,13,15,16 6:0,53 8:0,1 10', trazos: [
      [6, '25,550 132,215'],
      [6, '132,215 240,550'],
      [6, '580,530 668,240'],
      [6, '668,240 755,530'],
      [3, '306,450 464,450']
    ] }
  ],
  'montana-y-lago': [
    { tras: 1, texto: 'montana', de: '2 3 4:0,1,2 5 7:0,1,2,3 10' }
  ],
  rialto: [
    { tras: 2, texto: 'rialto', de: '3 4 6 7 9 10 11 12 13 14 17 18' }
  ],
  'hombre-solitario-mar': [
    { tras: 2, texto: 'barca', de: '17 3 4 5 8 9 10 11 12 14 15', trazos: [
      [19, '16,85 60,105 110,120 180,140 245,185 270,205']
    ] }
  ],
  'retrato-sonrisa': [
    { tras: 1, texto: 'retratoS', de: '2 5:60,81,85,87,88,98,99,101', trazos: [
      [6, '300,42 270,50 240,85 222,120 212,170 210,215 201,255 207,300 205,330 196,365 197,410 215,435'],
      [6, '300,42 335,27 370,38 405,60 430,85 450,130'],
      [6, '318,75 290,105 285,140 295,190 302,225'],
      [6, '345,285 400,325 418,365 460,390 485,425 482,470 475,510 490,535'],
      [6, '250,420 265,390 300,380 345,392 360,430 358,480 385,530 430,558 500,560']
    ] },
    { tras: 1, texto: 'retratoF', de: '3:0,1,2,3,4,5,7,8,31,32,33,34 4:0,4,5,6', trazos: [
      [4, '425,175 432,190 420,201 400,205 395,195']
    ] }
  ],
  cervantes: [
    { tras: 1, texto: 'cervantesS', de: '9:3,5,7,8,12,13,14,18,19,22,24', trazos: [
      [2, '350,37 318,50 290,80 281,115 276,155 270,175 275,200 270,215 283,250 283,310 300,350 322,388 345,378 390,350 425,325 445,295 452,268'],
      [8, '340,37 380,20 420,18 460,30 498,55 515,90 517,130 510,165 503,190'],
      [5, '468,195 475,181 490,180 502,195 498,225 480,243 470,262 452,268'],
      [10, '273,202 245,210 228,240 218,280 207,300 212,345 215,375 238,416'],
      [10, '500,203 518,215 542,255 552,300 550,350 540,390 507,418'],
      [10, '238,416 252,440 275,445'],
      [10, '275,420 280,450 305,464 328,455'],
      [10, '326,455 345,475 365,478 385,452'],
      [10, '387,455 410,475 440,477 460,455'],
      [10, '460,450 485,455 503,440 505,418'],
      [12, '215,365 185,383 155,405'],
      [12, '550,373 600,405 635,430']
    ] },
    { tras: 1, texto: 'cervantesF', de: '', trazos: [
      [3, '287,170 300,173 312,180'],
      [3, '342,180 370,173 400,174 418,190'],
      [3, '279,198 292,193 314,198 303,209 288,205 279,198'],
      [3, '352,205 366,196 385,195 400,204 385,211 365,211 352,205'],
      [4, '313,200 308,240 298,265'],
      [4, '335,258 343,256 344,270'],
      [6, '257,288 285,285 300,271 318,278 345,273 370,285 398,303'],
      [6, '257,288 290,300 330,298 360,302 398,303'],
      [7, '300,302 306,312 320,313 335,304']
    ] }
  ],
  natalia: [
    { tras: 2, texto: 'figuraS', de: '3 16 17 18 11 8 10 12 13 14' },
    { tras: 2, texto: 'figuraF', de: '4 6 9' }
  ],
  tatiana: [
    { tras: 2, texto: 'retratoS', de: '3 10 12:0,2 13:0,1,2 14:0,1 11:0,1,2,3,4,5,6,7', trazos: [
      [13, '183,160 183,120 195,85 215,62 245,50'],
      [12, '245,50 280,27 320,16 355,20 395,42 420,55 455,50 490,65 498,77']
    ] },
    { tras: 2, texto: 'retratoF', de: '', trazos: [
      [4, '230,217 245,210 272,211'],
      [4, '308,190 330,175 371,172'],
      [6, '243,237 248,228 262,223 281,231 265,240 248,240 243,237'],
      [5, '321,215 330,198 347,193 370,198 352,211 335,213 321,215'],
      [7, '292,243 293,265 291,280 302,290 313,285 325,279'],
      [7, '326,264 334,272 332,281'],
      [8, '292,320 320,314 340,305 364,299'],
      [8, '292,320 310,308 325,305 364,299'],
      [8, '292,320 318,325 340,318 364,299'],
      [9, '435,225 460,222 471,237 465,255 452,261']
    ] }
  ],
  bogatir: [
    { tras: 2, texto: 'bogatirS', de: '7 8 9 3 4 5 11 19 22 24 27' },
    { tras: 2, texto: 'bogatirF', de: '12 13 14 16 17 18' }
  ],
  luciana: [
    { tras: 2, texto: 'retratoS', de: '3 4 17 18 20 21 22' },
    { tras: 2, texto: 'retratoF', de: '6 7 8 9 13 14 15 16' }
  ],
  eugenia: [
    { tras: 2, texto: 'eugeniaS', de: '4 5 3 25 26 30 32 23 24' },
    { tras: 2, texto: 'retratoF', de: '6 7 12 13 14 15 16 18' }
  ],
  jana: [
    { tras: 3, texto: 'janaS', de: '4 5 8 9 10 11 26:1,2', trazos: [
      [13, '308,370 325,395 370,418 415,432 470,438 505,428 525,400 535,350 545,300 555,230'],
      [14, '383,150 380,120 395,85 425,65 455,57'],
      [14, '500,57 530,75 548,105 553,140'],
      [27, '366,50 400,22 450,20 478,40'],
      [27, '478,40 505,22 540,25 575,50 605,110 627,160'],
      [31, '627,160 625,250 602,300 632,360 615,415 635,470'],
      [32, '420,435 400,475 405,520 440,575'],
      [32, '545,420 560,470 600,500 635,530']
    ] },
    { tras: 3, texto: 'retratoF', de: '15 16 17 18 21 22 23 24', trazos: [
      [24, '440,357 470,373 500,378 520,365 525,345']
    ] }
  ],
  'retrato-trenza': [
    { tras: 2, texto: 'trenzaS', de: '3 4 17 18 19 20', trazos: [
      [25, '412,40 370,42 330,65 300,100 293,130 275,150 275,180'],
      [25, '412,40 450,45 490,75 508,110 530,135 535,170'],
      [26, '310,118 345,85 395,68 435,70 475,88 503,118'],
      [27, '330,190 360,165 385,120 420,118'],
      [28, '420,118 445,120 458,150 470,185'],
      [32, '275,180 245,220 230,265 203,310 208,345 225,365 205,400 215,440 230,490 270,500 300,530'],
      [30, '330,230 348,300 345,340 330,400 320,460'],
      [34, '535,170 540,220 558,260 575,295 595,330 592,360'],
      [22, '352,285 360,330 370,372'],
      [21, '408,330 405,380 412,440 425,500 447,570'],
      [21, '450,350 460,400 480,450 500,490'],
      [23, '500,345 530,340 565,350 590,375 597,420 593,500'],
      [35, '320,447 350,460 372,495 395,460 412,448']
    ] },
    { tras: 2, texto: 'retratoF', de: '8 9 13 14 15', trazos: [
      [6, '345,168 370,163 402,178'],
      [7, '430,183 455,175 480,175']
    ] }
  ],
  ojo: [
    { tras: 1, texto: 'vista', de: '2 3 4' },
    { tras: 8, texto: 'vista', de: '9 10 13' },
    { tras: 14, texto: 'vista', de: '15 16 17' }
  ],
  nariz: [
    { tras: 1, texto: 'vista', de: '2 3 4' },
    { tras: 7, texto: 'vista', de: '8 9 10' },
    { tras: 13, texto: 'vista', de: '14 15 16' }
  ],
  'boca-femenina': [
    { tras: 1, texto: 'vista', de: '2 3 4' },
    { tras: 7, texto: 'vista', de: '8 9 10' },
    { tras: 13, texto: 'vista', de: '14 15 16' }
  ],
  'hombre-mascara': [
    { tras: 2, texto: 'mascaraS', de: '3 4 5 21 22', trazos: [
      [18, '240,130 265,100 275,70 305,45 340,20 390,17 450,22 490,45 520,75 530,110 538,160 535,235'],
      [16, '240,130 250,165 275,200 320,225'],
      [15, '320,165 350,148 375,140 400,165'],
      [15, '403,145 430,150 470,165 495,200'],
      [20, '535,235 540,260 565,290 545,340 500,385 450,403 420,395'],
      [36, '535,248 570,250 590,275 615,300 620,350 625,390 575,398 530,395'],
      [35, '380,300 350,335 300,355 255,380'],
      [37, '525,400 500,430 485,475'],
      [31, '175,442 200,440 205,455 190,467 175,468'],
      [31, '175,480 215,490 224,505 200,512 175,508'],
      [31, '175,530 230,520 237,535 225,560 175,568'],
      [32, '490,498 440,478 398,460 395,440 415,435 450,455 490,480 513,500'],
      [33, '440,520 395,505 388,485 400,472 430,476'],
      [33, '440,555 390,535 383,512 400,508'],
      [34, '513,500 520,550 540,580']
    ] },
    { tras: 2, texto: 'mascaraF', de: '6 7 8 10 11 12 13 23 24 26', trazos: [
      [25, '289,430 287,480 271,497 290,505 317,497 305,480']
    ] }
  ],
  'nina-capucha': [
    { tras: 2, texto: 'capuchaS', de: '3 4 5 6 7 8 18 21' },
    { tras: 2, texto: 'retratoF', de: '9 10 11 14 15 16 17' }
  ],
  natasha: [
    { tras: 2, texto: 'natashaS', de: '3 4 5 20', trazos: [
      [22, '377,30 340,30 290,55 255,100 240,145'],
      [22, '377,30 430,28 480,50 510,95 530,130'],
      [6, '300,200 305,160 330,130 365,120'],
      [6, '372,118 405,130 420,165 450,205'],
      [28, '240,145 222,165 230,235 205,260 205,290 190,325 165,380 155,430 140,480 145,530 120,570'],
      [27, '345,330 362,370 340,420 312,480 310,540'],
      [31, '530,130 547,170 540,200 570,260 600,330 637,380 650,430 675,490 680,560'],
      [30, '472,280 475,340 490,390 530,395 570,400'],
      [32, '360,350 367,380 377,402'],
      [32, '462,310 455,350 447,395'],
      [33, '370,580 385,520 440,500 490,460 530,420 565,400'],
      [33, '310,512 335,522 342,580']
    ] },
    { tras: 2, texto: 'retratoF', de: '7 8 9 10 13 14 15', trazos: [
      [16, '352,298 375,313 400,308 420,290']
    ] }
  ],
  fernando: [
    { tras: 4, texto: 'fernandoS', de: '5 6 7 8 26 27 28 37 39' },
    { tras: 4, texto: 'fernandoF', de: '10 11 12 13 16 17 19 20 22' }
  ],
  sofia: [
    { tras: 4, texto: 'retratoS', de: '5 6 20 39', trazos: [
      [23, '465,45 430,17 380,20 325,45 300,60 275,95 250,120 228,145'],
      [32, '228,145 215,180 195,215 197,250 190,285 170,320 178,375 185,440 205,490 245,535'],
      [36, '465,45 510,55 540,100 557,140 585,185 605,240 583,295 608,330 617,375 600,410 575,440'],
      [24, '385,120 375,155 345,190 325,205'],
      [35, '385,120 410,105 450,108 490,130 505,170 512,210'],
      [31, '322,250 345,310 362,360 360,400 345,445'],
      [33, '245,535 275,538 300,515 330,530 345,480 345,445'],
      [36, '505,260 500,320 485,370 505,420 575,440'],
      [38, '370,398 410,415 424,455'],
      [38, '490,380 480,400 435,415 424,455'],
      [38, '350,440 385,453 424,458 465,450 505,428']
    ] },
    { tras: 4, texto: 'retratoF', de: '8 9 10 15 16 17 18' }
  ],
  'mujer-dragon': [
    { tras: 9, texto: 'dragonS', de: '10 11 12:0 14 15 18 19:0 20:0,44 21 22' }
  ],
  zorro: [
    { tras: 4, texto: 'zorro', de: '5 7 8 10 13 14 16 17 18 20 21 22' }
  ],
  pinguino: [
    { tras: 6, texto: 'pinguino', de: '7 8 9 10 11 12 13 14' }
  ],
  matrioshka: [
    { tras: 3, texto: 'matrioshka', de: '4 5 6 7 8 11:0,1,2 12 13 14', trazos: [
      [15, '306,392 325,346 371,327 417,346 436,392 417,438 371,457 325,438 306,392'],
      [15, '412,378 429,339 468,323 507,339 524,378 507,417 468,433 429,417 412,378']
    ] }
  ]
  };

  const kind = 'esquema';
  const lineas = draw => (draw || []).flat(Infinity)
    .filter(i => i.type === 'path' && (i.kind === 'main' || i.kind === 'trace'));

  function conEsquema(steps, plan) {
    // nuevo(k): número que tiene ahora el paso k de la lección
    const nuevo = k => k + plan.filter(p => p.tras < k).length;
    // la línea roja sigue visible mientras se dibuja la definitiva y se borra en el paso siguiente
    const hasta = k => nuevo(Math.min(k + 1, steps.length));
    const paso = p => {
      const copia = p.de.split(' ').filter(Boolean).flatMap(s => {
        const [k, cuales] = s.split(':');
        const todas = lineas(steps[k - 1].draw);
        return (cuales ? cuales.split(',').map(i => todas[i]) : todas)
          .map(({ d, clip, minus }) => path(d, { kind, clip, minus, hasta: hasta(+k) }));
      });
      const propias = (p.trazos || []).map(([k, pts]) => {
        const xy = pts.split(' ').map(q => q.split(',').map(Number));
        const cerrada = xy.length > 2 && String(xy[0]) === String(xy[xy.length - 1]);
        return smooth(cerrada ? xy.slice(0, -1) : xy, cerrada, { kind, hasta: hasta(k) });
      });
      return { t: TEXTOS[p.texto], draw: [...copia, ...propias] };
    };
    const out = plan.filter(p => p.tras === 0).map(paso);
    steps.forEach((s, i) => out.push(s, ...plan.filter(p => p.tras === i + 1).map(paso)));
    return out;
  }

  window.LESSONS.forEach(L => {
    const plan = PLAN[L.id];
    if (!plan) return;
    // Los paisajes calculan sus pasos al abrirlos: aquí tampoco se adelantan.
    const original = Object.getOwnPropertyDescriptor(L, 'steps');
    let steps = null;
    Object.defineProperty(L, 'steps', {
      get: () => steps || (steps = conEsquema(original.get ? original.get() : original.value, plan)),
      enumerable: true, configurable: true
    });
    if (L.n) L.n += plan.length;
    (L.stages || []).forEach(s => { s.end += plan.filter(p => p.tras < s.end).length; });
  });
}());
