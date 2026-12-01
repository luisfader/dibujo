/* Luis Fader Arte — Retrato de Luciana (nivel avanzado).
   Personaje de una novela de Luis Fader. Rasgos calcados de su dibujo (img/luciana.webp). Datos en luciana-data.js. */
(function () {
  const { path, smoothD, polyD, ellipse, line, hatch, fill, dot, circle, circleD } = window.G;
  const D = window.LUCIANA;
  const pts = a => { const o = []; for (let i = 0; i < a.length; i += 2) o.push([a[i], a[i + 1]]); return o; };
  const s = .46, T = (x, y) => [183 + x * s, 6 + y * s];
  const INK = '#2b2220';
  const ln = (k, w = 1.8, o) => path(smoothD(pts(D.L[k])), Object.assign({ width: w, color: INK }, o || {}));
  const g = o => Object.assign({ kind: 'guide' }, o);
  const zone = k => polyD(pts(D.Z[k]));
  const box = k => { const p = pts(D.Z[k]), xs = p.map(q => q[0]), ys = p.map(q => q[1]); return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]; };
  const shade = (k, sp, ang, o) => hatch(box(k), sp, ang, Object.assign({ clip: zone(k) }, o));
  const col = (k, c, fo, minus) => fill(zone(k), { color: c, fo, minus: (minus || []).map(zone) });
  const ring = (k, w, o) => circle(D.C[k][0], D.C[k][1], D.C[k][2], Object.assign({ width: w, color: INK }, o || {}));
  const hair = (k, o) => D.H[k].map(a => path(smoothD(pts(a)), Object.assign({ width: 1.1, color: '#3a2620', dur: 380, lag: 55, tip: false }, o)));
  const SKIN = ['cara', 'cuello', 'hombro', 'topL', 'topR'];

  window.LESSONS.push({
    id: 'luciana', module: 'retrato', level: 'avanzado',
    title: { es: 'Retrato de Luciana', ru: 'Портрет Лусианы' },
    intro: {
      es: 'Luciana, uno de los personajes de mis novelas. Gira la cabeza por encima del hombro y nos mira: el pelo largo y oscuro cae sobre la espalda. Primero dibujaremos las líneas y después el color: piel cálida, pelo castaño, el top violeta y un fondo azul grisáceo. Necesitas un lápiz HB, un rotulador fino y lápices de colores o acuarela.',
      ru: 'Лусиана — одна из героинь моих романов. Она оборачивается через плечо и смотрит на нас; длинные тёмные волосы падают на спину. Сначала нарисуем линии, затем цвет: тёплая кожа, каштановые волосы, фиолетовый топ и серо-голубой фон. Понадобятся карандаш HB, тонкий маркер и цветные карандаши или акварель.'
    },
    reference: 'img/luciana.webp',
    steps: [
      { t: { es: 'El encaje: un óvalo para la cabeza, girada tres cuartos hacia la derecha, y el eje de la cara, un poco inclinado.',
             ru: 'Построение: овал головы, повёрнутой на три четверти вправо, и слегка наклонённая ось лица.' },
        draw: [ellipse(...T(452, 470), 175 * s, 250 * s, g()), path(smoothD([T(470, 220), T(480, 460), T(500, 710)]), g())] },
      { t: { es: 'Las líneas de proporción: los ojos, la base de la nariz y la boca. Suben un poco hacia la derecha.',
             ru: 'Линии пропорций: глаза, основание носа и рот. Они слегка поднимаются вправо.' },
        draw: [line(...T(290, 470), ...T(600, 395), g()), line(...T(440, 555), ...T(600, 525), g()), line(...T(470, 615), ...T(610, 585), g())] },
      { t: { es: 'El contorno de la cara: la mejilla izquierda queda tapada por el pelo; la derecha baja hasta una barbilla redondeada.',
             ru: 'Контур лица: левая щека скрыта волосами, правая спускается к округлому подбородку.' },
        draw: [ln('nacimiento', 1.4), ln('cara', 2.1, { dur: 2000 })] },
      { t: { es: 'Las cejas, gruesas y oscuras, bien arqueadas. Dan fuerza a la mirada.',
             ru: 'Брови — густые и тёмные, с выраженным изгибом. Они придают взгляду силу.' },
        draw: [ln('cejaL', 2), ln('cejaL2', 1.2), ln('cejaR', 2), ln('cejaR2', 1.2)] },
      { t: { es: 'El ojo izquierdo: grande y almendrado, con el párpado superior marcado y el pliegue encima.',
             ru: 'Левый глаз: большой, миндалевидный, с чётким верхним веком и складкой над ним.' },
        draw: [ln('ojoL_sup', 3), ln('ojoL_inf', 1.3), ln('ojoL_pl', 1.1)] },
      { t: { es: 'El ojo derecho, más pequeño por el giro de la cabeza.', ru: 'Правый глаз — меньше из-за поворота головы.' },
        draw: [ln('ojoR_sup', 3), ln('ojoR_inf', 1.3), ln('ojoR_pl', 1.1)] },
      { t: { es: 'Los iris miran de reojo hacia nosotros. Pupila oscura y un brillo blanco.',
             ru: 'Радужки смотрят на нас искоса. Тёмный зрачок и белый блик.' },
        draw: [ring('irisL', 1.5, { clip: zone('ojoL') }), ring('irisR', 1.5, { clip: zone('ojoR') }),
               dot(D.C.pupilaL[0], D.C.pupilaL[1], { r: D.C.pupilaL[2], color: INK }), dot(D.C.pupilaR[0], D.C.pupilaR[1], { r: D.C.pupilaR[2], color: INK }),
               dot(D.C.pupilaL[0] + 2.5, D.C.pupilaL[1] - 2.5, { r: 1.4, color: '#fbf8f1' }), dot(D.C.pupilaR[0] + 2.2, D.C.pupilaR[1] - 2.2, { r: 1.3, color: '#fbf8f1' })] },
      { t: { es: 'La nariz: una línea que baja del entrecejo, la punta redondeada y la base con el orificio.',
             ru: 'Нос: линия от переносицы вниз, округлый кончик и основание с ноздрёй.' },
        draw: [ln('nariz', 1.3), ln('narizBase', 2), ln('fosa', 1.4)] },
      { t: { es: 'La boca: labios llenos, serios. El labio superior, la línea de la boca y el labio inferior.',
             ru: 'Рот: полные, серьёзные губы. Верхняя губа, линия рта и нижняя губа.' },
        draw: [ln('labioSup', 1.7), ln('boca', 2.2), ln('labioInf', 1.7)] },
      { t: { es: 'El cuello y el hombro desnudo: una curva amplia y redonda en primer plano.',
             ru: 'Шея и обнажённое плечо: широкая округлая дуга на переднем плане.' },
        draw: [ln('cuello', 1.5), ln('hombro', 2.2, { dur: 1800 })] },
      { t: { es: 'Los tirantes del top violeta.', ru: 'Бретели фиолетового топа.' },
        draw: [ln('tirante', 1.8), ln('tirante2', 1.8)] },
      { t: { es: 'La silueta del pelo: rodea la cabeza y cae largo por los dos lados.', ru: 'Силуэт волос: огибает голову и длинно спадает по обе стороны.' },
        draw: [ln('peloTop', 2.2, { dur: 2600 }), ln('peloIzq', 2.2, { dur: 1800 })] },
      { t: { es: 'El gran mechón que cae por delante y cruza el hombro en diagonal.', ru: 'Большая прядь спадает спереди и пересекает плечо по диагонали.' },
        draw: [ln('mechon', 2, { dur: 1800 }), ln('mechon2', 1.8, { dur: 1600 })] },
      { t: { es: 'Los mechones de arriba y de la izquierda: líneas largas que siguen la caída del pelo.',
             ru: 'Пряди сверху и слева: длинные линии по направлению волос.' },
        draw: [...hair('top', { lag: 80 }), ...hair('izq'), ...hair('der', { lag: 80 })] },
      { t: { es: 'Los mechones del pelo que cruza el hombro, y unas puntas sueltas a la derecha.',
             ru: 'Пряди волос, пересекающих плечо, и несколько выбившихся кончиков справа.' },
        draw: [...hair('frente'), ...hair('sueltos', { width: .9, lag: 60 })] },
      { t: { es: 'Borra el encaje. El color de la piel: un tono claro y cálido en la cara, el cuello y el hombro.',
             ru: 'Сотрите построение. Цвет кожи: светлый тёплый тон на лице, шее и плече.' },
        erase: ['guide'],
        draw: [col('cara', '#f2dcae', .9), col('cuello', '#efc58e', .9, ['cara']), col('hombro', '#f2d3a0', .9, ['cara', 'cuello'])] },
      { t: { es: 'La sombra cálida: rayado naranja en el lado izquierdo de la cara, en el cuello y en el hombro, como en el original.',
             ru: 'Тёплая тень: оранжевая штриховка на левой стороне лица, на шее и на плече, как в оригинале.' },
        draw: [...shade('sombraCara', 3.2, 60, { color: '#d9762e', width: 1 }), ...shade('cuello', 3.2, 55, { color: '#d9762e', width: 1 }),
               ...shade('hombro', 4, 70, { color: '#d9762e', width: 1, light: true })] },
      { t: { es: 'El pelo, castaño muy oscuro con reflejos rojizos.', ru: 'Волосы — очень тёмные каштановые с рыжеватыми отблесками.' },
        draw: [col('pelo', '#4a2a26', .85, SKIN), ...shade('pelo', 6, 82, { color: '#9c3b2c', width: 1, minus: SKIN.map(zone) })] },
      { t: { es: 'El top, violeta intenso.', ru: 'Топ — насыщенно-фиолетовый.' },
        draw: [col('topL', '#4f4aa5', .9), col('topR', '#4f4aa5', .9)] },
      { t: { es: 'Los labios en rosa violáceo, los ojos con un iris gris azulado y las cejas oscuras.',
             ru: 'Губы — лилово-розовые, радужки — серо-голубые, брови — тёмные.' },
        draw: [col('labios', '#b2627a', .75), fill(circleD(...D.C.irisL), { color: '#7d8597', fo: .6, clip: zone('ojoL') }),
               fill(circleD(...D.C.irisR), { color: '#7d8597', fo: .6, clip: zone('ojoR') }), col('cejaL', '#3a2620', .9), col('cejaR', '#3a2620', .9)] },
      { t: { es: 'El fondo: una aguada azul y gris, suave, sin tocar la figura. ¡Luciana está lista!',
             ru: 'Фон: мягкая сине-серая заливка, не заходя на фигуру. Лусиана готова!' },
        draw: [col('marco', '#8fa0bf', .35, ['pelo', ...SKIN])] }
    ]
  });
})();
