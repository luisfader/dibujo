/* Luis Fader Arte — Hombre con sintetizador. Lineal en blanco y negro.
   Las curvas están en las coordenadas del modelo (640 × 640). El orden es:
   formas → construcción geométrica → partes importantes → detalles → relleno. */
(function () {
  const { path, line, ellipse, circle, fill, hatch, segs } = window.G;
  const K = 0.9375, X = v => 100 + K * v, Y = v => K * v;
  const INK = '#211f1c', RED = '#d62f22';

  // 'x,y x,y | x,y': curva suave por los puntos; «|» marca una esquina.
  const pts = s => s.trim().split(/\s+/).map(p => p.split(',').map(Number)).map(([x, y]) => [X(x), Y(y)]);
  const D = (s, close) => {
    let last = null, out = '';
    s.split('|').forEach(part => {
      let p = pts(part);
      if (last) p = [last, ...p]; else out = 'M' + p[0].map(n => n.toFixed(1)).join(' ');
      out += segs(p);
      last = p[p.length - 1];
    });
    return out + (close ? ' Z' : '');
  };
  // Polígono de lados rectos
  const Q = (s, close = true) => 'M' + pts(s).map(p => p.map(n => n.toFixed(1)).join(' ')).join(' L') + (close ? ' Z' : '');

  // Esquema en rojo: cada grupo se borra cuando ya está su línea definitiva.
  const red = (d, id) => path(d, { kind: 'guide', color: RED, width: 1.5, id });
  const redO = (x, y, rx, ry, id) => ellipse(X(x), Y(y), K * rx, K * ry, { kind: 'guide', color: RED, width: 1.5, id });
  // Tinta: contorno, línea fina y trazo muy corto
  const pen = (s, width = 1.9, o) => path(D(s), { color: INK, width, ...o });
  const thin = (list, width = 1.05, o) => list.map(s => pen(s, width, { dur: 330, lag: 130, tip: false, ...o }));
  const black = (d, o) => fill(d, { color: INK, dur: 600, lag: 260, ...o });
  // Rayado recortado a una forma. box: x0,y0 x1,y1 en el modelo
  const ray = (clip, box, gap, angle, o) => {
    const [a, b] = pts(box);
    return hatch([...a, ...b], gap, angle, { clip, ...o });
  };
  const steps = [], stages = [];
  const add = (es, en, ru, draw, erase) => steps.push({ t: { es, en, ru }, draw, erase });
  const stage = (id, es, en, ru) => {
    const n = stages.length + 1;
    stages.push({ id, end: steps.length, title: { es, en, ru },
      link: { es: `${n}. ${es}`, en: `${n}. ${en}`, ru: `${n}. ${ru}` } });
  };

  // ---- cabeza -------------------------------------------------------------
  const face = '282,88 284,98 287,110 291,122 296,132 303,141 311,146 318,146 325,141 332,133 339,125 342,117 342,105';
  const hair = '282,90 279,79 278,67 280,56 | 281,52 285,51 | 286,46 291,45 | 293,41 299,41 | 302,37 309,39 | 314,37 322,39 329,44 | 336,48 342,57 345,68 345,84';
  const hairline = '339,95 338,87 334,81 332,73 331,66 328,62 | 322,66 316,69 | 309,72 301,74 | 294,72 288,71 | 285,80 284,92';
  const hairD = D(hair + ' | 340,88 | ' + hairline, true);
  const earR = '340,88 344,83 348,85 348,92 346,99 342,105';
  const earL = '282,88 279,87 280,95 284,104';
  const beardD = D('284,100 288,109 293,117 300,121 307,118 313,119 320,118 326,122 332,121 337,113 340,100 | 342,117 339,125 332,133 325,141 318,146 311,146 303,141 296,132 291,122 287,110', true);
  const mouthD = D('302,125 309,121 312,122 316,121 323,125 318,130 312,131 306,130', true);

  // ---- abrigo, camisa y brazos ----------------------------------------------
  const collarL = '288,119 275,125 260,133 245,141 | 237,146 | 248,156 260,165';
  const lapelL = '260,165 254,176 247,187 | 249,200 252,225 257,252 264,276';
  const lapelLin = '281,161 278,178 271,200 268,225 266,250 266,276';
  const lapelLD = D('288,119 275,125 260,133 245,141 | 237,146 | 248,156 260,165 | 254,176 247,187 | 249,200 252,225 257,252 264,276 | 266,276 | 266,250 268,225 271,200 278,178 281,161 | 276,146 275,134 | 283,129 290,127', true);
  const collarR = '348,91 354,92 359,99 359,113 362,126 366,135 | 358,145 350,156';
  const foldR = '348,103 357,107 357,118 355,130 347,143 345,157';
  const lapelR = '345,157 | 354,173 | 343,195 333,210 322,226 317,245 317,276';
  const lapelRin = '343,120 343,131 336,145 330,156 324,173 317,195 313,215 312,238 313,276';
  const lapelRD = D('348,103 357,107 357,118 355,130 347,143 345,157 | 354,173 | 343,195 333,210 322,226 317,245 317,276 | 313,276 | 312,238 313,215 317,195 324,173 330,156 336,145 343,131 343,120', true);
  const shirtL = '290,127 283,129 275,134 | 279,144 285,151 288,161 287,173 290,186 297,200';
  const shirtR = '342,121 335,131 327,138 324,145 326,151 | 319,158 313,163 309,174 303,185 297,200';
  const shirtD = D('297,200 290,186 287,173 288,161 285,151 279,144 | 281,161 278,178 271,200 268,225 266,250 266,276 | 313,276 | 312,238 313,215 317,195 324,173 330,156 336,145 343,131 343,120 | 335,131 327,138 324,145 326,151 | 319,158 313,163 309,174 303,185 297,200', true);
  const neck = '297,134 298,150 296,162 299,174 304,183';
  const shoulderL = '256,166 248,169 242,175 239,184 238,196 | 236,206 239,218 | 239,232 236,248 234,262 232,276';
  const armLin = '239,214 246,234 250,252 250,276';
  const armLD = D('239,214 246,234 250,252 250,276 | 232,276 | 234,262 236,248 239,232', true);
  const armOut = '366,135 382,141 398,147 410,154 418,165 421,178 422,190 427,204 433,219 438,237 442,252 443,276 443,300 442,318 438,334 432,351';
  const armIn = '391,259 398,268 402,278 402,292 400,305 401,320 400,335 399,347';
  const cuff = '399,347 410,350 421,352 432,351';
  const armhole = '398,148 390,158 383,171 380,186 379,205 380,225 385,245 391,259 391,276';
  const armD = D('398,148 410,154 418,165 421,178 422,190 427,204 433,219 438,237 442,252 443,276 443,300 442,318 438,334 432,351 | 421,352 410,350 399,347 | 400,335 401,320 400,305 402,292 402,278 398,268 391,259 385,245 380,225 379,205 380,186 383,171 390,158', true);
  const chestD = D('366,135 382,141 398,148 | 390,158 383,171 380,186 379,205 380,225 385,245 391,259 391,276 | 317,276 | 317,245 322,226 333,210 343,195 354,173 | 345,157 | 350,156 358,145', true);

  // ---- sintetizador -----------------------------------------------------------
  const handS = '403,350 396,361 388,372 383,385 381,398 383,409 | 386,414 390,412 391,406 | 392,414 397,418 401,415 402,408 | 403,414 408,417 411,414 412,406 | 414,411 418,411 420,405 421,396 | 425,384 430,369 431,351';
  const handD = D(handS, true);
  const front = { minus: [armD, handD] };
  const synthD = `M${X(129)} ${Y(276)} L${X(533)} ${Y(276)} Q${X(537)} ${Y(276)} ${X(537)} ${Y(280)} L${X(537)} ${Y(411)} Q${X(537)} ${Y(415)} ${X(533)} ${Y(415)} L${X(129)} ${Y(415)} Q${X(125)} ${Y(415)} ${X(125)} ${Y(411)} L${X(125)} ${Y(280)} Q${X(125)} ${Y(276)} ${X(129)} ${Y(276)} Z`;
  const seg = (x0, y0, x1, y1, width = 1.1, o) => line(X(x0), Y(y0), X(x1), Y(y1), { color: INK, width, tip: false, dur: 260, lag: 90, ...o });
  // 61 teclas: 36 blancas; las negras van en grupos de dos y tres
  const KX = 146, KW = (513 - 146) / 36;
  const whites = Array.from({ length: 35 }, (_, i) => KX + KW * (i + 1));
  const blacks = whites.filter((_, i) => [0, 1, 3, 4, 5].includes(i % 7));
  const keyD = x => Q(`${x - 3},348 ${x + 3},348 ${x + 3},383 ${x - 3},383`);
  const box = (x0, y0, x1, y1) => Q(`${x0},${y0} ${x1},${y0} ${x1},${y1} ${x0},${y1}`);
  const small = (d, o) => path(d, { color: INK, width: .95, tip: false, dur: 260, lag: 70, ...o });

  // ---- piernas y faldón ----------------------------------------------------------
  const tailL = '223,416 215,447 207,487 198,530 191,570 184,605 | 205,607 225,616 243,627 | 245,590 244,550 243,510 240,470 238,440 237,416';
  const tailLD = D(tailL, true);
  const legLout = '249,416 252,450 254,480 253,510 256,540 262,575 266,605 269,640';
  const legLin = '319,436 313,470 314,510 318,560 317,600 316,640';
  const legRin = '319,436 330,466 340,500 347,543 359,570 370,602 379,640';
  const legLD = D('249,416 252,450 254,480 253,510 256,540 262,575 266,605 269,640 | 316,640 | 317,600 318,560 314,510 313,470 319,436 | 319,416', true);
  const legRD = D('319,416 | 319,436 | 330,466 340,500 347,543 359,570 370,602 379,640 | 407,640 | 398,612 388,580 375,540 362,490 352,455 343,416', true);
  const inside1D = D('238,416 | 238,440 240,470 243,510 244,550 245,590 245,605 | 266,602 | 262,575 256,540 253,510 254,480 252,450 249,416', true);
  const inside2D = D('319,436 330,466 340,500 347,543 359,570 366,590 | 342,590 318,595 | 318,560 314,510 313,470 319,436', true);
  const frontEdge = '343,416 352,455 362,490 375,540 388,580 398,612 407,640';
  const blueEdge = '414,416 419,445 428,490 436,540 446,582 459,627';
  const lining = '459,627 480,621 498,614 | 494,600 | 508,590 519,577 | 500,546 480,520 463,494 452,464 445,440 438,416';
  const blueD = D('343,416 352,455 362,490 375,540 388,580 398,612 407,640 | 459,627 | 446,582 436,540 428,490 419,445 414,416', true);
  const liningD = D('414,416 419,445 428,490 436,540 446,582 459,627 | 480,621 498,614 | 494,600 | 508,590 519,577 | 500,546 480,520 463,494 452,464 445,440 438,416', true);

  // ---- dragones --------------------------------------------------------------------
  const dl = {
    wingR: '118,113 130,110 143,104 155,97 165,83 175,64 | 174,57 | 180,59 187,53 205,38 225,26 243,17 | 238,23 248,26 270,28 303,26 | 285,31 270,40 261,52 260,62 | 265,68 272,75 | 255,72 240,78 230,90 225,102 226,117 | 222,108 210,104 195,103 180,110 165,122 | 152,121 142,126 137,132 136,140',
    wingL: '76,131 62,130 45,127 30,124 | 24,120 | 20,125 5,127 -15,132 -35,141 -52,154 | -32,152 -15,157 -4,166 2,178 | 10,170 25,167 40,170 48,175 52,183 | 52,172 57,160 66,154 80,153 | 85,146 91,143 97,142',
    head: '118,113 111,111 | 112,107 | 105,108 | 104,103 | 98,107 | 92,109 | 92,103 94,98 | 89,104 87,110 | 82,112 | 82,105 85,99 | 79,107 79,115 | 75,121 74,128 77,134 81,142 | 85,142 85,135 | 90,131 | 92,139 | 97,133 100,127',
    body: '97,142 98,146 92,144 87,148 87,153 92,158 | 91,152 99,152 103,147 104,141 | 109,146 114,154 | 120,153 | 114,163 113,174 120,181 129,184 131,195 137,200 | 134,190 132,180 126,172 128,166 137,165 | 143,172 144,180 140,189 | 145,187 147,195 | 150,184 147,172',
    tail: '136,140 142,147 | 148,147 | 148,154 | 155,156 | 156,162 163,172 167,184 167,197 162,209 156,222 | 157,230 152,240 | 150,229 153,221 | 158,209 161,198 160,187 155,178 147,172',
    bones: ['179,60 205,48 240,34 300,27', '179,60 215,60 245,63 270,74', '179,60 200,75 215,92 225,114', '24,122 12,145 2,175', '24,122 38,145 51,180', '24,122 -10,136 -48,152'],
    extra: ['79,122 82,120 84,122', '110,118 122,120 132,128', '124,155 130,158 136,157']
  };
  dl.membD = [D('179,60 205,48 240,34 300,27 | 285,31 270,40 261,52 260,62 | 265,68 270,74 | 245,63 215,60 179,60', true),
    D('179,60 200,75 215,92 225,114 | 222,108 210,104 195,103 180,110 165,122 | 152,121 142,126 137,132 | 135,120 143,104 | 155,97 165,83 179,60', true),
    D('24,122 38,145 51,180 | 48,175 40,170 25,167 10,170 2,177 | 12,145 24,122', true)];
  dl.bodyD = D('118,113 105,108 92,109 79,115 74,128 81,142 | 90,131 97,133 | 97,142 104,141 | 114,154 120,153 | 114,163 113,174 120,181 | 126,172 128,166 137,165 | 147,172 155,178 160,187 161,198 | 167,197 167,184 163,172 156,162 148,154 142,147 136,140 137,132 | 135,120 | 143,104 130,110 118,113', true);
  const dr = {
    head: '521,55 511,54 | 507,50 | 503,54 | 499,49 | 493,54 | 488,50 | 482,55 | 476,54 | 467,59 | 467,53 471,47 | 465,53 463,59 | 461,59 | 461,53 464,48 | 459,54 457,62 | 449,70 446,76 440,80 439,85 | 444,83 448,80 | 447,92 | 451,92 453,86 460,82 468,79 | 466,76 475,72 484,72',
    wingL: '484,72 481,84 473,92 457,104 | 452,115 443,138 435,157 427,175 | 440,163 452,156 464,154 473,157 479,163 | 476,153 477,143 484,133 492,129 505,129 | 497,124 493,117',
    wingR: '521,55 528,50 540,45 550,36 560,27 568,22 | 568,17 | 573,19 588,11 604,6 625,4 668,2 | 650,9 637,16 629,24 628,32 | 634,36 640,40 | 622,37 608,41 598,50 591,64 | 586,55 575,51 560,51 545,55 538,61 538,67',
    legs: '489,74 494,84 495,98 489,104 489,113 | 493,109 495,114 | 497,106 500,100 501,86 | 513,88 | 514,98 510,108 514,117 | 516,109 520,114 | 522,104 518,98 519,90 | 525,91 524,108 530,118 543,120 547,132 551,139 558,138 | 552,131 549,119 540,113 538,108 541,99 | 547,105 556,107 564,105 | 566,110 564,121 | 568,118 572,127 | 575,118 570,109 570,101',
    tail: '538,67 545,72 | 552,72 | 551,77 | 560,79 | 561,83 | 569,85 | 571,89 581,96 588,106 591,117 590,128 582,138 565,147 545,152 526,155 | 526,159 | 512,156 | 524,150 | 526,152 545,149 563,143 578,134 585,124 584,112 577,104 570,101',
    bones: ['570,21 610,14 662,3', '570,21 605,29 637,38', '570,21 586,40 591,61', '457,105 475,114 502,128', '457,105 463,130 478,160'],
    extra: ['448,73 450,71 452,73', '525,65 535,75 547,85', '529,95 535,97 541,99']
  };
  dr.membD = [D('570,21 610,14 662,3 | 650,9 637,16 629,24 628,32 | 637,38 | 605,29 570,21', true),
    D('570,21 586,40 591,61 | 586,55 575,51 560,51 545,55 538,61 | 530,52 | 540,45 550,36 560,27 570,21', true),
    D('457,105 463,130 478,160 | 473,157 464,154 452,156 440,163 427,175 | 435,157 443,138 452,115 457,105', true)];
  dr.bodyD = D('521,55 503,54 482,55 467,59 457,62 449,70 440,80 | 448,80 460,82 468,79 | 475,72 484,72 | 489,74 | 501,86 513,88 | 525,91 | 541,99 547,105 556,107 564,105 570,101 | 577,104 584,112 585,124 | 590,128 591,117 588,106 581,96 571,89 551,77 538,67 | 538,61 521,55', true);

  // ---- música ------------------------------------------------------------------------
  const staff = [-2, -1, 0, 1, 2].map(i => `538,${380 + i * 3} 568,${384 + i * 7} 610,${372 + i * 11} 655,${360 + i * 12} 700,${370 + i * 12} 746,${392 + i * 12}`);
  const clefPts = [[-8, 38], [-14, 42], [-12, 49], [-4, 51], [4, 47], [6, 38], [2, 10], [-4, -25], [-3, -42], [4, -50], [9, -42], [6, -28], [-6, -14], [-17, 0], [-19, 14], [-10, 25], [4, 26], [15, 18], [14, 6], [5, 0], [-4, 3], [-7, 11], [-2, 18]];
  const clef = (x, y, s) => clefPts.map(p => `${x + p[0] * s},${y + p[1] * s}`).join(' ');
  const headD = (x, y, r = 5.4) => {
    const c = Math.cos(-.35), s = Math.sin(-.35);
    return D(Array.from({ length: 9 }, (_, i) => {
      const a = i * Math.PI / 4, u = r * Math.cos(a), v = r * .72 * Math.sin(a);
      return `${x + u * c - v * s},${y + u * s + v * c}`;
    }).join(' '), true);
  };
  const NOTES = [[652, 372], [716, 398], [562, 452], [664, 480], [700, 300]];
  const PAIR = [[678, 366], [700, 372]];
  const stem = (x, y, h = 32) => `${x + 4.8},${y - 1.5} ${x + 4.8},${y - h}`;
  const flag = (x, y, h = 32) => `${x + 4.8},${y - h} ${x + 8},${y - h + 8} ${x + 14},${y - h + 13} ${x + 11},${y - h + 22}`;
  const SHEETS = [[[442, 203], [459, 197], [464, 217], [446, 224]], [[536, 232], [574, 222], [574, 253], [537, 261]],
    [[597, 197], [615, 174], [651, 185], [634, 214]], [[507, 495], [533, 489], [561, 516], [535, 525]]];
  const sheetD = q => Q(q.map(p => p.join(',')).join(' '));
  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const sheetLines = q => [.2, .32, .44, .62, .74, .86].map(t => {
    const l = mix(q[0], q[3], t), r = mix(q[1], q[2], t), a = mix(l, r, .12), b = mix(l, r, .88);
    return seg(...a, ...b, .75, { dur: 160, lag: 40 });
  });
  const sheetNotes = q => [[.3, .38], [.55, .26], [.75, .4], [.35, .7], [.62, .8]].map(([u, v]) => {
    const p = mix(mix(q[0], q[1], u), mix(q[3], q[2], u), v);
    return fill(headD(p[0], p[1], 1.7), { color: INK, dur: 160, lag: 40 });
  });
  const star = (x, y, r) => path(`M${X(x)} ${Y(y - r)} L${X(x)} ${Y(y + r)} M${X(x - r)} ${Y(y)} L${X(x + r)} ${Y(y)}`, { color: INK, width: 1, dur: 160, lag: 50, tip: false });
  const STARS = [[560, 300, 5], [596, 270, 4], [648, 268, 6], [668, 430, 5], [612, 452, 4], [580, 428, 3], [728, 340, 4], [716, 470, 5], [552, 345, 3], [630, 500, 4], [482, 240, 4], [500, 205, 3]];

  // =====================================================================
  // 1 · FORMAS
  // =====================================================================
  add('Empieza con las formas, en rojo y sin apretar. Traza una línea vertical: es el eje del hombre. Arriba, dibuja un óvalo para la cabeza.',
    'Start with the shapes, in red and pressing lightly. Draw a vertical line: it is the axis of the man. At the top, draw an oval for the head.',
    'Начните с форм: красным и без нажима. Проведите вертикальную линию — это ось фигуры. Вверху нарисуйте овал головы.',
    [red(Q('313,26 313,634', false), 'eje'), redO(312, 93, 34, 54, 'cabeza')]);
  add('El sintetizador es un rectángulo largo que cruza el cuerpo a la altura de la cintura. Mide unas seis cabezas de ancho.',
    'The synthesizer is a long rectangle that crosses the body at waist height. It is about six heads wide.',
    'Синтезатор — длинный прямоугольник, который пересекает фигуру на уровне пояса. Его ширина — примерно шесть голов.',
    [red(box(125, 276, 537, 415), 'sinte')]);
  add('Encierra el torso en un trapecio, más ancho en los hombros. Debajo del sintetizador, el abrigo se abre en otro trapecio mucho mayor.',
    'Enclose the torso in a trapezoid, wider at the shoulders. Below the synthesizer, the coat opens out into another, much bigger trapezoid.',
    'Впишите торс в трапецию, более широкую в плечах. Под синтезатором пальто расходится второй трапецией, намного крупнее.',
    [red(Q('240,166 412,150 392,276 250,276'), 'torso'), red(Q('224,415 438,415 519,600 184,612'), 'faldon')]);
  add('Coloca los dos dragones con formas sencillas: un óvalo para el cuerpo, otro pequeño para la cabeza y un triángulo para cada ala.',
    'Place the two dragons using simple shapes: an oval for the body, a small one for the head and a triangle for each wing.',
    'Наметьте двух драконов простыми формами: овал для туловища, маленький овал для головы и по треугольнику на каждое крыло.',
    [redO(118, 135, 26, 24, 'dragI'), redO(84, 122, 12, 17, 'dragI'), red(Q('130,114 303,26 226,118'), 'dragI'), red(Q('80,132 -50,150 52,182'), 'dragI'),
      redO(522, 74, 32, 19, 'dragD'), redO(455, 72, 16, 11, 'dragD'), red(Q('530,54 662,2 591,64'), 'dragD'), red(Q('484,74 427,175 505,129'), 'dragD')]);
  add('A la derecha irá la música. Marca una banda que sale del teclado y se ensancha, y cuatro rectángulos inclinados para las partituras.',
    'The music goes on the right. Mark a band that comes out of the keyboard and gets wider, and four tilted rectangles for the sheets of music.',
    'Справа будет музыка. Наметьте полосу, которая выходит из клавиатуры и расширяется, и четыре наклонных прямоугольника для нотных листов.',
    [red(Q('538,374 610,350 745,366 745,418 610,396 538,388'), 'musica'), SHEETS.map(q => red(sheetD(q), 'hojas'))]);
  stage('formas', 'Formas', 'Shapes', 'Формы');

  // =====================================================================
  // 2 · CONSTRUCCIÓN GEOMÉTRICA
  // =====================================================================
  add('Divide la cabeza con tres líneas: cejas, base de la nariz y boca. La barbilla se estrecha como una cuña y el pelo cabe en una caja.',
    'Divide the head with three lines: eyebrows, base of the nose and mouth. The chin narrows like a wedge and the hair fits in a box.',
    'Разделите голову тремя линиями: брови, основание носа и рот. Подбородок сужается клином, а волосы вписываются в коробку.',
    [red(Q('279,96 346,94', false), 'cabeza'), red(Q('285,117 341,115', false), 'cabeza'), red(Q('291,126 336,125', false), 'cabeza'),
      red(Q('283,100 302,144 324,144 344,100', false), 'cabeza'), red(Q('278,72 284,46 302,37 328,40 344,56 345,72 278,72'), 'cabeza')]);
  add('Construye el cuello del abrigo con dos triángulos grandes que se abren desde la barbilla. Las solapas son dos cuñas que bajan hasta el sintetizador.',
    'Build the coat collar with two big triangles that open out from the chin. The lapels are two wedges that run down to the synthesizer.',
    'Постройте воротник пальто из двух больших треугольников, расходящихся от подбородка. Лацканы — два клина, которые спускаются до синтезатора.',
    [red(Q('289,120 237,146 281,163'), 'cuello'), red(Q('342,120 358,92 366,135 345,157'), 'cuello'),
      red(Q('260,165 247,187 264,276 281,161'), 'cuello'), red(Q('345,157 354,173 317,240 315,276 330,156'), 'cuello'), red(Q('281,150 297,200 326,150', false), 'cuello')]);
  add('Los brazos son cilindros. Pon un círculo en el hombro y otro en el codo, únelos y baja hasta la muñeca. La mano es una caja que sujeta el teclado por delante.',
    'The arms are cylinders. Put a circle at the shoulder and another at the elbow, join them and go down to the wrist. The hand is a box that holds the keyboard from the front.',
    'Руки — это цилиндры. Поставьте круг на плече и ещё один на локте, соедините их и спуститесь к запястью. Кисть — коробка, которая держит клавиатуру спереди.',
    [redO(400, 172, 22, 22, 'brazo'), redO(421, 268, 21, 21, 'brazo'), red(Q('379,180 400,264', false), 'brazo'), red(Q('421,168 442,262', false), 'brazo'),
      red(Q('401,275 399,347 432,351 443,275', false), 'brazo'), red(Q('401,350 382,385 383,413 420,411 431,351'), 'brazo'),
      redO(249, 180, 11, 14, 'brazoI'), red(Q('238,184 232,276', false), 'brazoI'), red(Q('252,192 250,276', false), 'brazoI')]);
  add('Reparte el sintetizador: una horizontal separa el panel de las teclas. Divide el teclado en cinco octavas iguales y deja una tecla suelta al final.',
    'Divide up the synthesizer: a horizontal line separates the panel from the keys. Split the keyboard into five equal octaves and leave one single key at the end.',
    'Разметьте синтезатор: горизонталь отделяет панель от клавиш. Разделите клавиатуру на пять равных октав и оставьте в конце одну отдельную клавишу.',
    [red(Q('125,348 537,348', false), 'sinte'), red(Q('125,404 537,404', false), 'sinte'),
      [0, 7, 14, 21, 28, 35, 36].map(i => red(Q(`${KX + KW * i},348 ${KX + KW * i},404`, false), 'octavas'))]);
  add('Las piernas son dos cilindros que se estrechan hacia abajo. Divide el faldón en planos: uno a la izquierda y dos a la derecha.',
    'The legs are two cylinders that narrow towards the bottom. Divide the skirt of the coat into planes: one on the left and two on the right.',
    'Ноги — два цилиндра, сужающихся книзу. Разделите полы пальто на плоскости: одну слева и две справа.',
    [red(Q('249,415 268,640', false), 'piernas'), red(Q('317,436 316,640', false), 'piernas'), red(Q('319,436 379,640', false), 'piernas'), red(Q('238,415 245,622', false), 'faldon'),
      red(Q('343,415 407,640', false), 'faldon'), red(Q('414,415 459,627', false), 'faldon')]);
  add('Completa los dragones: una curva para la cola y varias rectas que salen de la misma articulación y abren el ala como un paraguas.',
    'Complete the dragons: a curve for the tail and several straight lines that start from the same joint and open the wing like an umbrella.',
    'Дополните драконов: кривая для хвоста и несколько прямых, которые выходят из одного сустава и раскрывают крыло, как зонт.',
    [red(D('136,145 160,168 165,196 152,238'), 'dragI'), ['300,27', '270,74', '225,115'].map(p => red(Q('179,60 ' + p, false), 'dragI')),
      ['-48,152', '2,176', '51,181'].map(p => red(Q('24,122 ' + p, false), 'dragI')),
      red(D('545,80 584,104 586,130 555,149 514,156'), 'dragD'), ['640,39', '591,62'].map(p => red(Q('570,21 ' + p, false), 'dragD')),
      ['503,128', '478,161'].map(p => red(Q('457,105 ' + p, false), 'dragD'))]);
  stage('construccion', 'Construcción', 'Construction', 'Построение');

  // =====================================================================
  // 3 · PARTES IMPORTANTES
  // =====================================================================
  add('Ahora pasa a la línea negra. Contornea la cara siguiendo el esquema: sien, mandíbula y barbilla ancha. Añade las orejas y el cuello.',
    'Now switch to the black line. Outline the face following the sketch: temple, jaw and broad chin. Add the ears and the neck.',
    'Теперь переходите к чёрной линии. Обведите лицо по схеме: висок, челюсть и широкий подбородок. Добавьте уши и шею.',
    [pen(face, 1.7), pen(earR, 1.5), pen(earL, 1.4), pen(neck, 1.2)]);
  add('Dibuja el contorno del pelo con puntas cortas hacia arriba. Después marca el nacimiento del pelo sobre la frente y las patillas.',
    'Draw the outline of the hair with short points going upwards. Then mark the hairline across the forehead and the sideburns.',
    'Нарисуйте контур волос с короткими прядями вверх. Затем отметьте линию роста волос надо лбом и бакенбарды.',
    [pen(hair, 1.7), pen(hairline, 1.4)]);
  add('Dibuja el cuello levantado del abrigo y las dos solapas. Fíjate en las puntas: son las que le dan carácter.',
    'Draw the turned-up collar of the coat and the two lapels. Look closely at the points: they give it its character.',
    'Нарисуйте поднятый воротник пальто и два лацкана. Обратите внимание на острые углы: они придают ему характер.',
    [pen(collarL), pen(lapelL), pen(lapelLin, 1.6), pen(collarR), pen(foldR, 1.5), pen(lapelR), pen(lapelRin, 1.6)], ['cabeza', 'eje']);
  add('Dentro del abrigo, dibuja el cuello abierto de la camisa. Los dos bordes se juntan en punta donde empieza la cremallera.',
    'Inside the coat, draw the open collar of the shirt. The two edges meet in a point where the zip begins.',
    'Внутри пальто нарисуйте раскрытый ворот рубашки. Оба края сходятся углом там, где начинается молния.',
    [pen(shirtL, 1.5), pen(shirtR, 1.5)]);
  add('Repasa el sintetizador con líneas rectas y firmes. Interrumpe las líneas donde pasarán la manga y la mano.',
    'Go over the synthesizer with straight, firm lines. Break the lines where the sleeve and the hand will go.',
    'Обведите синтезатор прямыми уверенными линиями. Прервите их там, где пройдут рукав и кисть.',
    [path(synthD, { color: INK, width: 2.1, ...front }), seg(125, 348, 537, 348, 1.6, { ...front, dur: 800, lag: 700 }), seg(146, 404, 513, 404, 1.6, { ...front, dur: 800, lag: 700 }),
      seg(146, 348, 146, 404, 1.6), seg(513, 348, 513, 404, 1.6)], ['cuello']);
  add('Dibuja el brazo que rodea el sintetizador: hombro redondo, codo y manga recta hasta el puño. Marca también la costura del hombro.',
    'Draw the arm that wraps around the synthesizer: round shoulder, elbow and straight sleeve down to the cuff. Mark the shoulder seam too.',
    'Нарисуйте руку, обхватившую синтезатор: круглое плечо, локоть и прямой рукав до манжеты. Отметьте и шов на плече.',
    [pen(armOut, 2), pen(armIn, 1.8), pen(cuff, 1.8), pen(armhole, 1.5)], ['sinte']);
  add('Dibuja la mano sobre las teclas, con cuatro dedos que agarran el borde de abajo. Al otro lado asoman la manga izquierda y los dedos por debajo.',
    'Draw the hand over the keys, with four fingers gripping the lower edge. On the other side, the left sleeve shows, and the fingers peek out underneath.',
    'Нарисуйте кисть поверх клавиш: четыре пальца держат нижний край. С другой стороны виден левый рукав, а снизу выглядывают пальцы.',
    [pen(handS, 1.7), pen(shoulderL), pen(armLin, 1.4), pen('201,416 204,421 211,424 218,422 224,423 | 226,416', 1.6)], ['torso']);
  add('Contornea el faldón del abrigo. A la izquierda cae casi recto; a la derecha se abre con el viento y enseña el forro.',
    'Outline the skirt of the coat. On the left it falls almost straight; on the right it opens in the wind and shows the lining.',
    'Обведите полы пальто. Слева ткань падает почти прямо, а справа раскрывается на ветру и показывает подкладку.',
    [pen(tailL), pen(frontEdge), pen('407,640 430,636 459,627'), pen(blueEdge, 1.7), pen(lining)], ['brazo', 'brazoI']);
  add('Dibuja las piernas entre los dos lados del abrigo. No cierres los pies: el dibujo termina en el borde de la hoja.',
    'Draw the legs between the two sides of the coat. Do not close off the feet: the drawing ends at the edge of the sheet.',
    'Нарисуйте ноги между двумя полами пальто. Ступни не замыкайте: рисунок заканчивается у края листа.',
    [pen(legLout, 1.7), pen(legLin, 1.7), pen(legRin, 1.7), pen('245,605 256,604 266,602', 1.3), pen('318,595 342,590 366,590', 1.3)], ['faldon']);
  add('Contornea el dragón de la izquierda. Empieza por la cabeza con sus cuernos, sigue por las alas con el borde en arcos y termina en la cola.',
    'Outline the dragon on the left. Start with the head and its horns, continue with the wings and their scalloped edge, and finish with the tail.',
    'Обведите левого дракона. Начните с головы и рогов, продолжите крыльями с краем в виде дуг и закончите хвостом.',
    [pen(dl.head, 1.5), pen(dl.wingR, 1.7), pen(dl.wingL, 1.7), pen(dl.body, 1.5), pen(dl.tail, 1.5)], ['piernas']);
  add('Haz lo mismo con el dragón de la derecha. Tiene la boca abierta, el lomo con púas y la cola acabada en flecha.',
    'Do the same with the dragon on the right. It has an open mouth, spikes along its back and a tail that ends in an arrow.',
    'Так же нарисуйте правого дракона. У него открытая пасть, шипы на спине и хвост со стрелкой на конце.',
    [pen(dr.head, 1.5), pen(dr.wingL, 1.7), pen(dr.wingR, 1.7), pen(dr.legs, 1.5), pen(dr.tail, 1.5)], ['dragI']);
  add('Dibuja la música que sale del teclado: cinco líneas que nacen juntas y se separan en una onda. Encima va la clave de sol.',
    'Draw the music coming out of the keyboard: five lines that start together and spread apart in a wave. The treble clef goes on top.',
    'Нарисуйте музыку, которая вырывается из клавиатуры: пять линий начинаются вместе и расходятся волной. Поверх них — скрипичный ключ.',
    [staff.map(s => pen(s, 1.2, { dur: 700, lag: 420 })), pen(clef(607, 370, 1.02), 2.4)], ['dragD']);
  stage('partes', 'Partes importantes', 'Main parts', 'Главные части');

  // =====================================================================
  // 4 · DETALLES
  // =====================================================================
  add('Empieza los detalles por la mirada. Las cejas bajan hacia la nariz y casi tocan los párpados. Los ojos son dos líneas cortas con el iris oscuro.',
    'Start the details with the gaze. The eyebrows slope down towards the nose and almost touch the eyelids. The eyes are two short lines with a dark iris.',
    'Начните детали со взгляда. Брови опускаются к носу и почти касаются век. Глаза — две короткие линии с тёмной радужкой.',
    [pen('287,95 293,92 299,93 306,97', 2.5), pen('311,96 318,92 325,90 332,92', 2.5), pen('289,100 295,97.5 303,100.5', 1.3), pen('316,99 322,96 330,98', 1.3),
      thin(['291,101 297,103 303,100.5', '317,99.5 323,101.5 329,98.5', '308,92 308.5,95', '290,105 296,106.5'], .8),
      fill(circlePath(297, 100, 1.9), { color: INK, dur: 200, lag: 120 }), fill(circlePath(323, 98.7, 1.9), { color: INK, dur: 200, lag: 120 })], ['musica']);
  add('Dibuja la nariz con pocas líneas: un lado, la punta y las aletas. La boca es casi recta, con una línea corta debajo del labio.',
    'Draw the nose with just a few lines: one side, the tip and the wings. The mouth is almost straight, with a short line under the lip.',
    'Нарисуйте нос немногими линиями: одна сторона, кончик и крылья. Рот почти прямой, с короткой чертой под нижней губой.',
    [thin(['307,99 306,106 304,111 303,115 306,117', '306,116 311,118.5 316,116.5', '319,111 321,114 318,117'], 1.1), pen('302,125 308,124.5 312,125.5 317,124.5 323,125', 1.5),
      thin(['304,123.5 309,121.5 312,122.5 316,121.5 321,123.5', '307,129.5 312,130.5 318,129'], .85), thin(['344,88 345.5,92 343,98'], .9)]);
  add('Peina el cabello con líneas curvas que suben desde la frente y se echan hacia atrás.',
    'Comb the hair with curved lines that rise from the forehead and sweep back.',
    'Проработайте волосы изогнутыми линиями, которые поднимаются ото лба и уходят назад.',
    [thin(['289,71 286,62 288,52', '293,72 290,60 294,47', '298,73 295,59 300,45', '303,73 300,59 306,43', '308,71 305,58 312,42', '313,69 311,57 318,42', '318,67 317,56 324,44',
      '323,65 323,56 330,48', '328,62 330,56 336,53', '332,68 336,62 341,62', '334,77 338,70 343,71', '337,84 340,78 344,78', '282,84 281,73 283,61', '285,78 283,68 285,57'], .9)]);
  add('Añade las costuras del abrigo, los botones, la cremallera y los pliegues del pecho.',
    'Add the seams of the coat, the buttons, the zip and the folds across the chest.',
    'Добавьте швы пальто, пуговицы, молнию и складки на груди.',
    [thin(['350,156 358,163 368,172 374,186', '343,198 346,215 352,226 366,230', '352,196 362,203 372,204', '334,226 336,250 335,275', '356,200 368,214 375,216', '270,130 279,126', '240,146 262,160 279,158',
      '297,200 293,211 291,220', '299,201 295,212 293,221', '291,222 290,250 290,275', '302,206 306,225 304,250', '243,180 248,190 246,205'], .95),
      [[345, 177, 2.4], [342, 213, 3], [367, 264, 3.4], [250, 187, 2.4], [341, 262, 2.6]].map(([x, y, r]) => circle(X(x), Y(y), K * r, { color: INK, width: 1.1, tip: false, dur: 260, lag: 120 }))]);
  add('Marca las arrugas de las mangas. Se juntan en el codo y son cortas y curvas. Separa los dedos y señala los nudillos.',
    'Mark the creases of the sleeves. They bunch up at the elbow and are short and curved. Separate the fingers and hint at the knuckles.',
    'Отметьте складки на рукавах. Они короткие, изогнутые и собираются у локтя. Разделите пальцы и наметьте костяшки.',
    [thin(['384,196 396,190 408,192', '386,206 402,200 418,206', '392,220 408,214 424,218', '436,236 420,234 402,242', '440,246 424,243 406,252', '441,257 426,253 410,262', '442,268 428,263 412,270', '404,283 418,278 432,282', '402,302 414,297 426,300', '401,322 414,316 430,318', '401,340 416,343 434,343',
      '238,226 243,232', '237,242 245,244', '235,256 246,256', '234,268 247,266'], .95),
      thin(['391,406 391,396 394,387', '402,408 403,396 404,387', '412,406 414,396 414,387', '387,384 390,381', '397,383 401,381', '408,383 411,382', '212,416 213,422', '219,416 219,421'], 1.05),
      circle(X(432), Y(295), K * 3.6, { color: INK, width: 1.1, tip: false, dur: 260, lag: 120 })]);
  add('Dibuja las teclas blancas con líneas verticales, todas a la misma distancia. Hay siete en cada octava.',
    'Draw the white keys with vertical lines, all the same distance apart. There are seven in each octave.',
    'Нарисуйте белые клавиши вертикальными линиями на равном расстоянии. В каждой октаве их семь.',
    [whites.map(x => seg(x, 348, x, 404, 1, front))], ['octavas']);
  add('Añade el contorno de las teclas negras. Van sobre las líneas, en grupos de dos y de tres. Compruébalo antes de rellenarlas.',
    'Add the outlines of the black keys. They sit on the lines, in groups of two and three. Check them before filling them in.',
    'Добавьте контуры чёрных клавиш. Они стоят на линиях группами по две и по три. Проверьте это, прежде чем закрашивать.',
    [blacks.map(x => [fill(keyD(x), { kind: 'paper', dur: 120, lag: 10, ...front }), small(keyD(x), front)])]);
  add('En el panel dibuja la pantalla, los dos mandos, las filas de botones y unas rayitas en lugar de las letras.',
    'On the panel, draw the display, the two knobs, the rows of buttons and some little dashes instead of lettering.',
    'На панели нарисуйте экран, две ручки, ряды кнопок и короткие чёрточки вместо надписей.',
    [seg(210, 276, 210, 348, 1.1), seg(450, 276, 450, 348, 1.1), seg(222, 280, 398, 280, 1.1), small(box(298, 303, 358, 317), { width: 1.3 }), seg(304, 308, 340, 308, .8), seg(304, 312, 350, 312, .8),
      circle(X(245), Y(319), K * 6, { color: INK, width: 1.3, tip: false, dur: 300, lag: 120 }), circle(X(229), Y(319), K * 3.8, { color: INK, width: 1.1, tip: false, dur: 300, lag: 120 }), seg(245, 319, 248, 315, 1.1),
      Array.from({ length: 9 }, (_, i) => [286, 290, 294].map(y => seg(216 + i * 20, y, 230 + i * 20, y, .75, { dur: 100, lag: 18 }))),
      Array.from({ length: 7 }, (_, i) => small(box(222 + i * 10, 332, 229 + i * 10, 337), { lag: 50 })), Array.from({ length: 5 }, (_, i) => small(box(300 + i * 12, 331, 309 + i * 12, 337), { lag: 50 })),
      Array.from({ length: 3 }, (_, i) => small(box(374, 304 + i * 10, 384, 308 + i * 10), { lag: 50 }))]);
  add('Dibuja los pliegues del faldón, largos y casi rectos, y las arrugas cortas del pantalón.',
    'Draw the folds of the coat skirt, long and almost straight, and the short creases of the trousers.',
    'Нарисуйте складки пол — длинные и почти прямые — и короткие складки брюк.',
    [thin(['463,494 474,540 484,575 494,600', '432,450 444,500 458,560 480,621', '380,420 392,480 410,550 432,635', '349,418 358,455 368,490 381,540 394,580 404,612 412,638', '228,430 222,480 214,540 205,606', '234,440 232,500 230,560 226,615'], 1.1),
      thin(['254,470 270,476 284,472', '254,500 272,508 290,502', '257,530 274,538 292,532', '260,560 280,566 300,560', '264,590 284,594 306,588', '255,440 268,444 282,440', '336,488 346,494 358,490', '346,540 358,544 372,538', '362,578 374,580 386,576'], .95)]);
  add('Completa los dragones: los huesos que tensan las alas, el ojo y unas líneas para el volumen del cuerpo.',
    'Complete the dragons: the bones that stretch the wings, the eye and a few lines for the volume of the body.',
    'Дополните драконов: кости, которые натягивают крылья, глаз и несколько линий для объёма туловища.',
    [thin([...dl.bones, ...dr.bones], 1.2, { dur: 420, lag: 220 }), thin([...dl.extra, ...dr.extra], .95)]);
  add('Reparte las partituras y las notas, como si salieran volando. Unas chispas en forma de cruz completan el movimiento.',
    'Scatter the sheets of music and the notes as if they were flying out. A few cross-shaped sparks complete the movement.',
    'Разбросайте нотные листы и ноты, словно они разлетаются. Несколько искр-крестиков дополняют движение.',
    [SHEETS.map(q => path(sheetD(q), { color: INK, width: 1.4, dur: 420, lag: 260 })), SHEETS.map(sheetLines),
      NOTES.concat(PAIR).map(([x, y]) => path(headD(x, y), { color: INK, width: 1.3, tip: false, dur: 220, lag: 90 })),
      NOTES.concat(PAIR).map(([x, y]) => pen(stem(x, y), 1.4, { tip: false, dur: 200, lag: 90 })), NOTES.map(([x, y]) => pen(flag(x, y), 1.4, { tip: false, dur: 220, lag: 90 })),
      pen(`${PAIR[0][0] + 4.8},${PAIR[0][1] - 32} ${PAIR[1][0] + 4.8},${PAIR[1][1] - 32}`, 3.2, { tip: false, dur: 220, lag: 90 }), STARS.map(s => star(...s))]);
  stage('detalles', 'Detalles', 'Details', 'Детали');

  // =====================================================================
  // 5 · RELLENO
  // =====================================================================
  add('Llega el relleno, solo en negro. Empieza por las teclas negras y las cabezas de las notas. El dibujo gana contraste enseguida.',
    'Now for the filling, in black only. Start with the black keys and the heads of the notes. The drawing gains contrast straight away.',
    'Пришло время заливки — только чёрным. Начните с чёрных клавиш и головок нот. Рисунок сразу станет контрастнее.',
    [blacks.map(x => black(keyD(x), { dur: 200, lag: 60, ...front })), NOTES.concat(PAIR).map(([x, y]) => black(headD(x, y), { dur: 200, lag: 60 })), SHEETS.map(sheetNotes)], ['hojas']);
  add('Rellena de negro el interior del abrigo, entre las piernas y a los lados. Es la zona más oscura del dibujo.',
    'Fill the inside of the coat in black, between the legs and at the sides. It is the darkest area of the drawing.',
    'Залейте чёрным внутреннюю часть пальто — между ногами и по бокам. Это самое тёмное место рисунка.',
    [black(inside1D), black(inside2D)]);
  add('Raya la camisa con líneas verticales muy juntas. Oscurece el pelo siguiendo la dirección de los mechones y la barba con trazos cortos.',
    'Hatch the shirt with vertical lines set very close together. Darken the hair following the direction of the strands, and the beard with short strokes.',
    'Заштрихуйте рубашку частыми вертикальными линиями. Затемните волосы по направлению прядей, а бороду — короткими штрихами.',
    [ray(shirtD, '262,115 346,278', 2.3, 90, { dark: true }), ray(hairD, '274,34 348,98', 2.3, 70, { dark: true }), ray(beardD, '282,98 344,148', 2.1, 80, { minus: [mouthD], width: .8 })]);
  add('Raya las solapas en diagonal, con líneas paralelas y separadas. Por ahora deja en blanco el resto del delantero para que las solapas se distingan bien.',
    'Hatch the lapels diagonally, with parallel, spaced lines. For now, leave the rest of the front white so that the lapels stand out clearly.',
    'Заштрихуйте лацканы по диагонали параллельными, нечастыми линиями. Остальной перед пока оставьте белым, чтобы лацканы хорошо выделялись.',
    [ray(lapelLD, '234,115 292,278', 4, 45), ray(lapelRD, '310,100 360,278', 4, -45)]);
  add('Da sombra al cuero del abrigo: raya el costado junto a la manga, el lado interior del brazo y la manga izquierda. El papel blanco hace de brillo.',
    'Shade the leather of the coat: hatch the side next to the sleeve, the inner side of the arm and the left sleeve. The white paper works as the highlight.',
    'Затените кожу пальто: заштрихуйте бок у рукава, внутреннюю сторону руки и левый рукав. Белая бумага станет бликом.',
    [ray(D('379,186 372,200 364,222 360,250 358,276 | 391,276 | 391,259 385,245 380,225 379,205', true), '355,184 393,278', 2.8, 90),
      ray(D('383,172 380,186 379,205 380,225 385,245 391,259 398,268 402,278 402,292 400,305 401,320 399,347 | 412,350 | 412,320 411,290 408,268 398,250 392,225 390,200', true), '376,170 414,352', 2.8, 75),
      ray(armLD, '230,212 252,278', 2.8, 75), ray(D('348,91 354,92 359,99 359,107 | 348,103', true), '346,88 362,110', 2, 60, { dark: true })]);
  add('Oscurece el pantalón con un rayado vertical denso. Apriétalo más en la cara interior de la pierna izquierda del dibujo, que queda en sombra.',
    'Darken the trousers with dense vertical hatching. Set the lines closer together on the inner side of the leg on the left of the drawing, which is in shadow.',
    'Затемните брюки плотной вертикальной штриховкой. С внутренней стороны ноги, которая на рисунке слева, сделайте штрихи чаще: там тень.',
    [ray(legLD, '246,414 322,642', 4.4, 88, { dark: true }), ray(legRD, '316,414 410,642', 4.4, 74, { dark: true }),
      ray(D('290,416 292,470 294,530 298,590 300,640 | 316,640 | 317,600 318,560 314,510 313,470 319,436 319,416', true), '248.35,414 324.35,642', 4.4, 88, { dark: true })]);
  add('Raya el forro del faldón siguiendo la caída de la tela. En la parte de fuera, pon solo unas líneas junto a los pliegues.',
    'Hatch the lining of the coat skirt following the fall of the fabric. On the outside, add only a few lines next to the folds.',
    'Заштрихуйте подкладку пол по направлению ткани. На внешней стороне проведите лишь несколько линий у складок.',
    [ray(tailLD, '182,414 247,630', 4.2, 101), ray(liningD, '412,414 521,630', 4.2, 66),
      ray(D('392,416 402,470 416,540 432,635 | 459,627 | 446,582 436,540 428,490 419,445 414,416', true), '390,414 461,637', 3.6, 77)]);
  add('Raya el cuerpo de los dragones y algunas zonas de las alas. Hazlo con líneas más ligeras: así quedan detrás del hombre.',
    'Hatch the bodies of the dragons and some areas of the wings. Use lighter lines: that way they stay behind the man.',
    'Заштрихуйте туловища драконов и отдельные части крыльев. Берите линии полегче: так драконы останутся позади мужчины.',
    [ray(dl.bodyD, '72,100 170,200', 3, 60), ray(dr.bodyD, '438,48 593,130', 3, 60), dl.membD.map((d, i) => ray(d, ['176,24 304,78', '134,56 228,124', '0,118 54,184'][i], 4.6, 35, { light: true })),
      dr.membD.map((d, i) => ray(d, ['568,0 664,40', '528,18 594,64', '425,102 480,178'][i], 4.6, -35, { light: true }))]);
  add('Para terminar, engrosa el contorno del hombre y el borde inferior del sintetizador. Aléjate y comprueba que las teclas y la mirada destacan.',
    'To finish, thicken the outline of the man and the lower edge of the synthesizer. Step back and check that the keys and the gaze stand out.',
    'В завершение утолстите контур мужчины и нижний край синтезатора. Отойдите и проверьте, что клавиши и взгляд выделяются.',
    [pen(armOut, 2.9), pen(shoulderL, 2.7), pen(collarL, 2.7), pen('223,416 215,447 207,487 198,530 191,570 184,605 | 205,607 225,616 243,627', 2.9),
      pen('407,640 430,636 459,627 | 480,621 498,614 | 494,600 | 508,590 519,577 | 500,546 480,520 463,494 452,464 445,440 438,416', 2.9), seg(129, 415, 533, 415, 3.2, { ...front, dur: 700, lag: 600 })]);
  stage('relleno', 'Relleno', 'Filling', 'Заливка');

  function circlePath(x, y, r) { return window.G.circleD(X(x), Y(y), K * r); }

  window.LESSONS.push({
    id: 'hombre-sintetizador',
    module: 'retrato',
    level: 'avanzado',
    title: { es: 'Hombre con sintetizador', en: 'Man with a Synthesizer', ru: 'Мужчина с синтезатором' },
    intro: {
      es: 'Dibuja a un músico con abrigo largo, su sintetizador y dos dragones, solo con líneas en blanco y negro. Irás en cinco etapas: formas, construcción geométrica, partes importantes, detalles y relleno. El rojo es solo el esquema y desaparece poco a poco.',
      en: 'Draw a musician in a long coat, his synthesizer and two dragons, using only black and white lines. You will work in five stages: shapes, geometric construction, main parts, details and filling. The red is only the sketch and gradually disappears.',
      ru: 'Нарисуйте музыканта в длинном пальто, его синтезатор и двух драконов — только чёрными линиями на белом. Работа идёт в пять этапов: формы, геометрическое построение, главные части, детали и заливка. Красный цвет — только схема, она постепенно исчезает.'
    },
    stages,
    steps
  });
}());
