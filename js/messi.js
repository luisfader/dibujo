/* Luis Fader Arte — Messi, retrato lineal (nivel avanzado).
   Los trazos son los del boceto original de Luis Fader (img/messi.webp). Datos en messi-data.js. */
(function () {
  const { path, smoothD, polyD, fill } = window.G;
  const D = window.MESSI;
  const pts = a => { const o = []; for (let i = 0; i < a.length; i += 2) o.push([a[i], a[i + 1]]); return o; };
  const zone = (k, dur, lag) => [
    ...(D.G[k] || []).map(a => path(smoothD(pts(a.slice(1))), { width: a[0], dur, lag, tip: false })),
    ...(D.F[k] || []).map(a => fill(polyD(pts(a))))
  ];

  window.LESSONS.push({
    id: 'messi', module: 'retrato', level: 'avanzado',
    title: { es: 'Messi, retrato lineal', ru: 'Месси: линейный портрет' },
    intro: {
      es: 'Un retrato de Lionel Messi con la camiseta de Argentina, a partir de mi boceto de 2017. Es un dibujo de trazo rápido y suelto: líneas enérgicas que se cruzan y rayado en diagonal. Usa un rotulador negro y no busques líneas perfectas: aquí importa la energía del trazo.',
      ru: 'Портрет Лионеля Месси в футболке сборной Аргентины по моему наброску 2017 года. Это быстрый, свободный рисунок: энергичные пересекающиеся линии и диагональная штриховка. Возьмите чёрный маркер и не стремитесь к идеальным линиям — здесь важна энергия штриха.'
    },
    reference: 'img/messi.webp',
    steps: [
      { t: { es: 'Los rasgos de la cara: cejas gruesas y bajas, los ojos mirando a la derecha, la nariz larga, la boca y el perfil.',
             ru: 'Черты лица: густые низкие брови, глаза, смотрящие вправо, длинный нос, рот и профиль.' },
        draw: zone('cara', 520, 260) },
      { t: { es: 'La oreja, a la altura de los ojos y la nariz, medio tapada por el pelo.',
             ru: 'Ухо на уровне глаз и носа, наполовину закрытое волосами.' },
        draw: zone('oreja', 300, 120) },
      { t: { es: 'El pelo: trazos largos y rápidos que van de la frente hacia atrás y rodean la cabeza. Arriba a la derecha, unos mechones sueltos.',
             ru: 'Волосы: длинные быстрые штрихи ото лба назад, огибающие голову. Справа вверху — несколько выбившихся прядей.' },
        draw: zone('pelo', 380, 60) },
      { t: { es: 'La barba y la mandíbula: trazos cortos en diagonal, más juntos en el contorno de la cara.',
             ru: 'Борода и челюсть: короткие диагональные штрихи, гуще по контуру лица.' },
        draw: zone('barba', 320, 45) },
      { t: { es: 'El cuello y el cuello redondo de la camiseta, con su ribete grueso y oscuro.',
             ru: 'Шея и круглый вырез футболки с толстой тёмной окантовкой.' },
        draw: zone('cuello', 420, 80) },
      { t: { es: 'El lado izquierdo: el hombro, la manga y el rayado diagonal que marca las franjas y la sombra.',
             ru: 'Левая сторона: плечо, рукав и диагональная штриховка, которая обозначает полосы и тень.' },
        draw: zone('izq', 300, 30) },
      { t: { es: 'El centro de la camiseta: las rayas verticales y el número 10.',
             ru: 'Середина футболки: вертикальные полосы и номер 10.' },
        draw: [...zone('centro', 380, 60), ...zone('numero', 400, 160)] },
      { t: { es: 'El lado derecho: el hombro, el brazo y el rayado de la franja.',
             ru: 'Правая сторона: плечо, рука и штриховка полосы.' },
        draw: zone('der', 300, 30) },
      { t: { es: 'El brazalete de capitán: un rectángulo oscuro en el brazo, relleno con trazos apretados.',
             ru: 'Капитанская повязка: тёмный прямоугольник на руке, заполненный плотными штрихами.' },
        draw: zone('brazalete', 260, 50) },
      { t: { es: 'Firma tu dibujo y compáralo con el boceto original.',
             ru: 'Подпишите рисунок и сравните его с исходным наброском.' },
        draw: zone('firma', 200, 60) }
    ]
  });
})();
