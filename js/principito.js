/* Luis Fader Arte — El Principito y la rosa (lección a color).
   Siluetas, colores y rayado tomados del dibujo de Luis Fader (img/principito.webp).
   Datos en principito-data.js. */
(function () {
  const { path, smoothD, line, ellipse, fill, polyD } = window.G;
  const D = window.PRINCIPITO;
  const pts = a => { const o = []; for (let i = 0; i < a.length; i += 2) o.push([a[i], a[i + 1]]); return o; };
  const T = (x, y) => [20 + x * 0.3666, 48 + y * 0.3666];
  const g = (o) => Object.assign({ kind: 'guide' }, o);
  const outline = (k, w = 2.2, o) => D[k].poly.map(p => path(smoothD(pts(p), true), Object.assign({ width: w, color: D[k].ink }, o)));
  const color = (k, fo = .85) => D[k].poly.map(p => fill(polyD(pts(p)), { color: D[k].fill, fo }));
  const hatch = (k, o) => D[k].hatch.map(h => path(h.length > 4 ? smoothD(pts(h)) : `M${h[0]} ${h[1]} L${h[2]} ${h[3]}`,
    Object.assign({ kind: 'hatch', width: 1, color: D[k].ink, dur: 180, lag: 14, tip: false }, o)));

  window.MODULES.push({
    id: 'color', n: '07', title: { es: 'Color', ru: 'Цвет' },
    desc: { es: 'Dibujos con lápices de colores o rotuladores: línea, mancha y rayado.', ru: 'Рисунки цветными карандашами или фломастерами: линия, пятно и штриховка.' }
  });
  window.LESSONS.push({
    id: 'principito', module: 'color',
    title: { es: 'El Principito y la rosa', ru: 'Маленький принц и роза' },
    intro: {
      es: 'Un dibujo a color: el Principito, de espaldas, mira su rosa. Necesitas un lápiz para el encaje y lápices de colores o rotuladores: naranja, amarillo, verde claro y oscuro, rosa, rojo, granate y azul claro. Primero dibujaremos las líneas, después el color de base y al final el rayado.',
      ru: 'Цветной рисунок: Маленький принц, сидя спиной к нам, смотрит на свою розу. Понадобятся карандаш для построения и цветные карандаши или фломастеры: оранжевый, жёлтый, светло- и тёмно-зелёный, розовый, красный, бордовый и голубой. Сначала нарисуем линии, потом базовый цвет и в конце штриховку.'
    },
    reference: 'img/principito.webp',
    steps: [
      { t: { es: 'El encaje con lápiz suave: la curva del pequeño planeta, un círculo para la cabeza, una forma de pera para el cuerpo recostado y un círculo a la izquierda para la rosa.',
             ru: 'Построение лёгким карандашом: изгиб маленькой планеты, круг для головы, грушевидная форма для лежащего тела и круг слева для розы.' },
        draw: [...D.suelo.hatch.map(h => path(smoothD(pts(h)), { width: 1.4, color: D.suelo.ink })),
               ellipse(...T(860, 380), 300 * .3666, 280 * .3666, g()), ellipse(...T(1120, 960), 430 * .3666, 300 * .3666, g()),
               ellipse(...T(410, 480), 120 * .3666, 95 * .3666, g()), line(...T(420, 560), ...T(470, 1020), g())] },
      { t: { es: 'La rosa: los pétalos se enrollan en espiral desde el centro; debajo, el cáliz verde. El tallo baja ondulado y lleva dos pares de hojas con el borde dentado.',
             ru: 'Роза: лепестки закручиваются спиралью от центра, под ними — зелёная чашечка. Стебель спускается волной, на нём две пары листьев с зубчатым краем.' },
        draw: [...outline('rosa'), ...outline('caliz', 1.8), ...hatch('tallo', { kind: 'main', width: 2.2, dur: 260, lag: 40 }), ...outline('hojas', 1.6)] },
      { t: { es: 'La cabeza: el perfil se ve de espaldas, solo la mejilla, la nariz pequeña y la oreja. El pelo son mechones en punta, como llamas, que salen en todas direcciones.',
             ru: 'Голова: профиль виден со спины — только щека, маленький нос и ухо. Волосы — острые пряди, как языки пламени, торчащие во все стороны.' },
        draw: [...outline('cara', 1.8), ...outline('oreja', 1.5), ...outline('pelo', 2)] },
      { t: { es: 'El abrigo largo cubre casi todo el cuerpo: la espalda curva, el brazo apoyado en el suelo y la mano asomando. Marca el cinturón en diagonal.',
             ru: 'Длинное пальто закрывает почти всё тело: изогнутая спина, рука, опирающаяся о землю, и выглядывающая кисть. Наметьте пояс по диагонали.' },
        draw: [...outline('abrigo', 2.4), ...outline('cinturon', 1.8), ...outline('manos', 1.6)] },
      { t: { es: 'La bufanda vuela al viento hacia la derecha en dos puntas largas. Las piernas suben desde el abrigo y terminan en las botas.',
             ru: 'Шарф развевается на ветру вправо двумя длинными концами. Ноги поднимаются из-под пальто и заканчиваются сапожками.' },
        draw: [...outline('bufanda', 2), ...outline('piernas', 1.6), ...outline('zapatos', 2.2)], erase: ['guide'] },
      { t: { es: 'El color de base, suave y parejo: rojo para la rosa, verde claro para las hojas, rosa para la piel. Pinta sin apretar, dejando que se vean las líneas.',
             ru: 'Базовый цвет — мягко и ровно: красный для розы, светло-зелёный для листьев, розовый для кожи. Закрашивайте без нажима, чтобы линии оставались видны.' },
        draw: [...color('rosa'), ...color('caliz'), ...color('hojas'), ...color('cara', .7), ...color('oreja', .7), ...color('manos', .7), ...color('piernas', .6)] },
      { t: { es: 'Ahora el personaje: naranja para el pelo, amarillo dorado para la bufanda, verde para el abrigo, ocre para el cinturón y granate para las botas.',
             ru: 'Теперь сам персонаж: оранжевый для волос, золотисто-жёлтый для шарфа, зелёный для пальто, охра для пояса и бордовый для сапожек.' },
        draw: [...color('pelo'), ...color('bufanda'), ...color('abrigo'), ...color('cinturon'), ...color('zapatos', .9)] },
      { t: { es: 'El rayado da textura y sombra: con el mismo color un poco más fuerte, traza líneas en la dirección de la forma. En el pelo siguen las puntas; en el abrigo caen de arriba abajo; en las botas se cruzan.',
             ru: 'Штриховка даёт фактуру и тень: тем же цветом, чуть сильнее, ведите линии по направлению формы. На волосах — вдоль прядей, на пальто — сверху вниз, на сапожках — перекрёстно.' },
        draw: ['rosa', 'caliz', 'hojas', 'cara', 'manos', 'piernas', 'pelo', 'bufanda', 'abrigo', 'cinturon', 'zapatos'].flatMap(k => hatch(k)) },
      { t: { es: 'El cielo: trazos horizontales largos y sueltos en azul claro, sin pintar encima del personaje. ¡Firma tu dibujo y listo!',
             ru: 'Небо: длинные свободные горизонтальные штрихи голубым, не заходя на персонажа. Подпишите рисунок — готово!' },
        draw: [...D.cielo.hatch.map(h => line(h[0], h[1], h[2], h[3], { kind: 'hatch', light: true, width: 1.1, color: D.cielo.ink, dur: 160, lag: 8, tip: false,
                 minus: ['pelo', 'cara', 'oreja', 'bufanda', 'abrigo', 'zapatos', 'piernas', 'rosa', 'caliz', 'hojas'].flatMap(k => D[k].poly.map(p => polyD(pts(p)))) })),
               ...hatch('firma', { kind: 'main', width: 1.6, dur: 200, lag: 60 })] }
    ]
  });
})();
