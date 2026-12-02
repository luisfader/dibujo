/* Luis Fader Arte — Retrato lineal: una sonrisa (nivel avanzado).
   Las líneas siguen la ilustración de referencia (img/retrato-sonrisa.webp):
   el pelo, el contorno, la ropa y las flores están vectorizados de la imagen,
   y los ojos, la nariz y la boca están calcados a mano. Datos en retrato-sonrisa-data.js. */
(function () {
  const { path, smoothD, segs, circle, circleD, line, dot, fill, paper } = window.G;
  const D = window.RETRATO_SONRISA;
  const pts = a => { const o = []; for (let i = 0; i < a.length; i += 2) o.push([a[i], a[i + 1]]); return o; };
  // coordenadas de la referencia (1086 × 1448) → lienzo
  const T = (x, y) => [188 + x * 0.39, 18 + y * 0.39];
  const guide = (a, b) => line(...T(...a), ...T(...b), { kind: 'guide' });

  const group = (k, o) => D.G[k].map(s => path(smoothD(pts(s.slice(1))), Object.assign({ width: s[0] }, o)));
  const feat = (k, w, o) => path(smoothD(pts(D.F[k])), Object.assign({ width: w }, o || {}));
  const many = (k, w, o) => D.F[k].map(a => path(smoothD(pts(a)), Object.assign({ width: w, dur: 140, tip: false }, o || {})));
  const spot = k => dot(D.D[k][0], D.D[k][1], { r: D.D[k][2] });
  const iris = s => {
    const upper = pts(D.F[`eye${s}_up`]);
    const lower = pts(D.F[`eye${s}_low`]).reverse();
    const clip = smoothD(upper) + segs(lower) + ' Z';
    const ring = D.C[`iris${s}`];
    const [x, y, r] = D.C[`pupil${s}`];
    return [
      fill(circleD(...ring), { clip, color: '#74695d', fo: .20, lag: 120 }),
      circle(...ring, { clip, width: 1.1 }),
      dot(x, y, { clip, r }),
      paper(circleD(...D.C[`brillo${s}`]), { clip })
    ];
  };

  window.LESSONS.push({
    id: 'retrato-sonrisa',
    module: 'retrato',
    level: 'avanzado',
    title: { es: 'Retrato lineal: una sonrisa', ru: 'Линейный портрет: улыбка' },
    intro: {
      es: 'Dibuja un retrato con la cabeza inclinada, una sonrisa suave y el pelo cayendo sobre el hombro. Trabaja con lápiz HB y una goma. Al final puedes comparar tu dibujo con la ilustración de referencia.',
      ru: 'Нарисуйте портрет с наклонённой головой, лёгкой улыбкой и волосами, ниспадающими на плечо. Возьмите карандаш HB и ластик. В конце можете сравнить свой рисунок с иллюстрацией-образцом.'
    },
    reference: 'img/retrato-sonrisa.webp',
    steps: [
      { t: { es: 'Empieza con tres guías suaves. El eje de la cara cae hacia la derecha; la línea de los ojos sube hacia ese mismo lado y la de la boca sigue una inclinación parecida.',
             ru: 'Начните с трёх лёгких направляющих. Ось лица наклонена вправо; линия глаз поднимается в ту же сторону, а линия рта идёт примерно под тем же углом.' },
        draw: [guide([350, 191], [700, 700]), guide([341, 470], [640, 262]), guide([540, 572], [700, 440])] },
      { t: { es: 'El contorno de la cara: baja por la mejilla derecha, redondea el mentón y sube hacia la oreja con una curva amplia.',
             ru: 'Контур лица: проведите линию вниз по правой щеке, скруглите подбородок и плавной дугой поднимитесь к уху.' },
        draw: group('cara', { dur: 2600 }) },
      { t: { es: 'Los ojos y las cejas. Marca con más fuerza el párpado superior. Coloca los dos iris a la misma altura respecto de sus párpados y centra cada pupila dentro de su iris. Deja un brillo blanco del mismo lado en ambos ojos y añade pestañas finas.',
             ru: 'Глаза и брови. Верхнее веко проведите чуть увереннее. Разместите радужки на одинаковой высоте относительно век, а зрачки — в центре радужек. Оставьте светлый блик с одной и той же стороны на обоих глазах и добавьте тонкие ресницы.' },
        draw: [feat('eyeL_up', 1.9), feat('eyeL_low', 1.05), feat('eyeR_up', 1.9), feat('eyeR_low', 1.05),
               feat('eyeL_crease', 1), feat('eyeR_crease', 1), feat('eyeR_socket', .9), feat('eyeL_bag', .8, { kind: 'hatch' }), feat('eyeR_bag', .8, { kind: 'hatch' }),
               iris('L'), iris('R'), many('lashL', .8), many('lashR', .8),
               ...['browL1', 'browL2', 'browR1', 'browR2'].map(k => feat(k, 2.1, { dur: 520 })),
               ...['browL3', 'browL4', 'browL5', 'browL6', 'browR3', 'browR4'].map(k => feat(k, 1.6, { dur: 300 })),
               spot('moleEye')] },
      { t: { es: 'La nariz: una línea larga baja desde el entrecejo hasta la punta redondeada y se cierra con la base y la aleta. La sonrisa es una curva firme que sube hacia la derecha, con los labios apenas marcados y un punto en la comisura.',
             ru: 'Нос: длинная линия спускается от переносицы к округлому кончику и замыкается основанием и крылом. Улыбка — уверенная дуга, поднимающаяся вправо, губы едва намечены, а в уголке — точка.' },
        draw: [feat('noseBridge', 1.4), feat('noseTip', 2), feat('noseBase', 1.9), feat('nostril', 1), feat('cheekL', .8, { kind: 'hatch' }),
               feat('mouth', 2), feat('lipTop', .9), feat('lipLow', 1.1), feat('smileR', 1.2), feat('nasoL', 1), spot('mouthCorner'), spot('moleChin')] },
      { t: { es: 'La oreja asoma entre el pelo, con el pendiente de flor. Después, el cuello, el escote redondo de la camiseta, la manga y la línea del hombro.',
             ru: 'Ухо выглядывает из-под волос, с серьгой-цветком. Затем шея, круглый вырез футболки, рукав и линия плеча.' },
        draw: [group('oreja', { dur: 260, lag: 40, tip: false }), group('cuerpo', { dur: 1100, lag: 700 })] },
      { t: { es: 'El pelo, primero en grandes mechones: curvas largas que salen de la raya, rodean la cabeza y caen sobre el hombro.',
             ru: 'Волосы — сначала крупными прядями: длинные дуги выходят от пробора, огибают голову и падают на плечо.' },
        draw: group('pelo_masa', { dur: 700, lag: 110, tip: false }) },
      { t: { es: 'Dentro de cada mechón, muchas curvas finas que siguen la misma caída. Cerca de la raya salen juntas y se separan; deja franjas blancas para el brillo del pelo.',
             ru: 'Внутри каждой пряди — много тонких дуг в том же направлении. У пробора они выходят вместе и расходятся; оставляйте белые полосы для блеска волос.' },
        draw: group('pelo_mechones', { dur: 260, lag: 13, tip: false }) },
      { t: { es: 'El bordado de la camiseta: dos florecitas unidas por un tallo curvo, con unas hojas pequeñas.',
             ru: 'Вышивка на футболке: два маленьких цветка, соединённые изогнутым стебельком, и несколько листиков.' },
        draw: group('flores', { dur: 260, lag: 60, tip: false }) },
      { t: { es: 'Borra las guías, aleja la hoja y compara con la referencia: la inclinación de la cabeza, la sonrisa y la caída del pelo.',
             ru: 'Сотрите направляющие, отодвиньте рисунок и сравните с образцом: наклон головы, улыбку и направление волос.' },
        erase: ['guide'], draw: [] }
    ]
  });
})();
