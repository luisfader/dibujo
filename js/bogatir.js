/* Luis Fader Arte — El bogatir (nivel avanzado).
   Los trazos son los del dibujo digital de Luis Fader (2017) (img/bogatir.webp). Datos en bogatir-data.js. */
(function () {
  const { path, smoothD, polyD, fill, ellipse, line } = window.G;
  const D = window.BOGATIR;
  const pts = a => { const o = []; for (let i = 0; i < a.length; i += 2) o.push([a[i], a[i + 1]]); return o; };
  const s = .465, T = (x, y) => [34 + x * s * 2, 2 + y * s * 2];   // coordenadas del dibujo original (788×645)
  const g = o => Object.assign({ kind: 'guide' }, o);
  const part = (k, dur, lag, o) => [
    ...(D.G[k] || []).map(a => path(smoothD(pts(a.slice(1))), Object.assign({ width: a[0], dur, lag, tip: false }, o))),
    ...(o && o.kind === 'hatch' ? [] : (D.F[k] || []).map(a => fill(polyD(pts(a)))))
  ];

  window.LESSONS.push({
    id: 'bogatir', module: 'retrato', level: 'avanzado',
    title: { es: 'El bogatir', ru: 'Богатырь' },
    intro: {
      es: 'Un bogatir, el héroe de las leyendas rusas, mira a lo lejos con la mano sobre los ojos. Es un dibujo de trazo rápido y expresivo: primero construiremos las formas grandes y después iremos parte por parte, de la cabeza al escudo. Necesitas un lápiz para el encaje y un rotulador negro.',
      ru: 'Богатырь — герой русских былин — вглядывается вдаль, приложив ладонь ко лбу. Это рисунок быстрым выразительным штрихом: сначала построим крупные формы, а потом пойдём по частям — от головы к щиту. Понадобятся карандаш для построения и чёрный маркер.'
    },
    reference: 'img/bogatir.webp',
    steps: [
      { t: { es: 'El encaje de la cabeza: un óvalo para la cara y, encima, la cúpula del casco, que termina en punta.',
             ru: 'Построение головы: овал для лица, а над ним — купол шлема, заканчивающийся острием.' },
        draw: [ellipse(...T(405, 285), 75 * s * 2, 95 * s * 2, g()), path(smoothD([T(355, 200), T(380, 125), T(440, 95), T(500, 120), T(520, 210)]), g())] },
      { t: { es: 'El brazo levantado es como una L tumbada: el antebrazo horizontal sobre los ojos y el brazo que baja hasta el hombro.',
             ru: 'Поднятая рука похожа на лежащую букву «Г»: предплечье горизонтально над глазами, а плечо опускается вниз.' },
        draw: [path(smoothD([T(380, 185), T(250, 170), T(150, 210), T(60, 270), T(80, 360), T(170, 420)]), g())] },
      { t: { es: 'El cuerpo es una masa ancha y redondeada; a la derecha, el escudo es una forma alargada en punta.',
             ru: 'Туловище — широкая округлая масса; справа щит — вытянутая заострённая форма.' },
        draw: [path(smoothD([T(200, 430), T(250, 600), T(450, 620), T(620, 560), T(560, 360)]), g()),
               path(smoothD([T(600, 345), T(640, 360), T(710, 480), T(745, 600), T(720, 640)]), g())] },
      { t: { es: 'El casco: la cúpula con su punta, la banda con los adornos en forma de rombo y el brillo del metal con unos trazos.',
             ru: 'Шлем: купол с острием, обод с ромбовидными украшениями и блеск металла несколькими штрихами.' },
        draw: part('casco', 420, 110) },
      { t: { es: 'La cara: las cejas fruncidas, los ojos que miran a lo lejos, la nariz y el bigote. Es la parte más importante: hazla con calma.',
             ru: 'Лицо: нахмуренные брови, глаза, вглядывающиеся вдаль, нос и усы. Это самая важная часть — рисуйте не спеша.' },
        draw: part('cara', 300, 70) },
      { t: { es: 'La barba: espesa y ondulada, con muchos trazos que bajan desde el bigote y las mejillas.',
             ru: 'Борода: густая и волнистая, много штрихов, спускающихся от усов и щёк.' },
        draw: part('barba', 220, 22) },
      { t: { es: 'La mano con el guantelete de metal, apoyada sobre la frente para tapar el sol. Marca los dedos y las placas.',
             ru: 'Кисть в железной перчатке у лба, прикрывающая глаза от солнца. Наметьте пальцы и пластины.' },
        draw: part('guante', 280, 45) },
      { t: { es: 'El brazo: el contorno de la manga con la protección del codo.',
             ru: 'Рука: контур рукава с налокотником.' },
        draw: part('brazo', 700, 260) },
      { t: { es: 'El cuerpo: los hombros anchos y el borde de la cota de malla.',
             ru: 'Туловище: широкие плечи и край кольчуги.' },
        draw: part('cuerpo', 700, 240) },
      { t: { es: 'El escudo: el borde con su remate y los clavos. Por la izquierda asoma la punta.',
             ru: 'Щит: край с окантовкой и заклёпками. Слева выглядывает острие.' },
        draw: part('escudo', 300, 40) },
      { t: { es: 'Borra el encaje. Las sombras y la textura de la cota de malla: trazos rápidos en diagonal en el brazo y el cuerpo. ¡El bogatir está listo!',
             ru: 'Сотрите построение. Тени и фактура кольчуги: быстрые диагональные штрихи на руке и туловище. Богатырь готов!' },
        erase: ['guide'], draw: part('sombra', 180, 10, { kind: 'hatch' }) },
    ]
  });
})();
