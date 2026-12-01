/* Luis Fader Arte — Retrato de Tatiana (nivel avanzado).
   Personaje de la novela de Luis Fader. Las líneas son las de su dibujo (img/tatiana.webp).
   Datos en tatiana-data.js. */
(function () {
  const { path, smoothD, polyD, ellipse, line, fill } = window.G;
  const D = window.TATIANA;
  const pts = a => { const o = []; for (let i = 0; i < a.length; i += 2) o.push([a[i], a[i + 1]]); return o; };
  const s = .4149, T = (x, y) => [166 + x * s, 10 + y * s];
  const g = o => Object.assign({ kind: 'guide' }, o);
  const lines = (k, o) => (D.G[k] || []).map(a => path(smoothD(pts(a.slice(1))), Object.assign({ width: a[0], tip: false }, o)));
  // las formas pequeñas (ojos, cejas…) se dibujan con su forma exacta
  const shape = k => [fill(D.F[k].map(c => polyD(pts(c))).join(' '))];

  window.LESSONS.push({
    id: 'tatiana', module: 'retrato', level: 'avanzado',
    title: { es: 'Retrato de Tatiana', ru: 'Портрет Татьяны' },
    intro: {
      es: 'Tatiana, uno de los personajes de mi novela: un retrato lineal en tres cuartos, con el pelo largo movido por el viento y una sonrisa suave. Lo importante son sus rasgos: los ojos claros y abiertos, las cejas rectas, la nariz recta y los labios llenos. Necesitas un lápiz HB para el encaje y un rotulador fino negro.',
      ru: 'Татьяна — одна из героинь моего романа: линейный портрет в три четверти, длинные волосы, развевающиеся на ветру, и лёгкая улыбка. Главное — черты лица: светлые открытые глаза, прямые брови, прямой нос и полные губы. Понадобятся карандаш HB для построения и тонкий чёрный маркер.'
    },
    reference: 'img/tatiana.webp',
    steps: [
      { t: { es: 'El encaje: un óvalo para la cabeza, un poco inclinado, y el eje de la cara. La cabeza está girada tres cuartos hacia nuestra izquierda.',
             ru: 'Построение: овал головы, слегка наклонённый, и ось лица. Голова повёрнута на три четверти влево от нас.' },
        draw: [ellipse(...T(430, 560), 300 * s, 360 * s, g()), path(smoothD([T(360, 270), T(330, 560), T(390, 880)]), g())] },
      { t: { es: 'Las líneas de proporción: los ojos en la mitad de la cabeza, después la base de la nariz y la boca. Se inclinan un poco, igual que la cabeza.',
             ru: 'Линии пропорций: глаза — посередине головы, ниже основание носа и рот. Они слегка наклонены, как и голова.' },
        draw: [line(...T(150, 545), ...T(510, 455), g()), line(...T(290, 670), ...T(470, 640), g()), line(...T(290, 735), ...T(480, 700), g())] },
      { t: { es: 'El óvalo de la cara: la mejilla izquierda baja en una curva suave hasta la barbilla y sube por la derecha hacia la oreja.',
             ru: 'Овал лица: левая щека плавной дугой спускается к подбородку и поднимается справа к уху.' },
        draw: lines('cara', { dur: 1800 }) },
      { t: { es: 'Las cejas: rectas y largas, más gruesas al principio. Dibújalas con trazos cortos en la dirección del pelo.',
             ru: 'Брови: прямые и длинные, толще у начала. Рисуйте их короткими штрихами по направлению волосков.' },
        draw: shape('cejas') },
      { t: { es: 'El ojo derecho: almendrado, con el párpado superior marcado y el pliegue encima. El iris grande, la pupila y un pequeño brillo blanco.',
             ru: 'Правый глаз: миндалевидный, с чётким верхним веком и складкой над ним. Большая радужка, зрачок и маленький белый блик.' },
        draw: shape('ojoR') },
      { t: { es: 'El ojo izquierdo, un poco más bajo y más estrecho por el giro de la cabeza, con sus pestañas.',
             ru: 'Левый глаз — чуть ниже и уже из-за поворота головы, с ресницами.' },
        draw: shape('ojoL') },
      { t: { es: 'La nariz recta: una línea suave desde el ojo hasta la punta redondeada, el orificio y la aleta.',
             ru: 'Прямой нос: мягкая линия от глаза до округлого кончика, ноздря и крыло.' },
        draw: shape('nariz') },
      { t: { es: 'La boca: labios llenos y una sonrisa que sube hacia la derecha. Marca bien las comisuras.',
             ru: 'Рот: полные губы и улыбка, поднимающаяся вправо. Чётко обозначьте уголки рта.' },
        draw: shape('boca') },
      { t: { es: 'La oreja asoma entre el pelo, con un pendiente en forma de gota.',
             ru: 'Ухо выглядывает из-под волос, с серьгой-каплей.' },
        draw: shape('oreja') },
      { t: { es: 'El cuello y el hombro bajan en una curva larga y elegante.',
             ru: 'Шея и плечо спускаются длинной изящной дугой.' },
        draw: lines('cuello', { dur: 1200, lag: 600 }) },
      { t: { es: 'El borde de la blusa, ondulado, y unos pliegues que caen.',
             ru: 'Волнистый край блузы и несколько ниспадающих складок.' },
        draw: lines('blusa', { dur: 900, lag: 350 }) },
      { t: { es: 'El pelo empieza en la raya: unas curvas que salen hacia atrás y rodean la frente.',
             ru: 'Волосы начинаются от пробора: дуги, идущие назад и огибающие лоб.' },
        draw: lines('pelo_raya', { dur: 800, lag: 260 }) },
      { t: { es: 'A la izquierda el pelo cae largo, en ondas suaves, hasta abajo. Cada mechón es una curva en forma de S.',
             ru: 'Слева волосы падают длинными мягкими волнами вниз. Каждая прядь — S-образная кривая.' },
        draw: lines('pelo_izq', { dur: 900, lag: 260 }) },
      { t: { es: 'A la derecha, el viento: ondas largas que se abren hacia la derecha y terminan en puntas curvadas.',
             ru: 'Справа — ветер: длинные волны расходятся вправо и заканчиваются загнутыми кончиками.' },
        draw: lines('pelo_der', { dur: 900, lag: 300 }) },
      { t: { es: 'Borra el encaje con cuidado y repasa las líneas que hayan quedado débiles. ¡Tatiana está lista!',
             ru: 'Аккуратно сотрите построение и обведите линии, которые получились слабыми. Татьяна готова!' },
        erase: ['guide'], draw: [] }
    ]
  });
})();
