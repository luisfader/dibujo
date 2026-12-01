/* Luis Fader Arte — Natalia en Venecia (nivel avanzado).
   A partir del dibujo a lápiz de Luis Fader (img/natalia.webp). Natalia en línea oscura;
   la Venecia del fondo, clara, para que ella destaque. Datos en natalia-data.js. */
(function () {
  const { path, smoothD, polyD, ellipse, line, hatch, fill, dot } = window.G;
  const D = window.NATALIA;
  const pts = a => { const o = []; for (let i = 0; i < a.length; i += 2) o.push([a[i], a[i + 1]]); return o; };
  const s = .28, T = (x, y) => [167 + x * s, 10 + (y - 90) * s];
  const BG = '#a9a39a';
  const ln = (k, w = 1.8, o) => D.L[k].map(a => path(smoothD(pts(a)), Object.assign({ width: w }, o || {})));
  const bg = (k, w = 1.1, o) => ln(k, w, Object.assign({ color: BG }, o));
  const g = o => Object.assign({ kind: 'guide' }, o);
  const zone = k => polyD(pts(D.Z[k]));
  const box = k => { const p = pts(D.Z[k]), xs = p.map(q => q[0]), ys = p.map(q => q[1]); return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]; };
  const shade = (k, sp, ang, o) => hatch(box(k), sp, ang, Object.assign({ clip: zone(k) }, o));
  const tex = (arr, from, to, o) => arr.slice(from, to).map(a => path(smoothD(pts(a.slice(1))), Object.assign({ width: a[0], kind: 'hatch', dark: true, dur: 260, lag: 25, tip: false }, o)));
  const NP = D.pelo.length, NF = D.falda.length;
  const half = Math.ceil(NF / 2);

  window.LESSONS.push({
    id: 'natalia', module: 'retrato', level: 'avanzado',
    title: { es: 'Natalia en Venecia', ru: 'Наталья в Венеции' },
    intro: {
      es: 'Natalia, de «La máscara veneciana», con un vestido largo junto al Gran Canal de Venecia. La figura es la protagonista: la dibujaremos con línea firme y oscura, mientras que el fondo irá con líneas suaves y claras para que ella destaque. Necesitas lápices HB, 2B y 4B y una goma.',
      ru: 'Наталья из «Венецианской маски» в длинном платье у Гранд-канала в Венеции. Главная — фигура: её мы рисуем уверенной тёмной линией, а фон — мягкими светлыми линиями, чтобы она выделялась. Понадобятся карандаши HB, 2B и 4B и ластик.'
    },
    reference: 'img/natalia.webp',
    steps: [
      // ---- encaje
      { t: { es: 'El encaje: una línea de acción ligeramente curva, desde la cabeza hasta el pie. Natalia gira el torso y mira hacia nosotros por encima del hombro.',
             ru: 'Построение: слегка изогнутая линия действия от головы до стопы. Наталья разворачивает корпус и смотрит на нас через плечо.' },
        draw: [path(smoothD([T(950, 330), T(990, 700), T(1000, 1000), T(960, 1500), T(970, 2040)]), g())] },
      { t: { es: 'Un óvalo para la cabeza. Mide con él: la figura entera tiene unas siete cabezas y media de alto.',
             ru: 'Овал для головы. Измеряйте им: вся фигура — примерно семь с половиной голов в высоту.' },
        draw: [ellipse(...T(945, 505), 78 * s, 100 * s, g())] },
      { t: { es: 'La línea de los hombros, inclinada, y la cintura. Marca también dónde queda el pie.',
             ru: 'Линия плеч — наклонная — и талия. Отметьте также, где стоит стопа.' },
        draw: [line(...T(880, 650), ...T(1120, 700), g()), line(...T(950, 990), ...T(1125, 985), g()), line(...T(900, 2048), ...T(1030, 2048), g())] },
      { t: { es: 'El vestido es un gran triángulo que se abre desde la cintura hasta el suelo, con la cola hacia la izquierda.',
             ru: 'Платье — большой треугольник, расширяющийся от талии к земле, со шлейфом влево.' },
        draw: [path(polyD([T(1040, 990), T(230, 1990), T(1620, 2050)]), g())] },
      // ---- fondo claro
      { t: { es: 'Ahora el fondo, siempre con lápiz duro y sin apretar. La línea del agua, recta, a la altura de los hombros.',
             ru: 'Теперь фон — всегда твёрдым карандашом и без нажима. Линия воды, ровная, на уровне плеч.' },
        draw: bg('horizonte', 1.2) },
      { t: { es: 'Los palacios de la izquierda: la línea de los tejados baja hacia el centro en perspectiva. Añade unas verticales.',
             ru: 'Дворцы слева: линия крыш в перспективе опускается к центру. Добавьте несколько вертикалей.' },
        draw: [...bg('edifL_techo'), ...bg('edifL_base'), ...bg('edifL_v', .9)] },
      { t: { es: 'Unas ventanas muy simples, apenas sugeridas: el fondo no debe competir con Natalia.',
             ru: 'Очень простые окна, лишь намёком: фон не должен спорить с Натальей.' },
        draw: bg('edifL_ventanas', .8) },
      { t: { es: 'En el centro, la cúpula de la iglesia: un arco, la linterna arriba y el tambor debajo.',
             ru: 'В центре — купол собора: дуга, фонарь наверху и барабан внизу.' },
        draw: [...bg('cupula', 1.1), ...bg('linterna', .9), ...bg('tambor', .9)] },
      { t: { es: 'Los palacios de la derecha, también en perspectiva, más pequeños hacia el centro.',
             ru: 'Дворцы справа, тоже в перспективе, уменьшаются к центру.' },
        draw: [...bg('edifR_techo'), ...bg('edifR_base'), ...bg('edifR_v', .9)] },
      { t: { es: 'La góndola grande: una curva larga que sube en la proa, y la línea del casco debajo.',
             ru: 'Большая гондола: длинная кривая, поднимающаяся к носу, и линия корпуса снизу.' },
        draw: [...bg('gondola_top', 1.3), ...bg('gondola_bot', 1.3), ...bg('gondola_proa', 1.2)] },
      { t: { es: 'Unas góndolas pequeñas a lo lejos, solo una curva cada una.',
             ru: 'Несколько маленьких гондол вдали — по одной кривой.' },
        draw: [...bg('gondola2', 1), ...bg('gondola3', 1), ...bg('gondola4', 1)] },
      { t: { es: 'El agua: trazos horizontales sueltos, más juntos cerca de la orilla de abajo.',
             ru: 'Вода: свободные горизонтальные штрихи, гуще ближе к нижнему краю.' },
        draw: D.fondo.map(a => path(smoothD(pts(a)), { kind: 'hatch', light: true, color: BG, width: .9, dur: 220, lag: 20, tip: false })) },
      // ---- figura
      { t: { es: 'Natalia, con lápiz blando: el óvalo de la cara, girado tres cuartos, con la barbilla pequeña.',
             ru: 'Наталья — мягким карандашом: овал лица в три четверти с маленьким подбородком.' },
        draw: ln('cara', 2) },
      { t: { es: 'Las cejas, finas y arqueadas.', ru: 'Брови — тонкие и изогнутые.' },
        draw: [...ln('cejaL', 1.8), ...ln('cejaR', 1.8)] },
      { t: { es: 'Los ojos grandes y almendrados; el de atrás se ve más estrecho por el giro. Marca las pupilas oscuras.',
             ru: 'Большие миндалевидные глаза; дальний уже из-за поворота. Наметьте тёмные зрачки.' },
        draw: [...ln('ojoL', 2), ...ln('ojoL2', 1.2), ...ln('ojoR', 2.2), ...ln('ojoR2', 1.2),
               dot(...T(985, 461), { r: 9 * s }), dot(...T(894, 472), { r: 6 * s })] },
      { t: { es: 'La nariz con una sola línea que baja y la sombra de la base.', ru: 'Нос — одной линией вниз и тень основания.' },
        draw: ln('nariz', 1.6) },
      { t: { es: 'La boca: labios llenos, con una sonrisa suave.', ru: 'Рот: полные губы с лёгкой улыбкой.' },
        draw: [...ln('labioSup', 1.8), ...ln('labioInf', 1.5)] },
      { t: { es: 'La oreja asoma entre el pelo, con un pendiente largo que cuelga.', ru: 'Ухо выглядывает из-под волос, с длинной висячей серьгой.' },
        draw: [...ln('oreja', 1.5), ...ln('pendiente', 1.4)] },
      { t: { es: 'El cuello y el hombro redondeado que se ve de espaldas.', ru: 'Шея и округлое плечо, видное со спины.' },
        draw: [...ln('cuello', 1.7), ...ln('hombro', 2)] },
      { t: { es: 'El brazo cae relajado junto al cuerpo: dos líneas que se estrechan hacia la muñeca.', ru: 'Рука свободно опущена вдоль тела: две линии, сужающиеся к запястью.' },
        draw: [...ln('brazoExt', 2), ...ln('brazoInt', 1.8)] },
      { t: { es: 'La mano recoge un poco la falda. Sugiere los dedos con dos líneas.', ru: 'Кисть слегка придерживает юбку. Наметьте пальцы двумя линиями.' },
        draw: [...ln('mano', 1.7), ...ln('dedos', 1.2)] },
      { t: { es: 'La espalda descubierta: una curva suave hasta la cintura, y el tirante fino del vestido.', ru: 'Открытая спина: плавная дуга до талии и тонкая бретелька платья.' },
        draw: [...ln('espalda', 1.8), ...ln('tirante', 1.3)] },
      { t: { es: 'El escote en V de la espalda baja hasta la cintura. Marca la cintura del vestido.', ru: 'V-образный вырез на спине спускается до талии. Наметьте линию талии платья.' },
        draw: [...ln('escote', 1.8), ...ln('cintura', 1.8)] },
      { t: { es: 'El borde izquierdo de la falda: una curva larga que se abre en la cola.', ru: 'Левый край юбки: длинная кривая, раскрывающаяся в шлейф.' },
        draw: ln('faldaL', 2.2, { dur: 2200 }) },
      { t: { es: 'El borde derecho de la falda cae y se abre hacia el suelo.', ru: 'Правый край юбки ниспадает и расширяется к земле.' },
        draw: ln('faldaR', 2.2, { dur: 2200 }) },
      { t: { es: 'La pierna asoma por la abertura del vestido.', ru: 'Нога видна в разрезе платья.' },
        draw: [...ln('piernaL', 1.8), ...ln('piernaR', 1.8)] },
      { t: { es: 'La tobillera y el zapato de tacón alto.', ru: 'Браслет на щиколотке и туфля на высоком каблуке.' },
        draw: [...ln('tobillera', 1.3), ...ln('zapato', 1.9), ...ln('tacon', 1.9)] },
      { t: { es: 'El bajo del vestido, ondulado, cerrando la cola sobre el suelo.', ru: 'Подол платья, волнистый, замыкает шлейф на земле.' },
        draw: ln('bajo', 1.8, { dur: 2000 }) },
      { t: { es: 'La silueta del pelo: largo y ondulado, cae sobre la espalda y llega a la cintura.', ru: 'Силуэт волос: длинные волнистые волосы падают на спину до талии.' },
        draw: [...ln('peloContorno', 2.2, { dur: 2200 }), ...ln('peloIzq', 2.2, { dur: 2000 })] },
      { t: { es: 'Los mechones: líneas largas que siguen la caída del pelo.', ru: 'Пряди: длинные линии по направлению волос.' },
        draw: tex(D.pelo, 0, Math.ceil(NP / 2), { lag: 40 }) },
      { t: { es: 'Los rizos de las puntas, sueltos y enroscados.', ru: 'Локоны на концах — свободные и закрученные.' },
        draw: tex(D.pelo, Math.ceil(NP / 2), NP, { lag: 40 }) },
      { t: { es: 'Los pliegues del vestido, primero los grandes: líneas largas que nacen en la cintura y se abren hacia el suelo.', ru: 'Складки платья, сначала крупные: длинные линии от талии, расходящиеся к земле.' },
        draw: tex(D.falda, 0, half, { lag: 12 }) },
      { t: { es: 'Los pliegues finos, entre los grandes.', ru: 'Тонкие складки между крупными.' },
        draw: tex(D.falda, half, NF, { lag: 10 }) },
      { t: { es: 'Borra el encaje. Ahora, el tono: el pelo, oscuro, con lápiz blando.', ru: 'Сотрите построение. Теперь тон: волосы — тёмные, мягким карандашом.' },
        erase: ['guide'],
        draw: [...shade('peloL', 3.2, 80, { dark: true }), ...shade('peloR', 3.2, 70, { dark: true }), ...shade('peloT', 3.2, 20, { dark: true, minus: [zone('cara')] })] },
      { t: { es: 'El vestido también va oscuro: rayado que sigue los pliegues hacia el suelo, sin tapar la pierna.', ru: 'Платье тоже тёмное: штриховка по складкам к земле, не закрывая ногу.' },
        draw: shade('vestido', 4.2, 78, { minus: [zone('pierna')] }) },
      { t: { es: 'Un segundo rayado, casi vertical, que sigue la caída de la tela y oscurece la falda.', ru: 'Второй слой штриховки, почти вертикальный, по направлению ткани — он затемняет юбку.' },
        draw: shade('vestido', 5.5, 100, { minus: [zone('pierna')], light: true }) },
      { t: { es: 'La piel, muy suave: un poco de sombra en el brazo, del lado contrario a la luz.', ru: 'Кожа — очень мягко: немного тени на руке, с противоположной от света стороны.' },
        draw: shade('brazo', 6, 80, { light: true }) },
      { t: { es: 'El fondo, apenas un tono gris claro en la góndola. Así Natalia, oscura, destaca sobre una Venecia luminosa.', ru: 'Фон — лишь светло-серый тон на гондоле. Так тёмная Наталья выделяется на фоне светлой Венеции.' },
        draw: shade('gondola', 7, 15, { light: true, color: BG, minus: [zone('vestido')] }) },
      { t: { es: 'Un toque de rojo en los labios, como en el original. ¡Natalia en Venecia está lista!', ru: 'Немного красного на губах, как в оригинале. «Наталья в Венеции» готова!' },
        draw: [fill(zone('labios'), { color: '#b53a3a', fo: .85 })] }
    ]
  });
})();
