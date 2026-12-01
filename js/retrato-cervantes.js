/* Luis Fader Arte — Retrato de Miguel de Cervantes (nivel avanzado).
   Las líneas salen del dibujo original de Luis Fader (img/retrato-cervantes.webp).
   Datos en retrato-cervantes-data.js. */
(function () {
  const { path, smoothD, line, ellipse, fill, polyD } = window.G;
  const D = window.RETRATO_CERVANTES;
  const pts = a => { const o = []; for (let i = 0; i < a.length; i += 2) o.push([a[i], a[i + 1]]); return o; };
  const s = 580 / 1790, T = (x, y) => [154 + (x - 90) * s, 10 + (y - 220) * s];
  const guide = (a, b) => line(...T(...a), ...T(...b), { kind: 'guide' });
  const oval = (cx, cy, rx, ry) => ellipse(...T(cx, cy), rx * s, ry * s, { kind: 'guide' });
  const group = (k, o) => (D.G[k] || []).map(a => path(smoothD(pts(a.slice(1))), Object.assign({ width: a[0] }, o)));
  const fast = (k, dur, lag) => group(k, { dur, lag, tip: false });
  const mass = k => (D.M[k] || []).map(a => fill(polyD(pts(a))));

  window.LESSONS.push({
    id: 'cervantes',
    module: 'retrato',
    level: 'avanzado',
    title: { es: 'Retrato de Miguel de Cervantes', ru: 'Портрет Мигеля де Сервантеса' },
    intro: {
      es: 'Vamos a dibujar a Miguel de Cervantes, el autor del Quijote, con su gola de pliegues, su bigote y su barba en punta. Usa un rotulador o un bolígrafo negro y un lápiz para el encaje. Avanza despacio: primero la estructura, después los detalles y al final las sombras.',
      ru: 'Нарисуем Мигеля де Сервантеса, автора «Дон Кихота», — с плиссированным воротником-фрезой, усами и острой бородкой. Понадобятся чёрный маркер или ручка и карандаш для построения. Двигайтесь не спеша: сначала конструкция, потом детали и в конце тени.'
    },
    reference: 'img/retrato-cervantes.webp',
    steps: [
      { t: { es: 'El encaje, con lápiz suave: un óvalo grande para el cráneo, un eje inclinado (la cabeza mira hacia nuestra izquierda) y las líneas de los ojos, la base de la nariz y la boca. Debajo, una elipse ancha para la gola.',
             ru: 'Построение лёгким карандашом: большой овал для черепа, наклонная ось (голова повёрнута влево от нас) и линии глаз, основания носа и рта. Ниже — широкий эллипс для воротника.' },
        draw: [oval(845, 640, 390, 420), guide([900, 240], [610, 1400]), guide([455, 795], [925, 818]), guide([515, 1035], [725, 1028]),
               guide([495, 1120], [845, 1108]), oval(790, 1240, 560, 420)] },
      { t: { es: 'El contorno de la cabeza: la gran curva del cráneo calvo, la frente y la mejilla izquierda, que baja hasta la barba. La línea es firme y continua.',
             ru: 'Контур головы: большая дуга лысого черепа, лоб и левая щека, которая спускается к бороде. Линия уверенная и непрерывная.' },
        draw: group('cabeza', { dur: 1400 }) },
      { t: { es: 'Los ojos y las cejas. Las cejas son gruesas y casi rectas. Los ojos miran hacia un lado: dibuja los párpados y rellena las pupilas oscuras, dejando un pequeño brillo.',
             ru: 'Глаза и брови. Брови густые и почти прямые. Глаза смотрят в сторону: нарисуйте веки и закрасьте тёмные зрачки, оставив маленький блик.' },
        draw: [...D.F.map(f => fill(polyD(pts(f)))), ...group('ojos', { dur: 500 })] },
      { t: { es: 'La nariz larga y recta, con la punta un poco caída, y las arrugas de la frente: líneas horizontales que siguen la curva del cráneo.',
             ru: 'Длинный прямой нос с чуть опущенным кончиком и морщины на лбу — горизонтальные линии, повторяющие изгиб черепа.' },
        draw: group('nariz', { dur: 600 }) },
      { t: { es: 'La oreja, a la derecha, a la altura de los ojos y la nariz. Marca su borde y oscurece el hueco interior.',
             ru: 'Ухо справа, на уровне глаз и носа. Обведите его край и затемните внутреннюю часть.' },
        draw: fast('oreja', 260, 70) },
      { t: { es: 'El bigote: dos alas que salen de debajo de la nariz y se curvan hacia arriba en las puntas. Rellénalo con trazos que siguen la dirección del pelo hasta que quede casi negro.',
             ru: 'Усы: два крыла выходят из-под носа и загибаются кончиками вверх. Заполните их штрихами по направлению волос, пока они не станут почти чёрными.' },
        draw: [...fast('bigote', 300, 60), ...mass('bigote')] },
      { t: { es: 'La barba termina en punta. Dibújala con trazos ondulados que bajan desde el labio y las mejillas, más juntos cerca del contorno.',
             ru: 'Борода заканчивается острым клином. Рисуйте её волнистыми штрихами, спускающимися от губы и щёк, — гуще у контура.' },
        draw: fast('barba', 260, 30) },
      { t: { es: 'El pelo, corto y oscuro, solo en la parte de atrás y arriba: muchos trazos cortos hacia atrás, tan densos arriba y en la nuca que forman una mancha negra.',
             ru: 'Волосы — короткие и тёмные, только сзади и сверху: много коротких штрихов назад — сверху и на затылке так плотно, что получается чёрное пятно.' },
        draw: [...fast('pelo', 240, 22), ...mass('pelo')] },
      { t: { es: 'La gola: sobre la elipse, dibuja las grandes ondas de tela que rodean el cuello, como un acordeón visto desde delante. Las líneas salen del cuello hacia fuera.',
             ru: 'Воротник-фреза: по эллипсу нарисуйте большие волны ткани вокруг шеи — как гармошку, если смотреть спереди. Линии расходятся от шеи наружу.' },
        draw: group('gola', { dur: 700 }) },
      { t: { es: 'Abajo, la gola termina en rollos redondeados: una fila de óvalos que se tapan un poco unos a otros.',
             ru: 'Внизу воротник заканчивается округлыми валиками — рядом овалов, которые немного перекрывают друг друга.' },
        draw: group('gola_rollos', { dur: 500, lag: 260 }) },
      { t: { es: 'Las sombras de la gola: rayado curvo dentro de cada rollo y pequeñas líneas en los pliegues. Así la tela gana volumen.',
             ru: 'Тени на воротнике: изогнутая штриховка внутри каждого валика и короткие линии в складках. Так ткань получает объём.' },
        draw: fast('gola_sombra', 220, 18) },
      { t: { es: 'Los hombros y el jubón: dos líneas inclinadas para los hombros y una fila de botones en el centro.',
             ru: 'Плечи и камзол: две наклонные линии для плеч и ряд пуговиц посередине.' },
        draw: [...group('traje', { dur: 800 }), ...fast('botones', 220, 90)] },
      { t: { es: 'El jubón es oscuro: rayado diagonal, largo y suelto, que se cruza en algunas zonas. No hace falta llegar a los bordes: el dibujo respira.',
             ru: 'Камзол тёмный: длинная свободная диагональная штриховка, кое-где перекрёстная. Не обязательно доводить до краёв — рисунок дышит.' },
        draw: fast('rayado', 260, 14) },
      { t: { es: 'Borra el encaje y firma tu dibujo. ¡El retrato de Cervantes está terminado!',
             ru: 'Сотрите построение и подпишите рисунок. Портрет Сервантеса готов!' },
        erase: ['guide'], draw: group('firma', { dur: 300, lag: 120, tip: false }) }
    ]
  });
})();
