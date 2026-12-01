/* Luis Fader Arte — El puente de Rialto (Venecia), versión lineal del dibujo a color de Luis Fader
   (img/rialto.webp). Composición calcada a mano sobre el original. */
(function () {
  const { path, smoothD, polyD, line, hatch, dot } = window.G;
  const s = .625, T = (x, y) => [x * s, (y - 250) * s];
  const P = a => a.map(p => T(...p));
  const ln = (a, w = 1.8, o) => path(smoothD(P(a)), Object.assign({ width: w }, o || {}));
  const pl = (a, w = 1.8, o) => path(polyD(P(a), false), Object.assign({ width: w }, o || {}));
  const g = (a, o) => pl(a, 1, Object.assign({ kind: 'guide' }, o));
  const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const rnd = (seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647)(7);
  const VP = [620, 640];


  const BRIDGE = polyD(P([[208, 596], [590, 538], [640, 538], [1052, 636], [1050, 804], [900, 794], [800, 712], [600, 652], [400, 700], [310, 772], [213, 768]]));
  const BLD = polyD(P([[0, 288], [320, 490], [322, 503], [390, 518], [392, 558], [480, 558], [560, 573], [560, 662], [0, 662]])) + ' ' +
              polyD(P([[700, 550], [1010, 373], [1100, 428], [1170, 408], [1280, 383], [1280, 700], [705, 700]]));
  const behind = { minus: [BRIDGE] };
  // palacio izquierdo: pisos en perspectiva y ventanas
  const LT = [[0, 290], [320, 492]], LB = [[0, 652], [322, 650]];
  const floorsL = [.18, .36, .54, .72].map(t => [lerp(LT[0], LB[0], t), lerp(LT[1], LB[1], t)]);
  const winL = [];
  [0, 1, 2, 3].forEach(r => {
    const a = floorsL[r], b = r < 3 ? floorsL[r + 1] : [LB[0], LB[1]];
    for (let i = 0; i < 9; i++) {
      const t = 1 - Math.pow(1 - i / 9, 1.25), u = t + .05;
      const p1 = lerp(a[0], a[1], t), p2 = lerp(b[0], b[1], t), q1 = lerp(a[0], a[1], u), q2 = lerp(b[0], b[1], u);
      const top = lerp(p1, p2, .25), bot = lerp(p1, p2, .78), top2 = lerp(q1, q2, .25), bot2 = lerp(q1, q2, .78);
      winL.push(pl([top, bot, bot2, top2, top], .9, { dur: 120, lag: 25, tip: false, minus: [BRIDGE] }));
    }
  });
  // palacio derecho: ventanas verticales
  const winR = [];
  for (let x = 735; x < 1000; x += 34) for (let y of [470, 560]) {
    const h = 55, k = (x - 700) / 300, y0 = y + (1 - k) * 60 - k * 20;
    winR.push(pl([[x, y0], [x, y0 + h], [x + 12, y0 + h], [x + 12, y0], [x, y0]], .9, { dur: 120, lag: 25, tip: false, minus: [BRIDGE] }));
  }
  for (let x of [1070, 1120, 1200, 1245]) winR.push(pl([[x, 470], [x, 540], [x + 16, 540], [x + 16, 470], [x, 470]], .9, { dur: 120, lag: 25, tip: false }));

  // arcos del puente
  const arches = [];
  const arcadeTop = [[230, 605], [400, 582], [555, 560]], arcadeTopR = [[660, 562], [820, 595], [1035, 640]];
  const arcadeBot = [[228, 642], [400, 627], [560, 616]], arcadeBotR = [[660, 616], [850, 641], [1040, 666]];
  const archRow = (top, bot, n) => {
    for (let i = 0; i < n; i++) {
      const t0 = (i + .18) / n, t1 = (i + .82) / n;
      const a = lerp(bot[0], bot[2], t0), b = lerp(bot[0], bot[2], t1);
      const ta = lerp(top[0], top[2], t0), tb = lerp(top[0], top[2], t1);
      const h = (a[1] - ta[1]) * .55, w = b[0] - a[0];
      const mid = [(a[0] + b[0]) / 2, (ta[1] + tb[1]) / 2 + 3];
      arches.push(ln([a, [a[0], a[1] - h * .55], [a[0] + w * .15, mid[1] + h * .1], mid, [b[0] - w * .15, mid[1] + h * .1], [b[0], b[1] - h * .55], b], 1.2, { dur: 220, lag: 60, tip: false }));
    }
  };
  archRow([arcadeTop[0], arcadeTop[1], arcadeTop[2]], [arcadeBot[0], arcadeBot[1], arcadeBot[2]], 7);
  archRow([arcadeTopR[0], arcadeTopR[1], arcadeTopR[2]], [arcadeBotR[0], arcadeBotR[1], arcadeBotR[2]], 8);

  // ladrillos / sillares bajo la arcada (rayado vertical suave)
  const bodyL = polyD(P([[215, 645], [560, 618], [585, 655], [450, 690], [330, 760], [215, 765]]));
  const bodyR = polyD(P([[655, 618], [1045, 668], [1045, 800], [905, 792], [800, 712], [660, 660]]));

  // agua
  const waves = [];
  for (let k = 0; k < 26; k++) {
    const y = 790 + Math.pow(k / 25, 1.4) * 400, len = 30 + 90 * (k / 25) * rnd() + 25, n = 4 + Math.round(4 * rnd());
    for (let j = 0; j < n; j++) {
      const x = rnd() * 1250;
      waves.push(ln([[x, y], [x + len * .5, y - 3 - 3 * rnd()], [x + len, y + 1]], .9, { kind: 'hatch', dur: 160, lag: 12, tip: false }));
    }
  }
  const refl = [];
  for (let i = 0; i < 70; i++) {
    const x = 230 + rnd() * 820, y = 800 + rnd() * 260, h = 18 + rnd() * 40;
    refl.push(line(...T(x, y), ...T(x + (rnd() - .5) * 4, y + h), { kind: 'hatch', light: true, width: 1, dur: 140, lag: 10, tip: false }));
  }
  const sky = [];
  for (let k = 0; k < 40; k++) {
    const y = 270 + rnd() * 230, x = rnd() * 1200, len = 60 + rnd() * 150;
    sky.push(ln([[x, y], [x + len * .5, y - 4 + 8 * rnd()], [x + len, y + 2]], .9, { kind: 'hatch', light: true, dur: 200, lag: 15, tip: false, minus: [BLD, BRIDGE] }));
  }

  window.LESSONS.push({
    id: 'rialto', module: 'paisaje',
    title: { es: 'El puente de Rialto', ru: 'Мост Риальто' },
    intro: {
      es: 'El puente de Rialto sobre el Gran Canal de Venecia, a partir de mi dibujo a color. Lo pasaremos a línea: primero la perspectiva, después los palacios, el puente con sus arcos, las barcas y, al final, el agua y el cielo. Necesitas un lápiz HB, una regla para el encaje y un rotulador fino.',
      ru: 'Мост Риальто над Гранд-каналом в Венеции — по моему цветному рисунку. Переведём его в линию: сначала перспектива, затем дворцы, мост с арками, лодки и в конце вода и небо. Понадобятся карандаш HB, линейка для построения и тонкий маркер.'
    },
    reference: 'img/rialto.webp',
    steps: [
      { t: { es: 'La línea del agua y el punto de fuga, en el centro, debajo del puente. Todas las líneas de los palacios irán hacia ese punto.',
             ru: 'Линия воды и точка схода в центре, под мостом. Все линии дворцов будут сходиться к этой точке.' },
        draw: [g([[0, 655], [1280, 690]]), dot(...T(...VP), { r: 4 })] },
      { t: { es: 'Las guías de perspectiva: desde el punto de fuga, líneas hacia los tejados y la base de los palacios.',
             ru: 'Направляющие перспективы: от точки схода — линии к крышам и основаниям дворцов.' },
        draw: [g([VP, [0, 290]]), g([VP, [0, 652]]), g([VP, [1010, 375]]), g([VP, [1280, 700]])] },
      { t: { es: 'El palacio de la izquierda: la línea del tejado baja hacia el centro y termina en una arista vertical.',
             ru: 'Дворец слева: линия крыши опускается к центру и заканчивается вертикальным ребром.' },
        draw: [pl([[0, 290], [320, 492], [322, 650], [0, 652]], 2, behind)] },
      { t: { es: 'Los pisos: líneas que también van hacia el punto de fuga.',
             ru: 'Этажи: линии, которые тоже сходятся к точке схода.' },
        draw: floorsL.map(f => pl(f, 1.2, behind)) },
      { t: { es: 'Las ventanas: rectángulos que se hacen más estrechos a medida que se alejan.',
             ru: 'Окна: прямоугольники, которые становятся уже по мере удаления.' },
        draw: winL },
      { t: { es: 'Detrás, unos edificios más pequeños y lejanos.', ru: 'Позади — несколько меньших, далёких зданий.' },
        draw: [pl([[322, 505], [390, 520], [392, 560], [480, 560], [482, 600]], 1.4, behind), pl([[480, 560], [560, 575]], 1.2, behind)] },
      { t: { es: 'El palacio de la derecha: el tejado sube en diagonal hasta la esquina y baja por detrás.',
             ru: 'Дворец справа: крыша поднимается по диагонали к углу и спускается за ним.' },
        draw: [pl([[700, 552], [1010, 375], [1100, 430], [1170, 410], [1280, 385]], 2, behind), pl([[1010, 375], [1012, 690]], 1.6, behind),
               pl([[1100, 430], [1100, 690]], 1.4, behind), pl([[1170, 410], [1170, 690]], 1.4, behind), pl([[700, 552], [705, 640]], 1.4, behind)] },
      { t: { es: 'Las ventanas del palacio derecho, altas y estrechas.', ru: 'Окна правого дворца — высокие и узкие.' },
        draw: winR },
      { t: { es: 'El puente: la barandilla superior sube desde los extremos hasta el pabellón central, el punto más alto.',
             ru: 'Мост: верхние перила поднимаются от краёв к центральному павильону — самой высокой точке.' },
        draw: [ln([[210, 600], [400, 575], [560, 553], [590, 545]], 2.2), ln([[640, 548], [800, 583], [1050, 640]], 2.2)] },
      { t: { es: 'El pabellón central: un portal con un arco en lo alto del puente.', ru: 'Центральный павильон: портал с аркой на вершине моста.' },
        draw: [pl([[565, 615], [565, 560], [590, 540], [640, 540], [665, 560], [665, 615]], 2), ln([[585, 612], [585, 585], [600, 568], [615, 564], [630, 568], [645, 585], [645, 612]], 1.6)] },
      { t: { es: 'La base de la arcada, paralela a la barandilla, a cada lado.', ru: 'Основание аркады, параллельное перилам, с каждой стороны.' },
        draw: [ln(arcadeBot, 1.8), ln(arcadeBotR, 1.8)] },
      { t: { es: 'Los arcos de la arcada: una fila de arcos de medio punto, más pequeños hacia el centro.',
             ru: 'Арки аркады: ряд полукруглых арок, меньше к центру.' },
        draw: arches },
      { t: { es: 'Los extremos del puente: dos bloques verticales que se apoyan en las orillas.',
             ru: 'Края моста: два вертикальных блока, опирающихся на берега.' },
        draw: [pl([[212, 600], [215, 765], [330, 768]], 2.2), pl([[1048, 642], [1046, 802], [900, 792]], 2.2)] },
      { t: { es: 'El gran arco del puente: una sola curva amplia, de orilla a orilla. Después, una segunda curva paralela por dentro.',
             ru: 'Большая арка моста: одна широкая кривая от берега до берега. Затем вторая параллельная кривая внутри.' },
        draw: [ln([[310, 770], [400, 700], [500, 662], [600, 652], [700, 664], [800, 712], [900, 792]], 2.4, { dur: 1800 }),
               ln([[345, 770], [430, 712], [520, 680], [600, 672], [690, 684], [780, 726], [865, 792]], 1.4, { dur: 1600 })] },
      { t: { es: 'Los sillares del puente: líneas verticales cortas bajo la arcada.', ru: 'Каменная кладка моста: короткие вертикальные линии под аркадой.' },
        draw: [...hatch([215, 615, 590, 770].map((v, i) => v * s - (i % 2 ? 250 * s : 0)), 7, 92, { clip: bodyL }),
               ...hatch([655, 615, 1050, 805].map((v, i) => v * s - (i % 2 ? 250 * s : 0)), 7, 88, { clip: bodyR })] },
      { t: { es: 'Bajo el arco, a lo lejos, una barca pequeña.', ru: 'Под аркой, вдали, маленькая лодка.' },
        draw: [ln([[480, 690], [520, 705], [600, 705], [625, 690]], 1.6), pl([[505, 690], [505, 672], [600, 672], [600, 690]], 1.2)] },
      { t: { es: 'El vaporetto de la derecha: el techo plano, unos postes y el casco curvo.',
             ru: 'Речной трамвай справа: плоская крыша, несколько стоек и изогнутый корпус.' },
        draw: [pl([[1040, 725], [1280, 700]], 2), pl([[1035, 740], [1280, 715]], 1.4),
               ...[1060, 1110, 1160, 1210, 1260].map(x => pl([[x, 740 - (x - 1040) * .1], [x, 810 - (x - 1040) * .05]], 1.2)),
               ln([[1015, 795], [1030, 830], [1060, 860], [1180, 872], [1280, 880]], 2.2), pl([[1015, 795], [1280, 790]], 1.6)] },
      { t: { es: 'La barca de la izquierda, junto a la orilla.', ru: 'Лодка слева, у берега.' },
        draw: [ln([[0, 690], [40, 692], [80, 712], [105, 738], [60, 755], [0, 760]], 1.8)] },
      { t: { es: 'El agua: ondas cortas y horizontales, más pequeñas y juntas cerca del puente, más grandes hacia nosotros.',
             ru: 'Вода: короткие горизонтальные волны — мельче и гуще у моста, крупнее ближе к нам.' },
        draw: waves },
      { t: { es: 'Los reflejos del puente y de las luces: trazos verticales y suaves en el agua.',
             ru: 'Отражения моста и огней: мягкие вертикальные штрихи на воде.' },
        draw: refl },
      { t: { es: 'Borra las guías. Las fachadas en sombra, con un rayado suave: la del palacio derecho mira hacia nosotros.',
             ru: 'Сотрите направляющие. Фасады в тени — лёгкой штриховкой: фасад правого дворца обращён к нам.' },
        erase: ['guide', 'dot'],
        draw: [...hatch([700, 375, 1012, 690].map((v, i) => v * s - (i % 2 ? 250 * s : 0)), 6, 95,
                 { clip: polyD(P([[705, 552], [1010, 377], [1012, 690], [705, 640]])), minus: [BRIDGE], light: true })] },
      { t: { es: 'El cielo: trazos horizontales largos y sueltos, sin tocar los edificios. ¡El puente de Rialto está listo!',
             ru: 'Небо: длинные свободные горизонтальные штрихи, не заходя на здания. Мост Риальто готов!' },
        draw: sky }
    ]
  });
})();
