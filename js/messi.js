/* Luis Fader Arte — Messi, retrato a color (nivel avanzado).
   Contornos calcados del boceto de Luis Fader, sus trazos originales en la cara y sus colores.
   Datos en messi-data.js. */
(function () {
  const { path, smoothD, polyD, fill, ellipse, line } = window.G;
  const D = window.MESSI;
  const pts = a => { const o = []; for (let i = 0; i < a.length; i += 2) o.push([a[i], a[i + 1]]); return o; };
  const INK = '#2a211d';
  const ln = (k, w, o) => path(smoothD(pts(D.L[k])), Object.assign({ width: w, color: INK }, o || {}));
  const raw = (k, o) => D.raw[k].map(a => path(smoothD(pts(a.slice(1))), Object.assign({ width: a[0], color: INK, tip: false }, o)));
  const col = (k, c, fo = .9, minus) => fill(polyD(pts(D.Z[k])), { color: c, fo, minus: minus && minus.map(m => polyD(pts(D.Z[m]))) });
  const tex = (arr, c, o) => arr.map(a => path(smoothD(pts(a)), Object.assign({ kind: 'hatch', width: 1.1, color: c, dur: 300, lag: 40, tip: false }, o)));

  window.LESSONS.push({
    id: 'messi', module: 'retrato', level: 'avanzado',
    title: { es: 'Messi, retrato a color', ru: 'Месси: цветной портрет' },
    intro: {
      es: 'Un retrato de Lionel Messi con la camiseta de Argentina, a partir de mi boceto de 2017. Primero dibujaremos líneas claras que expliquen la forma, después los rasgos de la cara y al final el color. Necesitas un lápiz, un rotulador negro y colores: piel, marrón, celeste, rojo y gris.',
      ru: 'Портрет Лионеля Месси в футболке сборной Аргентины по моему наброску 2017 года. Сначала нарисуем ясные линии, объясняющие форму, затем черты лица и в конце цвет. Понадобятся карандаш, чёрный маркер и цвета: телесный, коричневый, голубой, красный и серый.'
    },
    reference: 'img/messi.webp',
    steps: [
      { t: { es: 'La cabeza: la silueta del pelo, una curva amplia que rodea el cráneo, con unos mechones sueltos arriba a la derecha.',
             ru: 'Голова: силуэт волос — широкая дуга вокруг черепа, справа вверху несколько выбившихся прядей.' },
        draw: [ln('hairOut', 2.4, { dur: 1800 }), ln('hairFlick', 1.6), ln('hairFlick2', 1.4)] },
      { t: { es: 'El nacimiento del pelo cruza la frente en diagonal. Desde ahí baja el perfil: la frente, la nariz larga y recta y su base.',
             ru: 'Линия роста волос пересекает лоб по диагонали. От неё спускается профиль: лоб, длинный прямой нос и его основание.' },
        draw: [ln('hairline', 1.8), ln('profile', 2.3, { dur: 1500 }), ln('noseBase', 1.9), ln('nostril', 1.3)] },
      { t: { es: 'La mandíbula baja desde la oreja y rodea la barbilla. La oreja asoma entre el pelo.',
             ru: 'Линия челюсти спускается от уха и огибает подбородок. Ухо выглядывает из-под волос.' },
        draw: [ln('jaw', 2.2, { dur: 1600 }), ln('ear', 1.9), ln('earIn', 1.3)] },
      { t: { es: 'Los rasgos, con los trazos del boceto: las cejas gruesas y bajas que dan la mirada concentrada, los ojos que miran a la derecha y la boca seria.',
             ru: 'Черты лица — штрихами наброска: густые низкие брови, которые дают сосредоточенный взгляд, глаза, смотрящие вправо, и серьёзный рот.' },
        draw: [...raw('cara', { dur: 520, lag: 240 }), ...D.rawF.cara.map(a => fill(polyD(pts(a)), { color: INK }))] },
      { t: { es: 'El cuello y el cuello redondo de la camiseta, con su ribete grueso.',
             ru: 'Шея и круглый вырез футболки с толстой окантовкой.' },
        draw: [ln('neckL', 2), ln('collarIn', 1.9), ln('collarOut', 2.6)] },
      { t: { es: 'Los hombros bajan en dos curvas amplias hacia las mangas. Después, los brazos y los costados.',
             ru: 'Плечи спускаются двумя широкими дугами к рукавам. Затем руки и бока.' },
        draw: [ln('shoulderL', 2.4, { dur: 1600 }), ln('shoulderR', 2.4, { dur: 1600 }), ln('hemL', 2), ln('sleeveR', 1.6),
               ln('armL1', 1.6), ln('armL2', 1.6), ln('torsoL', 1.6), ln('torsoR', 1.6), ln('armR1', 1.6), ln('armR2', 1.6)] },
      { t: { es: 'Las rayas verticales de la camiseta siguen la forma del cuerpo. El brazalete de capitán es un rectángulo inclinado. Añade el número 10.',
             ru: 'Вертикальные полосы футболки повторяют форму тела. Капитанская повязка — наклонный прямоугольник. Добавьте номер 10.' },
        draw: [ln('stripe1', 1.5), ln('stripe2', 1.5), ln('stripe3', 1.5), ln('stripe4', 1.5), path(polyD(pts(D.L.armband)), { width: 2.4, color: INK }),
               ln('one', 2.6), ellipse(D.C.zero[0], D.C.zero[1], D.C.zero[2], D.C.zero[3], { width: 2.6, color: INK })] },
      { t: { es: 'El color de la piel: un tono suave en la cara, el cuello y los brazos.',
             ru: 'Цвет кожи: мягкий тон на лице, шее и руках.' },
        draw: [col('cara', '#f6cdb4'), col('oreja', '#f6cdb4', .9, ['cara']), col('nuca', '#f6cdb4', .9, ['cara', 'oreja']), col('cuello', '#f6cdb4', .9, ['cara', 'oreja', 'nuca']), col('brazoL', '#f0bfae'), col('brazoR', '#f0bfae')] },
      { t: { es: 'El pelo, castaño oscuro. Luego trazos que siguen el peinado, de la frente hacia atrás.',
             ru: 'Волосы — тёмно-каштановые. Затем штрихи по направлению причёски, ото лба назад.' },
        draw: [col('pelo', '#7a5c4c', .95), ...tex(D.hair, '#3e2c24')] },
      { t: { es: 'La barba: un tono marrón y trazos cortos del boceto, más juntos en la mandíbula y el bigote.',
             ru: 'Борода: коричневый тон и короткие штрихи наброска, гуще на челюсти и в усах.' },
        draw: [col('barba', '#c08a74', .75), ...raw('barba', { kind: 'hatch', dur: 240, lag: 30 })] },
      { t: { es: 'La camiseta de Argentina: blanca con franjas celestes. Pinta primero un gris muy claro en toda la camiseta y después las franjas.',
             ru: 'Футболка сборной Аргентины: белая с голубыми полосами. Сначала покройте всю футболку очень светлым серым, затем полосы.' },
        draw: [col('camiseta', '#eceeea', .9), col('azul1', '#6aa9d6'), col('azul2', '#6aa9d6'), col('azul3', '#6aa9d6')] },
      { t: { es: 'El brazalete de capitán, rojo oscuro con el borde negro.',
             ru: 'Капитанская повязка — тёмно-красная с чёрным краем.' },
        draw: [col('brazalete', '#b5262c', .95)] },
      { t: { es: 'Firma tu dibujo y compáralo con el boceto original.',
             ru: 'Подпишите рисунок и сравните его с исходным наброском.' },
        draw: raw('firma', { kind: 'main', dur: 200, lag: 60 }) }
    ]
  });
})();
