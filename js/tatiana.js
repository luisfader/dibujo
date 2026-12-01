/* Luis Fader Arte — Retrato de Tatiana (nivel avanzado).
   Personaje de la novela de Luis Fader. Rasgos calcados de su dibujo a lápiz (img/tatiana.webp).
   Datos en tatiana-data.js. */
(function () {
  const { path, smoothD, polyD, ellipse, line, hatch, fill, dot, circle, circleD } = window.G;
  const D = window.TATIANA;
  const pts = a => { const o = []; for (let i = 0; i < a.length; i += 2) o.push([a[i], a[i + 1]]); return o; };
  const s = .46, T = (x, y) => [163 + x * s, 12 + (y - 30) * s];
  const ln = (k, w = 1.8, o) => path(smoothD(pts(D.L[k])), Object.assign({ width: w }, o || {}));
  const g = o => Object.assign({ kind: 'guide' }, o);
  const zone = k => polyD(pts(D.Z[k]));
  const box = k => { const p = pts(D.Z[k]), xs = p.map(q => q[0]), ys = p.map(q => q[1]); return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]; };
  const shade = (k, sp, ang, o) => hatch(box(k), sp, ang, Object.assign({ clip: zone(k) }, o));
  const ring = (k, w, o) => circle(D.C[k][0], D.C[k][1], D.C[k][2], Object.assign({ width: w }, o || {}));
  const strands = (arr, o) => arr.map(a => path(smoothD(pts(a)), Object.assign({ width: 1.1, kind: 'hatch', dark: true, dur: 300, lag: 30, tip: false }, o)));
  const flow = (k, o) => D.H[k].map(a => path(smoothD(pts(a.slice(1))), Object.assign({ width: a[0], dur: 420, lag: 70, tip: false }, o)));
  const lashes = k => D.L2[k].map(a => path(smoothD(pts(a)), { width: 1.2, dur: 120, lag: 40, tip: false }));

  window.LESSONS.push({
    id: 'tatiana', module: 'retrato', level: 'avanzado',
    title: { es: 'Retrato de Tatiana', ru: 'Портрет Татьяны' },
    intro: {
      es: 'Tatiana, uno de los personajes de mi novela. Un retrato lineal en tres cuartos, con el pelo largo movido por el viento y una sonrisa suave. Lo importante son sus rasgos: los ojos claros y abiertos, las cejas rectas, la nariz recta y los labios llenos. Necesitas lápices HB y 2B y una goma.',
      ru: 'Татьяна — одна из героинь моего романа. Линейный портрет в три четверти: длинные волосы, развевающиеся на ветру, и лёгкая улыбка. Главное — черты лица: светлые открытые глаза, прямые брови, прямой нос и полные губы. Понадобятся карандаши HB и 2B и ластик.'
    },
    reference: 'img/tatiana.webp',
    steps: [
      { t: { es: 'El encaje: un óvalo para la cabeza, un poco inclinado, y el eje de la cara. La cabeza está girada tres cuartos hacia nuestra izquierda.',
             ru: 'Построение: овал головы, слегка наклонённый, и ось лица. Голова повёрнута на три четверти влево от нас.' },
        draw: [ellipse(...T(365, 505), 235 * s, 300 * s, g()), path(smoothD([T(330, 200), T(320, 500), T(355, 810)]), g())] },
      { t: { es: 'Las líneas de proporción: los ojos están en la mitad de la cabeza; luego la base de la nariz y la boca. Se inclinan un poco, como la cabeza.',
             ru: 'Линии пропорций: глаза — посередине головы, ниже основание носа и рот. Они слегка наклонены, как и голова.' },
        draw: [line(...T(140, 490), ...T(470, 415), g()), line(...T(250, 620), ...T(450, 590), g()), line(...T(260, 680), ...T(460, 640), g())] },
      { t: { es: 'El contorno de la cara: la frente bajo el pelo, la mejilla izquierda que baja hasta una barbilla suave, y el lado derecho hasta la oreja.',
             ru: 'Контур лица: лоб под волосами, левая щека, спускающаяся к мягкому подбородку, и правая сторона до уха.' },
        draw: [ln('nacimiento', 1.2, { dur: 1600 }), ln('mejillaL', 2.1, { dur: 1600 }), ln('mandibulaR', 1.7)] },
      { t: { es: 'Las cejas: rectas, gruesas y largas, casi horizontales. La de la derecha es más larga porque está más cerca.',
             ru: 'Брови: прямые, густые и длинные, почти горизонтальные. Правая длиннее, потому что ближе к нам.' },
        draw: [ln('cejaR_a', 1.3), ln('cejaR_b', .8), ln('cejaL_a', 1.3), ln('cejaL_b', .8)] },
      { t: { es: 'El ojo derecho: almendrado, con el párpado superior marcado y el pliegue encima.',
             ru: 'Правый глаз: миндалевидный, с чётким верхним веком и складкой над ним.' },
        draw: [ln('ojoR_sup', 3.4), ln('ojoR_inf', 1), ln('ojoR_pliegue', 1.1), ...lashes('pestR')] },
      { t: { es: 'El ojo izquierdo, más estrecho y un poco más bajo por el giro de la cabeza.',
             ru: 'Левый глаз — уже и чуть ниже из-за поворота головы.' },
        draw: [ln('ojoL_sup', 3.4), ln('ojoL_inf', 1), ...lashes('pestL')] },
      { t: { es: 'Los iris, grandes y claros, tapados arriba por el párpado. Una pupila pequeña y oscura y un brillo blanco: así la mirada está viva.',
             ru: 'Радужки — большие и светлые, сверху прикрытые веком. Маленький тёмный зрачок и белый блик — так взгляд оживает.' },
        draw: [fill(circleD(...D.C.irisR), { color: '#8a7d74', fo: .5, clip: zone('ojoR') }), fill(circleD(...D.C.irisL), { color: '#8a7d74', fo: .5, clip: zone('ojoL') }),
               ring('irisR', 1.6, { clip: zone('ojoR') }), ring('irisL', 1.6, { clip: zone('ojoL') }),
               dot(D.C.pupilaR[0], D.C.pupilaR[1], { r: D.C.pupilaR[2] }), dot(D.C.pupilaL[0], D.C.pupilaL[1], { r: D.C.pupilaL[2] }),
               dot(D.C.brilloR[0], D.C.brilloR[1], { r: D.C.brilloR[2], color: '#fbf8f1' }), dot(D.C.brilloL[0], D.C.brilloL[1], { r: D.C.brilloL[2], color: '#fbf8f1' })] },
      { t: { es: 'La nariz recta: una línea suave desde el ojo, la punta redondeada, la aleta y el orificio.',
             ru: 'Прямой нос: мягкая линия от глаза, округлый кончик, крыло и ноздря.' },
        draw: [ln('narizPuente', 1.2), ln('narizBase', 1.9), ln('aleta', 1.5), ln('fosa', 1.6), ln('surco', 1, { kind: 'hatch' })] },
      { t: { es: 'La boca: labios llenos. Primero el labio superior, después la línea de la boca, que sube hacia la derecha en una sonrisa.',
             ru: 'Рот: полные губы. Сначала верхняя губа, затем линия рта, поднимающаяся вправо в улыбке.' },
        draw: [ln('labioSup', 1.7), ln('boca', 2.2), ln('comisura', 1.4)] },
      { t: { es: 'El labio inferior, más grueso y redondeado.', ru: 'Нижняя губа — полнее и круглее.' },
        draw: [ln('labioInf', 1.7)] },
      { t: { es: 'La oreja asoma entre el pelo, con un pendiente de perla.', ru: 'Ухо выглядывает из-под волос, с жемчужной серёжкой.' },
        draw: [ln('oreja', 1.5), ln('aro', 1.2), ellipse(D.C.aro[0], D.C.aro[1], D.C.aro[2], D.C.aro[3], { width: 1.5 })] },
      { t: { es: 'El cuello y el hombro, que bajan en una curva larga y elegante. Marca la clavícula.',
             ru: 'Шея и плечо спускаются длинной изящной дугой. Наметьте ключицу.' },
        draw: [ln('cuelloL', 1.7), ln('hombroR', 2, { dur: 1600 }), ln('clavicula', 1.2)] },
      { t: { es: 'El borde de la blusa, que cae sobre los hombros, y unos pliegues suaves.',
             ru: 'Край блузы, спущенной на плечи, и несколько мягких складок.' },
        draw: [ln('escote', 1.8, { dur: 1500 }), ln('pliegue1', 1.2), ln('pliegue2', 1.2), ln('pliegue3', 1.2)] },
      { t: { es: 'El pelo de la izquierda cae largo junto a la cara: líneas largas y suaves, con una ligera ondulación, que bajan desde arriba de la cabeza.',
             ru: 'Слева волосы длинно спадают рядом с лицом: длинные мягкие линии с лёгкой волной, идущие от макушки вниз.' },
        draw: flow('L') },
      { t: { es: 'Arriba, unas líneas que salen de la raya y rodean la frente.', ru: 'Наверху — несколько линий от пробора, огибающих лоб.' },
        draw: flow('T', { lag: 60 }) },
      { t: { es: 'A la derecha, el viento: las líneas salen de la cabeza y se abren en abanico hacia la derecha, cada una con su propia curva.',
             ru: 'Справа — ветер: линии выходят от головы и веером расходятся вправо, каждая со своим изгибом.' },
        draw: flow('R') },
      { t: { es: 'Las puntas sueltas que vuelan. Unos pocos trazos cortos bastan: dan movimiento.', ru: 'Свободные развевающиеся кончики. Достаточно нескольких коротких штрихов — они дают движение.' },
        draw: flow('F', { kind: 'hatch', lag: 50 }) },
      { t: { es: 'Borra el encaje. Rellena las cejas con trazos cortos en la dirección del pelo.', ru: 'Сотрите построение. Заполните брови короткими штрихами по направлению волосков.' },
        erase: ['guide'],
        draw: [...shade('cejaR', 2.2, -25, { dark: true, width: .8 }), ...shade('cejaL', 2.2, -30, { dark: true, width: .8 })] },
      { t: { es: 'Un poco de tono, solo en el pelo de la izquierda, junto a la cara: así el rostro parece iluminado.',
             ru: 'Немного тона — только на волосах слева, рядом с лицом: так лицо кажется освещённым.' },
        draw: [...shade('peloL', 4, 84, { light: true })] },
      { t: { es: 'Un tono suave en los labios. ¡Tatiana está lista!', ru: 'Мягкий тон на губах. Татьяна готова!' },
        draw: [fill(zone('labios'), { color: '#9b6b66', fo: .35 })] }
    ]
  });
})();
