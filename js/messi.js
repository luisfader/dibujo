/* Luis Fader Arte — Messi, retrato lineal (nivel avanzado).
   Versión en línea limpia del boceto de Luis Fader (img/messi.webp). Datos en messi-data.js. */
(function () {
  const { path, smoothD, polyD, circle, ellipse, fill, hatch, dot } = window.G;
  const D = window.MESSI;
  const pts = a => { const o = []; for (let i = 0; i < a.length; i += 2) o.push([a[i], a[i + 1]]); return o; };
  const ln = (k, w, o) => path(smoothD(pts(D.F[k])), Object.assign({ width: w }, o || {}));
  const zone = k => polyD(pts(D.Z[k]));
  const tex = (k, o) => D[k].map(a => path(smoothD(pts(a)), Object.assign({ kind: 'hatch', width: 1, dur: 200, lag: 30, tip: false }, o)));
  const box = a => { const p = pts(a), xs = p.map(q => q[0]), ys = p.map(q => q[1]); return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]; };
  const shade = (k, sp, ang, o) => hatch(box(D.Z[k]), sp, ang, Object.assign({ clip: zone(k) }, o));
  const eyeL = polyD(pts(D.F.eyeL_up).concat(pts(D.F.eyeL_low).reverse()));
  const eyeR = polyD(pts(D.F.eyeR_up).concat(pts(D.F.eyeR_low).reverse()));
  const iris = (k, clip) => [circle(D.C[k][0], D.C[k][1], D.C[k][2], { width: 1.3, clip }), dot(D.C[k][0], D.C[k][1], { r: D.C[k][2] * .45 })];

  window.LESSONS.push({
    id: 'messi', module: 'retrato', level: 'avanzado',
    title: { es: 'Messi, retrato lineal', ru: 'Месси: линейный портрет' },
    intro: {
      es: 'Un retrato de Lionel Messi con la camiseta de Argentina, a partir de un boceto mío de 2017. Lo pasaremos a línea limpia: primero los contornos, después los rasgos de la cara y al final la textura del pelo, la barba y las rayas de la camiseta. Necesitas un lápiz HB y un rotulador negro.',
      ru: 'Портрет Лионеля Месси в футболке сборной Аргентины по моему наброску 2017 года. Переведём его в чистую линию: сначала контуры, затем черты лица и в конце фактура волос, бороды и полос на футболке. Понадобятся карандаш HB и чёрный маркер.'
    },
    reference: 'img/messi.webp',
    steps: [
      { t: { es: 'La silueta del pelo: una curva amplia que rodea la cabeza por arriba y por detrás. A la derecha, unos mechones sueltos salen hacia fuera.',
             ru: 'Силуэт волос: широкая дуга, огибающая голову сверху и сзади. Справа несколько свободных прядей торчат наружу.' },
        draw: [ln('hairOut', 2.3, { dur: 1800 }), ln('hairFlick', 1.6), ln('hairFlick2', 1.4)] },
      { t: { es: 'El nacimiento del pelo cruza la frente en diagonal. Desde ahí baja el perfil: frente, entrecejo, la nariz larga y recta y su base.',
             ru: 'Линия роста волос пересекает лоб по диагонали. От неё спускается профиль: лоб, переносица, длинный прямой нос и его основание.' },
        draw: [ln('hairline', 1.8), ln('profile', 2.2, { dur: 1500 }), ln('noseBase', 1.8), ln('nostril', 1.3), ln('noseSide', 1.1)] },
      { t: { es: 'Las cejas son gruesas y bajas, casi rectas: le dan la mirada concentrada. Los ojos miran hacia la derecha; el de atrás se ve más pequeño por la perspectiva.',
             ru: 'Брови густые, низкие, почти прямые — они дают сосредоточенный взгляд. Глаза смотрят вправо; дальний глаз меньше из-за перспективы.' },
        draw: [ln('browL', 4.2), ln('browR', 3.6), ln('eyeL_up', 2.2), ln('eyeL_low', 1.2), ln('eyeR_up', 2), ln('eyeR_low', 1.1),
               ...iris('irisL', eyeL), ...iris('irisR', eyeR)] },
      { t: { es: 'La boca: el labio superior, la línea de la boca, firme, y el labio inferior, más suave. Casi toda queda escondida por la barba.',
             ru: 'Рот: верхняя губа, уверенная линия рта и более мягкая нижняя губа. Почти всё скрыто бородой.' },
        draw: [ln('lipUp', 1.3), ln('mouth', 2.2), ln('lipLow', 1.3)] },
      { t: { es: 'La oreja asoma entre el pelo, a la altura de los ojos y la nariz. Dibuja su borde y una curva interior.',
             ru: 'Ухо выглядывает из-под волос, на уровне глаз и носа. Нарисуйте его край и внутренний завиток.' },
        draw: [ln('ear', 1.9), ln('earIn', 1.3)] },
      { t: { es: 'La barba: marca dónde empieza en la mejilla y dibuja la mandíbula, que baja desde la oreja y rodea la barbilla.',
             ru: 'Борода: отметьте, где она начинается на щеке, и нарисуйте линию челюсти от уха вокруг подбородка.' },
        draw: [ln('beardTop', 1.1, { kind: 'guide' }), ln('jaw', 2.1, { dur: 1600 })] },
      { t: { es: 'El cuello baja detrás de la barba y se mete en el cuello redondo de la camiseta, que tiene un ribete grueso.',
             ru: 'Шея спускается за бородой и уходит в круглый вырез футболки с толстой окантовкой.' },
        draw: [ln('neckL', 2), ln('collarIn', 1.8), ln('collarOut', 2.4)] },
      { t: { es: 'Los hombros: dos curvas amplias que bajan hacia las mangas. El cuerpo está un poco girado, por eso el hombro derecho se ve más ancho.',
             ru: 'Плечи: две широкие дуги, спускающиеся к рукавам. Корпус немного развёрнут, поэтому правое плечо кажется шире.' },
        draw: [ln('shoulderL', 2.4, { dur: 1600 }), ln('shoulderR', 2.4, { dur: 1600 }), ln('hemL', 2), ln('sleeveR', 1.6)] },
      { t: { es: 'Los brazos y los costados del cuerpo. En el brazo derecho, el brazalete de capitán es un rectángulo un poco inclinado.',
             ru: 'Руки и бока туловища. На правой руке капитанская повязка — слегка наклонённый прямоугольник.' },
        draw: [ln('armL1', 1.6), ln('armL2', 1.6), ln('torsoL', 1.6), ln('torsoR', 1.6), path(polyD(pts(D.F.armband)), { width: 2.4 }), ln('armR1', 1.6), ln('armR2', 1.6)] },
      { t: { es: 'Las rayas verticales de la camiseta siguen la forma del cuerpo: se curvan un poco. Añade el número 10.',
             ru: 'Вертикальные полосы на футболке повторяют форму тела — слегка изгибаются. Добавьте номер 10.' },
        draw: [ln('stripe1', 1.4), ln('stripe2', 1.4), ln('stripe3', 1.4), ln('stripe4', 1.4), ln('one', 2.6),
               ellipse(D.C.zero[0], D.C.zero[1], D.C.zero[2], D.C.zero[3], { width: 2.6 })] },
      { t: { es: 'El pelo: trazos largos que siguen la dirección del peinado, de la frente hacia atrás. No rellenes todo: deja zonas claras donde le da la luz.',
             ru: 'Волосы: длинные штрихи по направлению причёски — ото лба назад. Не заполняйте всё: оставьте светлые места, где падает свет.' },
        draw: tex('hair', { width: 1.15, dur: 320, lag: 45 }) },
      { t: { es: 'La barba: trazos cortos, más juntos en la mandíbula y el bigote. Un poco de sombra en el cuello, debajo de la barba.',
             ru: 'Борода: короткие штрихи, гуще на челюсти и в усах. Немного тени на шее под бородой.' },
        erase: ['guide'],
        draw: [...tex('beard', { width: .95, lag: 20 }), ...shade('cuello', 5, 60, { light: true })] },
      { t: { es: 'En un dibujo lineal, el color celeste de las rayas se convierte en rayado: líneas diagonales suaves solo en las franjas azules. El brazalete, oscuro, con rayado cruzado.',
             ru: 'В линейном рисунке голубой цвет полос превращается в штриховку: лёгкие диагональные линии только на голубых полосах. Повязка — тёмная, перекрёстной штриховкой.' },
        draw: [...shade('azul1', 7, 62, { light: true }), ...shade('azul2', 7, 62, { light: true }), ...shade('azul3', 7, 62, { light: true }),
               ...shade('brazalete', 3.2, 60), ...shade('brazalete', 4, -30)] },
      { t: { es: 'Firma tu dibujo. Aleja la hoja y compara con el boceto original: la inclinación de la cabeza, la mirada y la caída de los hombros.',
             ru: 'Подпишите рисунок. Отодвиньте лист и сравните с исходным наброском: наклон головы, взгляд и линию плеч.' },
        draw: tex('sig', { kind: 'main', width: 1.6, dur: 160, lag: 40 }) }
    ]
  });
})();
