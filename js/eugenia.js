/* Luis Fader Arte — Retrato de Eugenia (nivel avanzado), versión lineal.
   Personaje de una novela de Luis Fader. Rasgos calcados de su dibujo (img/eugenia.webp). Datos en eugenia-data.js. */
(function () {
  const { path, smoothD, polyD, ellipse, line, hatch, dot, circle } = window.G;
  const D = window.EUGENIA;
  const pts = a => { const o = []; for (let i = 0; i < a.length; i += 2) o.push([a[i], a[i + 1]]); return o; };
  const s = .66, T = (x, y) => [187 + x * s, 7 + y * s];
  const ln = (k, w = 1.8, o) => path(smoothD(pts(D.L[k])), Object.assign({ width: w }, o || {}));
  const g = o => Object.assign({ kind: 'guide' }, o);
  const zone = k => polyD(pts(D.Z[k]));
  const box = k => { const p = pts(D.Z[k]), xs = p.map(q => q[0]), ys = p.map(q => q[1]); return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]; };
  const shade = (k, sp, ang, o) => hatch(box(k), sp, ang, Object.assign({ clip: zone(k) }, o));
  const ring = (k, w, o) => circle(D.C[k][0], D.C[k][1], D.C[k][2], Object.assign({ width: w }, o || {}));
  const hair = (k, o) => D.H[k].map(a => path(smoothD(pts(a)), Object.assign({ width: 1.1, kind: 'hatch', dark: true, dur: 380, lag: 55, tip: false }, o)));
  const pl = (k, w, o) => path(polyD(pts(D.L[k]), false), Object.assign({ width: w }, o || {}));
  const leaf = (k, w = 1.2, o) => pl(k, w, Object.assign({ color: '#9a9488' }, o));

  window.LESSONS.push({
    id: 'eugenia', module: 'retrato', level: 'avanzado',
    title: { es: 'Retrato de Eugenia', ru: 'Портрет Евгении' },
    intro: {
      es: 'Eugenia, uno de los personajes de mis novelas, en versión lineal. Mira de reojo por encima del hombro, con una media melena oscura con flequillo, un pendiente largo y hojas de otoño alrededor. Necesitas un lápiz HB para el encaje y un rotulador fino negro.',
      ru: 'Евгения — одна из героинь моих романов, в линейном варианте. Она смотрит искоса через плечо: тёмное каре с чёлкой, длинная серьга и осенние листья вокруг. Понадобятся карандаш HB для построения и тонкий чёрный маркер.'
    },
    reference: 'img/eugenia.webp',
    steps: [
      { t: { es: 'El encaje: un óvalo para la cabeza, girada tres cuartos hacia la izquierda, y el eje de la cara.',
             ru: 'Построение: овал головы, повёрнутой на три четверти влево, и ось лица.' },
        draw: [ellipse(...T(320, 400), 175 * s, 230 * s, g()), path(smoothD([T(270, 200), T(230, 420), T(250, 610)]), g())] },
      { t: { es: 'Las líneas de proporción: el ojo, la base de la nariz y la boca. Como la cabeza está inclinada, bajan un poco hacia la izquierda.',
             ru: 'Линии пропорций: глаз, основание носа и рот. Голова наклонена, поэтому они немного опускаются влево.' },
        draw: [line(...T(160, 360), ...T(460, 330), g()), line(...T(160, 460), ...T(420, 440), g()), line(...T(160, 505), ...T(420, 490), g())] },
      { t: { es: 'La barbilla y la mejilla derecha: una curva amplia que sube hasta la oreja.',
             ru: 'Подбородок и правая щека: широкая дуга, поднимающаяся к уху.' },
        draw: [ln('barbilla', 2.1, { dur: 1800 })] },
      { t: { es: 'La ceja: gruesa y casi recta, con un pequeño arco al final.', ru: 'Бровь: густая, почти прямая, с небольшим изгибом в конце.' },
        draw: [ln('ceja', 2.2), ln('ceja2', 1.2)] },
      { t: { es: 'El ojo: almendrado, con el párpado superior marcado y el pliegue encima. El otro ojo queda escondido detrás de la hoja.',
             ru: 'Глаз: миндалевидный, с чётким верхним веком и складкой над ним. Второй глаз скрыт за листом.' },
        draw: [ln('ojo_sup', 3), ln('ojo_inf', 1.3), ln('ojo_pl', 1.1)] },
      { t: { es: 'El iris mira hacia la izquierda, de reojo. La pupila oscura y un pequeño brillo.',
             ru: 'Радужка смотрит влево, искоса. Тёмный зрачок и маленький блик.' },
        draw: [ring('iris', 1.5, { clip: zone('ojo') }), dot(D.C.pupila[0], D.C.pupila[1], { r: D.C.pupila[2] }), dot(D.C.pupila[0] + 2.4, D.C.pupila[1] - 2.4, { r: 1.4, color: '#fbf8f1' })] },
      { t: { es: 'La nariz de perfil: una línea que baja y una punta redondeada, con la aleta y el orificio.',
             ru: 'Нос в профиль: линия вниз и округлый кончик с крылом и ноздрёй.' },
        draw: [ln('nariz', 1.3), ln('narizBase', 2), ln('fosa', 1.4)] },
      { t: { es: 'La boca: labios llenos con una sonrisa misteriosa. Y un lunar en la mejilla.',
             ru: 'Рот: полные губы с загадочной улыбкой. И родинка на щеке.' },
        draw: [ln('labioSup', 1.8), ln('boca', 2.2), ln('labioInf', 1.8), dot(D.C.lunar[0], D.C.lunar[1], { r: D.C.lunar[2] })] },
      { t: { es: 'La oreja asoma entre el pelo.', ru: 'Ухо выглядывает из-под волос.' },
        draw: [ln('oreja', 1.6)] },
      { t: { es: 'El pendiente largo: un rombo y debajo un aro grande con una piedra en el centro.',
             ru: 'Длинная серьга: ромб, а под ним большое кольцо с камнем в центре.' },
        draw: [ln('gancho', 1.3), ln('rombo', 1.5), ring('aro', 1.6), ring('piedra', 1.3)] },
      { t: { es: 'El cuello y el borde de la blusa, con el escote en pico en la espalda.', ru: 'Шея и край блузки с V-образным вырезом на спине.' },
        draw: [ln('cuelloL', 1.6), ln('cuelloR', 1.6), ln('top', 2, { dur: 1600 }), ln('escote', 1.8)] },
      { t: { es: 'La silueta del pelo: una media melena redonda que rodea toda la cabeza.', ru: 'Силуэт волос: округлое каре, обрамляющее голову.' },
        draw: [ln('peloSil', 2.3, { dur: 3000 }), ln('peloBaseL', 1.8)] },
      { t: { es: 'El flequillo cae sobre la frente y se abre hacia la oreja. Después, el borde del pelo junto a la cara.',
             ru: 'Чёлка падает на лоб и расходится к уху. Затем край волос у лица.' },
        draw: [ln('flequillo', 1.9, { dur: 1400 }), ln('peloInR', 1.9, { dur: 1400 }), ln('peloInL', 1.7)] },
      { t: { es: 'Los mechones del flequillo: líneas finas que bajan desde la coronilla.', ru: 'Пряди чёлки: тонкие линии от макушки вниз.' },
        draw: hair('fleq', { lag: 60 }) },
      { t: { es: 'Los mechones de los lados: siguen la curva de la melena y se curvan hacia dentro en las puntas.',
             ru: 'Пряди по бокам повторяют изгиб каре и загибаются внутрь на концах.' },
        draw: [...hair('der'), ...hair('izq')] },
      { t: { es: 'La hoja grande que cae sobre la frente: el borde dentado y las nervaduras.', ru: 'Большой лист, падающий на лоб: зубчатый край и прожилки.' },
        draw: [pl('hoja', 1.6, { dur: 1600 }), ln('hojaVena', 1.1), ln('hojaVena2', 1), ln('hojaVena3', 1)] },
      { t: { es: 'Unas hojas de otoño en el fondo, con línea más clara para que no compitan con Eugenia.',
             ru: 'Несколько осенних листьев на фоне — более светлой линией, чтобы не спорили с Евгенией.' },
        draw: [leaf('hojaF1'), leaf('hojaF2'), leaf('hojaF3'), leaf('hojaF4')] },
      { t: { es: 'Borra el encaje. Un rayado suave en el pelo, más oscuro en el lado de la sombra, y en la blusa. ¡Eugenia está lista!',
             ru: 'Сотрите построение. Лёгкая штриховка на волосах — темнее с теневой стороны — и на блузке. Евгения готова!' },
        erase: ['guide'],
        draw: [...shade('peloR', 4.2, 78, { light: true }), ...shade('peloL', 4.2, 100, { light: true }), ...shade('top', 4.5, 30, { light: true })] }
    ]
  });
})();
