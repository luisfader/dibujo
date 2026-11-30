/* Luis Fader Arte — módulo 06: Retrato (nivel avanzado)
   Un rostro lineal con las mismas líneas del retrato original de Luis Fader,
   sin relleno. Los trazos están en js/retrato-data.js. */
(function () {
  const { path, polyD, smoothD, circle, line } = window.G;
  const D = window.RETRATO_DATA, Lg = D.lines, C = D.circles;

  // coordenadas del dibujo original → lienzo (las mismas que usa retrato-data.js)
  const s = 590 / 1940, T = (x, y) => [195.5 + (x - 150) * s, 5 + (y - 265) * s];
  const guide = (a, b) => line(...T(...a), ...T(...b), { kind: 'guide' });

  const CLOSED = new Set(['mouth', 'nostril', 'earringL', 'earringR', 'browL', 'browR']);
  const ln = (k, w, o) => path(smoothD(Lg[k], CLOSED.has(k)), Object.assign({ width: w }, o || {}));
  const eye = side => polyD(Lg[`eye${side}_up`].concat(Lg[`eye${side}_low`].slice().reverse()));
  const ring = (k, w, o) => circle(C[k][0], C[k][1], C[k][2], Object.assign({ width: w }, o || {}));

  const steps = [
    { t: { es: 'El encaje: un eje que sigue la inclinación de la cabeza y las líneas de los ojos, la base de la nariz y la boca. Fíjate en que no son horizontales: la cabeza está ligeramente girada e inclinada.',
           ru: 'Построение: ось, повторяющая наклон головы, и линии глаз, основания носа и рта. Обратите внимание: они не горизонтальны — голова слегка повёрнута и наклонена.' },
      draw: [guide([640, 560], [790, 1800]), guide([360, 1138], [1000, 1100]), guide([540, 1432], [810, 1420]), guide([480, 1500], [930, 1466])] },
    { t: { es: 'La silueta: una sola línea que recorre el borde exterior del pelo, baja por la mejilla izquierda y el pendiente, y sigue por el cuello hasta el hombro.',
           ru: 'Силуэт: одна линия, которая идёт по внешнему краю волос, спускается по левой щеке и серьге и продолжается по шее до плеча.' },
      draw: [ln('silueta', 1.9, { dur: 5200 })] },
    { t: { es: 'El nacimiento del pelo dibuja la frente y baja por la derecha, rodeando la oreja. Luego, el óvalo: la mejilla derecha, la barbilla y el cuello.',
           ru: 'Линия роста волос очерчивает лоб и спускается справа, огибая ухо. Затем овал: правая щека, подбородок и шея.' },
      draw: [ln('nacimiento', 1.7, { dur: 5000 }), ln('faceR', 1.6), ln('chinCurve', 1.7), ln('neckR', 1.5)] },
    { t: { es: 'Las cejas: formas alargadas, más gruesas hacia el centro de la cara. La derecha sube un poco más: le da expresión al rostro.',
           ru: 'Брови: вытянутые формы, толще ближе к центру лица. Правая приподнята чуть выше — это придаёт лицу выражение.' },
      draw: [ln('browL', 1.6), ln('browR', 1.6)] },
    { t: { es: 'Los ojos: el párpado superior es la línea más fuerte; el inferior, más suave. Después el pliegue, el iris tapado en parte por el párpado, la pupila, el brillo y unas pestañas.',
           ru: 'Глаза: верхнее веко — самая сильная линия, нижнее — мягче. Затем складка века, радужка, частично закрытая веком, зрачок, блик и несколько ресниц.' },
      draw: [ln('eyeL_up', 2), ln('eyeL_low', 1.3), ln('eyeR_up', 2), ln('eyeR_low', 1.3),
             ln('eyeL_crease', 1.2), ln('eyeR_crease', 1.2),
             ring('irisL', 1.4, { clip: eye('L') }), ring('irisR', 1.4, { clip: eye('R') }),
             ring('pupilL', 1.3), ring('pupilR', 1.3), ring('brilloL', 1, { tip: false }), ring('brilloR', 1, { tip: false }),
             ...['eyeL_lash', 'eyeL_lash2', 'eyeL_lash3', 'eyeL_lash4', 'eyeR_lash', 'eyeR_lash2', 'eyeR_lash3', 'eyeR_lash4'].map(k => ln(k, 1.1, { dur: 180, tip: false })),
             ln('eyeL_bag', 1, { kind: 'hatch' }), ln('eyeR_bag', 1, { kind: 'hatch' })] },
    { t: { es: 'La nariz: una línea larga baja por el lado izquierdo y se curva para formar la punta y las aletas. A la derecha, una línea suave y la sombra del orificio.',
           ru: 'Нос: длинная линия спускается по левой стороне и изгибается, образуя кончик и крылья. Справа — мягкая линия и тень ноздри.' },
      draw: [ln('noseL', 1.8, { dur: 2200 }), ln('noseR', 1.3), ln('nostril', 1.4)] },
    { t: { es: 'La boca sonríe: dibuja la abertura, que sube hacia la derecha, después el labio inferior y la comisura izquierda.',
           ru: 'Рот улыбается: нарисуйте разрез рта, поднимающийся вправо, затем нижнюю губу и левый уголок.' },
      draw: [ln('mouth', 1.7, { dur: 2000 }), ln('lipLow', 1.5), ln('mouthCornerL', 1.3)] },
    { t: { es: 'La oreja derecha asoma entre el pelo, con su curva interior. Los pendientes son gotas que cuelgan.',
           ru: 'Правое ухо выглядывает из-под волос, с внутренним завитком. Серьги — свисающие капли.' },
      draw: [ln('earInner', 1.3), ln('earringHookR', 1.3), ln('earringR', 1.6), ln('earringL', 1.6)] },
    { t: { es: 'Para terminar, unos mechones que siguen la caída del pelo. Borra el encaje: ¡el retrato lineal está listo!',
           ru: 'В конце — несколько прядей по направлению волос. Сотрите построение — линейный портрет готов!' },
      erase: ['guide'],
      draw: ['strand1', 'strand2', 'strand3', 'strand4', 'strand5', 'strand6'].map(k => ln(k, 1.2, { dur: 1100 })) }
  ];

  window.MODULES.push({
    id: 'retrato', n: '06', level: 'avanzado', title: { es: 'Retrato', ru: 'Портрет' },
    desc: { es: 'Nivel avanzado: un rostro lineal, línea por línea, a partir de un retrato real.',
            ru: 'Продвинутый уровень: линейный портрет, линия за линией, по настоящему рисунку.' }
  });
  window.LESSONS.push({
    id: 'rostro-lineal', module: 'retrato', level: 'avanzado',
    title: { es: 'Rostro lineal', ru: 'Линейный портрет' },
    intro: { es: 'Lección avanzada. Dibujaremos un rostro solo con líneas, sin relleno, siguiendo uno de mis retratos. Antes de empezar, conviene haber hecho las lecciones de formas, luz y sombra y composición.',
             ru: 'Продвинутый урок. Нарисуем лицо только линиями, без заливки, по одному из моих портретов. Перед началом стоит пройти уроки о формах, свете и тени и композиции.' },
    steps
  });
})();
