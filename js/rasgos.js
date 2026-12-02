/* Luis Fader Arte — estudios de ojo, nariz y boca en tres vistas.
   Cada dibujo usa coordenadas locales de 260 × 240. */
(function () {
  const { path, fill, paper, label } = window.G;
  const front = { es: 'De frente', ru: 'Анфас' };
  const profile = { es: 'De perfil', ru: 'В профиль' };
  const turn = { es: 'En tres cuartos', ru: 'В три четверти' };
  const views = [front, profile, turn];

  const step = (es, ru, ...strokes) => ({ t: { es, ru }, strokes });
  const guide = d => ({ d, kind: 'guide', width: 1.15 });
  const tone = (d, opacity = .16) => ({ d, opacity });
  const light = d => ({ d, kind: 'paper' });

  // Dos curvas que comparten la punta. El ancho se mide perpendicularmente al nacimiento.
  function lash(x, y, bendX, bendY, tipX, tipY, width) {
    const dx = bendX - x, dy = bendY - y;
    const half = width / (2 * Math.hypot(dx, dy));
    const nx = -dy * half, ny = dx * half;
    const point = (px, py, offset) =>
      `${(px + nx * offset).toFixed(2)} ${(py + ny * offset).toFixed(2)}`;
    return {
      d: `M${point(x, y, 1)} Q${point(bendX, bendY, .5)} ${tipX} ${tipY} Q${point(bendX, bendY, -.5)} ${point(x, y, -1)} Z`,
      opacity: 1, color: '#211f1c', dur: 300, lag: 115
    };
  }

  function place(stroke, frame, id, preview = false) {
    const { x, y, scale } = frame;
    const { d, width = 1.6, kind = 'main', opacity, color = '#302922', dur, lag } =
      typeof stroke === 'string' ? { d: stroke } : stroke;
    const line = d.replace(/(\d+(?:\.\d+)?) (\d+(?:\.\d+)?)/g,
      (_, px, py) => `${(x + px * scale).toFixed(1)} ${(y + py * scale).toFixed(1)}`);
    const appearance = { id, lag: preview ? 65 : lag, tip: !preview };
    if (opacity != null) return fill(line, { ...appearance, color, dur, fo: opacity });
    if (kind === 'paper') return paper(line, appearance);
    const strokes = line.split(/(?=M)/);
    const short = strokes.length > 1;
    return strokes.map(part => path(part, {
      ...appearance, kind, width: width * scale,
      dur: preview ? 470 : short ? 260 : 760,
      lag: preview ? 65 : short ? 135 : undefined,
      tip: !preview && !short
    }));
  }

  function add(id, title, intro, studies, review) {
    const studio = { x: 153, y: 58, scale: 1.9 };
    const drawings = studies.map((study, index) => {
      const current = 'vista-' + index;
      return study.map(({ t, strokes }, i) => {
        const first = i === 0;
        const last = i === study.length - 1;
        const draw = strokes.map(stroke => place(stroke, studio, current));
        if (first) draw.push(label(400, 535, views[index], { id: current }));
        return {
          t: { es: views[index].es + '. ' + t.es, ru: views[index].ru + '. ' + t.ru },
          draw,
          erase: first && index > 0 ? ['vista-' + (index - 1)] : last ? ['guide'] : undefined
        };
      });
    });
    const comparison = studies.flatMap((study, index) => [
      ...study.flatMap(({ strokes }) => strokes.filter(s => s.kind !== 'guide'))
        .map(stroke => place(stroke, { x: 19 + 266 * index, y: 173, scale: .88 }, 'comparacion', true)),
      label(134 + 266 * index, 404, views[index], { lag: 65 })
    ]);
    window.LESSONS.push({
      id, title, intro, module: 'retrato',
      steps: [...drawings.flat(), { t: review, draw: comparison, erase: ['vista-2'] }]
    });
  }

  add('ojo', { es: 'Dibujar un ojo en tres vistas', ru: 'Как нарисовать глаз в трёх ракурсах' }, {
    es: 'Dibuja el mismo ojo de frente, de perfil y en tres cuartos. Fíjate cómo cambian la abertura, el iris y la línea de las pestañas al girar la cabeza.',
    ru: 'Нарисуйте один и тот же глаз анфас, в профиль и в три четверти. Посмотрите, как при повороте головы меняются разрез глаза, радужка и линия ресниц.'
  }, [
    [
      step('Marca las dos comisuras y coloca el centro del iris en el medio. Usa un trazo suave para estas guías.',
           'Наметьте уголки глаза и расположите центр радужки посередине. Проводите направляющие легко.',
           guide('M232 129 L24 116'), guide('M128 65 L128 176')),
      step('Une las comisuras con el arco del párpado superior. Da más altura a la curva cerca del centro.',
           'Соедините уголки дугой верхнего века. Чуть приподнимите дугу около середины.',
           { d: 'M230 128 C210 110 174 91 144 88 C104 84 61 98 28 116', width: 2.45 }),
      step('Cierra la forma con el párpado inferior, más plano. Traza una pequeña curva para el lagrimal.',
           'Замкните форму более пологим нижним веком. Маленькой дугой наметьте слёзник.',
           'M230 128 C207 136 198 146 174 151 C123 162 72 145 28 116',
           { d: 'M229 128 Q215 120 208 128 Q210 135 215 136', width: 1.05 }),
      step('Dibuja la parte visible del iris. La curva se interrumpe arriba porque el párpado lo tapa.',
           'Нарисуйте видимую часть радужки. Сверху её окружность скрывается под веком.',
           tone('M150 89 C166 104 163 128 150 139 C136 151 112 147 102 132 C93 119 93 101 105 89 Q128 85 150 89 Z'),
           { d: 'M150 89 C166 104 163 128 150 139 C136 151 112 147 102 132 C93 119 93 101 105 89', width: 1.8 }),
      step('Centra la pupila dentro del iris. Reserva un brillo pequeño para que la mirada quede viva.',
           'Расположите зрачок в центре радужки. Оставьте маленький блик, чтобы оживить взгляд.',
           tone('M115 116 C115 124 121 130 129 130 C137 130 143 124 143 116 C143 108 137 102 129 102 C121 102 115 108 115 116 Z', 1),
           light('M130 109 C130 113 136 113 136 109 C136 105 130 105 130 109 Z')),
      step('Marca el pliegue del párpado. Apoya el lápiz donde nace cada pestaña y levántalo al curvar hacia la punta. Las más largas se abren hacia la esquina exterior. Abajo, hazlas más cortas y espaciadas.',
           'Наметьте складку века. Начинайте ресницу с нажимом у основания и постепенно ослабляйте его по дуге. Самые длинные ресницы веером идут к внешнему уголку. Снизу рисуйте их короче и реже.',
           { d: 'M208 105 C180 79 142 70 115 73', width: .9 },
           lash(35, 112.3, 21, 109, 14, 101, 2.5),
           lash(43, 108.4, 27, 105, 21, 92, 3.2),
           lash(52, 104.5, 37, 100, 30, 86, 3.7),
           lash(62, 100.5, 47, 94, 43, 80, 3.8),
           lash(73, 96.8, 61, 90, 57, 78, 3.5),
           lash(84, 93.6, 74, 84, 73, 75, 3.1),
           lash(97, 90.6, 90, 82, 91, 73, 2.9),
           lash(111, 88.4, 107, 81, 109, 72, 2.5),
           lash(125, 87.4, 124, 81, 127, 74, 2.25),
           lash(140, 87.7, 141, 81, 144, 77, 1.9),
           lash(154, 89.5, 156, 84, 159, 81, 1.65),
           lash(168, 93.2, 170, 89, 173, 86, 1.4),
           lash(49, 128.6, 43, 132, 36, 132, 1.75),
           lash(60, 134.2, 54, 140, 47, 139, 1.9),
           lash(72, 139.6, 67, 146, 60, 147, 2.05),
           lash(86, 144.8, 81, 152, 74, 153, 1.9),
           lash(101, 149.2, 97, 156, 92, 158, 1.7),
           lash(120, 152.8, 116, 159, 112, 160, 1.5),
           lash(139, 154.3, 137, 159, 133, 161, 1.3)),
      step('Dibuja la ceja con algunos trazos que afinen hacia afuera. Borra las guías y revisa la dirección de la mirada.',
           'Нарисуйте бровь штрихами, утончая её к внешнему краю. Уберите направляющие и проверьте взгляд.',
           { d: 'M215 74 C174 47 119 35 64 55 Q48 62 39 70 M212 78 C164 53 129 46 89 51', width: 1.8 },
           { d: 'M206 76 Q199 65 193 63 M198 73 Q189 64 181 60 M186 68 Q177 60 169 57 M171 63 Q161 56 151 53 M156 59 Q144 51 131 51 M137 55 Q120 49 106 52', width: 1.06 })
    ],
    [
      step('Ubica el ángulo externo hacia la izquierda y marca el extremo cercano a la nariz. En perfil la abertura es más corta.',
           'Наметьте внешний уголок слева, а справа — край у носа. В профиль разрез глаза короче.',
           guide('M62 128 L177 119'), guide('M174 75 L174 166')),
      step('Desde el ángulo externo, dibuja el párpado superior hasta que envuelva la parte que sobresale del ojo.',
           'От внешнего уголка проведите верхнее веко, огибая выступающую часть глаза.',
           { d: 'M64 128 C93 112 117 99 148 99 Q168 98 175 110', width: 2.45 }),
      step('Traza el párpado inferior. Deja un arco corto en el lado de la nariz para mostrar la superficie convexa del ojo.',
           'Проведите нижнее веко. Со стороны носа оставьте короткую дугу, показывающую выпуклость глаза.',
           'M64 128 C93 137 118 145 144 140 Q160 137 175 129',
           { d: 'M175 110 Q184 119 175 129', width: 1.1 }),
      step('Afina el iris hasta que se vea como una franja. Coloca la pupila dentro y deja un brillo muy pequeño.',
           'Сузьте радужку до полоски. Поместите внутрь зрачок и оставьте очень маленький блик.',
           tone('M166 103 C153 108 150 127 158 136 Q169 132 175 129 Q184 119 175 110 Z', .18),
           'M166 103 C153 108 150 127 158 136',
           tone('M169 110 C163 111 161 119 164 125 C168 133 174 124 174 119 C174 115 172 111 169 110 Z', 1),
           light('M171 114 C172 117 168 120 167 116 C167 114 169 112 171 114 Z')),
      step('De perfil se ve la curva de la pestaña hacia adelante. Agrupa las raíces cerca del borde del párpado y deja que cada punta fina se separe. Las de abajo se arquean menos.',
           'В профиль хорошо виден изгиб ресниц вперёд. У края века их основания сближаются, а тонкие кончики расходятся. Нижние ресницы изгибаются слабее.',
           { d: 'M81 108 C99 92 116 85 134 85 Q144 84 152 88', width: .9 },
           lash(98, 110.5, 104, 106, 107, 101, 1.6),
           lash(110, 105.7, 118, 100, 122, 94, 2),
           lash(121, 102.4, 132, 96, 136, 88, 2.6),
           lash(132, 100.2, 145, 95, 150, 85, 3.1),
           lash(142, 99.2, 155, 94, 162, 83, 3.5),
           lash(151, 98.9, 165, 94, 173, 85, 3.65),
           lash(158, 99.4, 174, 96, 182, 87, 3.5),
           lash(165, 101.4, 180, 99, 188, 92, 3.1),
           lash(171, 105.1, 183, 104, 191, 99, 2.45),
           lash(126, 141.5, 130, 146, 135, 146, 1.4),
           lash(139, 140.8, 144, 145, 149, 144, 1.7),
           lash(150, 138.7, 156, 143, 162, 141, 1.8),
           lash(159, 136.1, 166, 140, 172, 137, 1.6),
           lash(167, 132.9, 173, 136, 179, 133, 1.45)),
      step('Sugiere el puente de la nariz y coloca la ceja por encima del ojo. Borra las guías y observa el espacio que queda entre cada línea.',
           'Наметьте переносицу и расположите бровь над глазом. Уберите направляющие и сравните расстояния между линиями.',
           { d: 'M191 69 C191 90 199 108 211 127', width: 1.3 },
           { d: 'M75 76 C104 52 146 44 168 56 Q176 61 179 69 M90 69 Q124 52 153 54', width: 1.7 },
           { d: 'M119 60 Q134 52 143 54 M136 57 Q151 51 159 56 M151 59 Q168 54 175 66', width: 1.05 })
    ],
    [
      step('Marca una comisura exterior abierta y deja menos distancia hacia el lagrimal. Desplaza la guía del iris un poco hacia el lado al que gira la cara.',
           'Наметьте раскрытый внешний уголок и сократите расстояние к слёзнику. Слегка сместите ось радужки в сторону поворота лица.',
           guide('M38 115 L222 130'), guide('M139 70 L139 176')),
      step('Eleva el arco de arriba y acórtalo al acercarte al lagrimal. Mantén un giro suave en la parte más alta.',
           'Приподнимите верхнюю дугу и укоротите её в сторону слёзника. Сохраните плавный поворот в самой высокой точке.',
           { d: 'M39 115 C75 93 106 86 138 89 C170 91 192 106 204 116 Q214 123 221 130', width: 2.45 }),
      step('Completa el párpado inferior y marca el lagrimal. Compara los dos extremos para que el cercano a la nariz quede más recogido.',
           'Завершите нижнее веко и наметьте слёзник. Сравните уголки: ближний к носу должен быть чуть уже.',
           'M39 115 C74 141 102 155 134 153 C168 152 193 143 221 130',
           { d: 'M221 130 Q207 125 201 131 L203 137', width: 1.05 }),
      step('Dibuja el iris ligeramente ovalado. Mete la curva de arriba debajo del párpado y conserva una franja clara abajo.',
           'Нарисуйте радужку слегка овальной. Верхнюю дугу спрячьте под веком, а снизу оставьте светлую полоску.',
           tone('M123 89 C109 99 107 127 121 141 C134 153 155 145 161 128 C167 112 163 99 153 92 Q138 88 123 89 Z'),
           { d: 'M123 89 C109 99 107 127 121 141 C134 153 155 145 161 128 C167 112 163 99 153 92', width: 1.8 }),
      step('Centra la pupila y añade el brillo. Dibuja el pliegue del párpado siguiendo la misma inclinación.',
           'Расположите зрачок по центру и добавьте блик. Проведите складку века под тем же наклоном.',
           tone('M148 116 C148 124 143 130 136 130 C129 130 124 124 124 116 C124 108 129 102 136 102 C143 102 148 108 148 116 Z', 1),
           light('M136 109 C136 113 130 113 130 109 C130 105 136 105 136 109 Z'),
           { d: 'M61 94 C98 69 151 66 192 98', width: 1.12 }),
      step('Reparte las pestañas en abanico. Haz más largas las del extremo exterior y más delicadas las cercanas a la nariz. Completa la ceja y borra las guías.',
           'Расположите ресницы веером. У внешнего уголка сделайте их длиннее, а у носа — тоньше. Дорисуйте бровь и уберите направляющие.',
           lash(46, 110.9, 34, 109, 27, 102, 2.45),
           lash(54, 106.5, 39, 101, 33, 89, 3.25),
           lash(64, 101.7, 51, 96, 42, 82, 3.6),
           lash(75, 97.3, 64, 91, 58, 78, 3.6),
           lash(87, 93.4, 77, 84, 74, 73, 3.4),
           lash(100, 90.5, 93, 82, 93, 72, 3),
           lash(114, 88.7, 109, 80, 110, 72, 2.7),
           lash(128, 88.4, 126, 81, 129, 74, 2.4),
           lash(143, 89.4, 144, 82, 147, 76, 2.15),
           lash(158, 92.1, 160, 86, 164, 82, 1.85),
           lash(173, 97.1, 177, 92, 181, 90, 1.6),
           lash(186, 103.4, 190, 99, 193, 98, 1.35),
           lash(51, 123.6, 46, 127, 40, 128, 1.65),
           lash(62, 130.9, 57, 137, 51, 137, 1.85),
           lash(73, 137.4, 68, 144, 62, 145, 1.95),
           lash(85, 143.4, 81, 150, 75, 152, 1.85),
           lash(98, 148.4, 94, 155, 90, 157, 1.7),
           lash(114, 152.1, 111, 158, 107, 160, 1.5),
           lash(131, 153.1, 130, 158, 127, 160, 1.3),
           { d: 'M48 72 C91 47 151 43 198 70 M60 68 C106 51 151 49 189 65 M151 54 Q164 52 175 58 M163 57 Q177 57 188 64 M174 60 Q187 60 195 67', width: 1.55 },
           { d: 'M229 88 C226 103 230 114 242 131', width: 1.08 })
    ]
  ], {
    es: 'Compara las tres aberturas. Dibuja de nuevo el ojo de perfil y comprueba cuánto se estrecha el iris al girar la cabeza.',
    ru: 'Сравните три разреза глаза. Нарисуйте его в профиль ещё раз и проверьте, насколько сужается радужка при повороте головы.'
  });

  add('nariz', { es: 'Dibujar una nariz en tres vistas', ru: 'Как нарисовать нос в трёх ракурсах' }, {
    es: 'Construye una nariz de frente, de perfil y en tres cuartos. Usa líneas suaves para mostrar el puente, la punta y las aletas.',
    ru: 'Постройте нос анфас, в профиль и в три четверти. Мягкими линиями покажите спинку, кончик и крылья носа.'
  }, [
    [
      step('Marca un eje vertical. Indica con una horizontal el ancho de las aletas y deja la punta un poco más arriba.',
           'Проведите вертикальную ось. Горизонталью отметьте ширину крыльев, а кончик расположите немного выше.',
           guide('M130 42 L130 206'), guide('M77 159 L181 159'), guide('M100 133 L159 133')),
      step('Sugiere el puente con un lado más marcado y el otro más tenue. Detén las líneas antes de llegar al centro iluminado.',
           'Наметьте спинку носа: одну сторону обозначьте увереннее, другую — светлее. Прервите линии перед освещённой серединой.',
           { d: 'M105 54 C115 74 116 97 108 121', width: 1.65 },
           { d: 'M154 52 C147 73 145 95 150 113', width: 1 }),
      step('Dibuja las dos aletas con curvas pequeñas. Abre un poco más el lado que vas a sombrear.',
           'Нарисуйте оба крыла небольшими дугами. Чуть шире раскройте сторону, где будет тень.',
           'M99 130 C85 133 80 143 84 153 Q86 161 97 163',
           'M157 129 C171 131 180 140 177 151 Q175 158 165 161'),
      step('Redondea la punta y dibuja su base. Deja una pausa entre el volumen de la punta y las aletas.',
           'Скруглите кончик и наметьте основание. Оставьте просвет между объёмом кончика и крыльями.',
           { d: 'M114 124 C123 116 139 116 147 125', width: 1.05 },
           'M111 153 C115 161 121 171 130 171 C139 171 145 161 149 154'),
      step('Dibuja las fosas debajo de las aletas. Hazlas oscuras y estrechas, siguiendo la curva de la base.',
           'Нарисуйте ноздри под крыльями. Сделайте их узкими и тёмными, следуя дуге основания.',
           tone('M92 154 C95 146 108 145 113 158 C107 154 101 153 94 157 Z', .86),
           tone('M147 158 C153 147 165 145 169 152 Q168 157 164 156 Q155 153 147 158 Z', .86)),
      step('Añade una sombra fina debajo de la punta y en el lado del puente. Borra las guías y deja la parte alta de la punta clara.',
           'Добавьте лёгкую тень под кончиком и сбоку спинки. Уберите направляющие и оставьте верх кончика светлым.',
           tone('M98 140 C106 151 113 155 122 163 Q130 169 138 164 C149 154 155 146 163 140 Q162 149 150 159 Q144 174 130 174 C118 175 108 162 106 156 Z', .16),
           { d: 'M104 88 L100 105 M106 98 L102 113 M105 112 L102 123', width: .9 },
           { d: 'M135 173 Q137 180 141 183', width: .85 })
    ],
    [
      step('Ubica el comienzo del puente, la punta más saliente y el punto donde termina la base. Júntalos con guías suaves.',
           'Наметьте начало спинки, выступающий кончик и конец основания. Соедините их лёгкими направляющими.',
           guide('M111 53 L198 146 L153 177'), guide('M98 179 L200 179')),
      step('Dibuja el puente desde la frente hacia la punta. Deja que la silueta se curve de a poco.',
           'Проведите спинку ото лба к кончику. Постепенно меняйте кривизну силуэта.',
           { d: 'M116 46 C119 65 124 83 138 96 C152 108 173 116 188 130', width: 2 }),
      step('Redondea la punta, gira hacia abajo y acorta el trazo al llegar a la base.',
           'Скруглите кончик, поверните вниз и сократите линию у основания.',
           { d: 'M188 130 C204 141 201 152 188 159 C181 163 174 164 169 170 Q164 176 158 177', width: 2 }),
      step('Dibuja la aleta visible. Arranca arriba con un arco suave y deja que se abra antes de la fosa.',
           'Нарисуйте видимое крыло. Начните сверху мягкой дугой и раскройте её перед ноздрёй.',
           'M162 132 C148 126 134 132 130 144 C126 154 131 164 142 168 Q149 171 153 168'),
      step('Encaja la fosa bajo la aleta como una curva oscura. Traza un cambio de dirección pequeño donde empieza el surco del labio.',
           'Впишите ноздрю под крылом тёмной дугой. Слегка измените направление линии у начала желобка над губой.',
           tone('M139 159 C148 150 165 149 174 153 C178 156 176 158 171 159 C159 157 150 158 143 163 Z', .86),
           { d: 'M158 177 Q148 186 151 197', width: 1.14 }),
      step('Sombrea apenas el plano inferior, desde la aleta hacia la punta. Borra las guías y revisa el contorno.',
           'Слегка затените нижнюю плоскость от крыла к кончику. Уберите направляющие и проверьте контур.',
           tone('M133 149 C143 155 153 147 170 150 Q187 151 197 144 Q197 154 180 163 Q167 166 161 175 Q155 178 151 180 Q150 172 143 168 Q134 160 133 149 Z', .17),
           { d: 'M138 165 L141 170 M143 166 L146 172 M149 168 L151 174', width: .95 })
    ],
    [
      step('Desplaza la punta hacia la derecha y marca la base en diagonal. Deja más espacio para el lado cercano.',
           'Сместите кончик вправо и наметьте основание по диагонали. Оставьте больше места ближней стороне.',
           guide('M128 50 L162 155 L148 179'), guide('M87 154 L193 171')),
      step('Traza el lado visible del puente. Haz que se vaya curvando hacia la punta al acercarse a la base.',
           'Проведите видимую сторону спинки. У основания мягко изогните её к кончику.',
           { d: 'M139 48 C142 71 147 96 161 108 C176 122 190 135 189 146', width: 1.9 },
           { d: 'M113 61 C120 84 118 103 110 124', width: .95 }),
      step('Dibuja la aleta cercana con un arco amplio y la lejana con una curva más corta. Fíjate cómo la punta tapa parte de la que queda atrás.',
           'Нарисуйте ближнее крыло широкой дугой, дальнее — более короткой. Обратите внимание, как кончик скрывает часть дальнего крыла.',
           'M116 131 C105 126 92 137 93 149 C93 162 104 169 116 167',
           { d: 'M174 151 Q185 152 186 160 Q183 166 175 165', width: 1.25 }),
      step('Completa la punta con un arco suave y gíralo hacia la base. Evita cerrar con una línea fuerte la zona de luz.',
           'Завершите кончик мягкой дугой и поверните её к основанию. Оставьте освещённую область открытой.',
           { d: 'M145 126 Q160 119 171 131', width: 1.05 },
           { d: 'M189 146 C188 157 181 163 168 165 Q158 178 146 177 Q135 176 129 169', width: 1.8 }),
      step('Pon la fosa más ancha en la aleta cercana. Marca la otra apenas con un acento bajo la punta.',
           'Более широкую ноздрю поместите у ближнего крыла. Дальнюю обозначьте коротким акцентом под кончиком.',
           tone('M104 159 C114 149 127 153 136 166 C124 163 115 157 107 163 Z', .86),
           tone('M170 162 Q175 154 181 159 Q178 163 170 162 Z', .81)),
      step('Sombrea la base y deja una transición muy leve en el puente. Borra las guías y revisa qué lado queda más visible.',
           'Затените основание и сделайте очень мягкий переход на спинке. Уберите направляющие и проверьте, какая сторона видна лучше.',
           tone('M95 147 Q102 154 114 155 Q127 155 139 167 C150 173 157 163 169 157 Q183 155 188 147 Q188 161 169 166 Q160 176 148 179 Q136 179 126 168 Q106 164 101 161 Q95 155 95 147 Z', .16),
           { d: 'M116 98 L111 111 M118 109 L112 121 M118 119 L114 127 M147 180 Q145 185 147 189', width: .89 })
    ]
  ], {
    es: 'Compara el ancho de las aletas y cuánto sobresale la punta. En tres cuartos, la aleta cercana y la lejana ocupan espacios distintos.',
    ru: 'Сравните ширину крыльев и выступ кончика. В три четверти ближнее и дальнее крылья занимают разные по размеру участки.'
  });

  add('boca-femenina', { es: 'Dibujar una boca femenina en tres vistas', ru: 'Как нарисовать женские губы в трёх ракурсах' }, {
    es: 'Practica una sonrisa suave con los labios cerrados. Observa el arco de Cupido, el volumen del labio inferior y cómo se acorta la boca al girar.',
    ru: 'Потренируйтесь рисовать мягкую улыбку с сомкнутыми губами. Проследите галочку верхней губы, объём нижней и сокращение линии рта при повороте.'
  }, [
    [
      step('Ubica las comisuras, el centro de la boca y la altura de los labios. Levanta apenas la línea hacia los extremos.',
           'Наметьте уголки, центр рта и высоту губ. Слегка поднимите линию к краям.',
           guide('M32 118 Q132 142 231 116'), guide('M131 76 L131 190')),
      step('Dibuja la línea que separa los labios. Haz una ondulación corta en el centro y suaviza la presión hacia cada comisura.',
           'Проведите линию смыкания губ. Сделайте короткую волну в центре и ослабьте нажим к уголкам.',
           { d: 'M33 118 C62 124 89 122 110 128 Q122 134 133 130 Q145 125 156 128 C178 131 208 121 228 115', width: 2.25 }),
      step('Dale forma al labio superior. Haz dos curvas bajas junto al centro para el arco de Cupido.',
           'Придайте форму верхней губе. Обозначьте галочку двумя невысокими изгибами около центра.',
           'M33 118 C63 117 85 104 105 99 Q113 97 127 104 Q132 107 138 103 Q150 97 158 100 C174 104 196 118 228 115'),
      step('Redondea el labio de abajo con una curva ancha. Suaviza el trazo al llegar a los extremos.',
           'Скруглите нижнюю губу широкой дугой. Смягчите линию у уголков.',
           { d: 'M40 121 C58 129 73 153 104 161 C124 167 149 167 168 160 C195 151 210 128 224 118', width: 1.45 }),
      step('Conserva una franja clara en el labio inferior. Da un tono suave al labio superior y agrega líneas cortas que sigan su volumen.',
           'Оставьте светлую полоску на нижней губе. Слегка затените верхнюю и добавьте короткие штрихи по её объёму.',
           tone('M33 118 C63 117 85 104 105 99 Q113 97 127 104 Q132 107 138 103 Q150 97 158 100 C174 104 196 118 228 115 C208 121 178 131 156 128 Q145 125 133 130 Q122 134 110 128 C89 122 62 124 33 118 Z', .14),
           { d: 'M80 119 Q84 112 89 109 M97 123 Q100 113 104 107 M112 128 Q115 118 115 112 M151 125 Q148 117 146 111 M165 125 Q163 115 161 111 M176 124 Q175 117 171 113', width: .85 }),
      step('Marca un poco las comisuras y la sombra que va debajo de la boca. Borra las guías y comprueba la suavidad de la sonrisa.',
           'Слегка подчеркните уголки и тень подо ртом. Уберите направляющие и проверьте мягкость улыбки.',
           tone('M36 116 Q43 120 51 122 Q44 124 36 122 Q30 121 31 117 Z', .8),
           tone('M216 118 L229 112 Q234 112 231 117 Q224 121 216 120 Z', .8),
           { d: 'M112 173 Q134 180 155 173 M95 150 Q103 156 110 158 M146 161 Q152 156 156 153', width: .92 })
    ],
    [
      step('Indica dónde sobresalen los labios y dónde se encuentra la comisura visible. Haz dos marcas suaves para la altura.',
           'Наметьте выступ губ и положение видимого уголка. Легко отметьте высоту двумя штрихами.',
           guide('M199 63 L199 175'), guide('M103 123 Q141 129 201 121')),
      step('Baja desde la base de la nariz hacia el labio superior. Haz que el labio sobresalga con una curva corta.',
           'Спуститесь от основания носа к верхней губе. Обозначьте её выступ короткой дугой.',
           { d: 'M156 58 C160 72 163 83 176 90 C187 96 203 103 204 112 Q205 117 199 121', width: 1.93 }),
      step('Dibuja la unión de los labios desde la comisura hasta la punta. Deja la parte que sobresale un poco más alta.',
           'Проведите линию смыкания от уголка до выступа губ. Выступающую часть расположите немного выше.',
           { d: 'M104 129 C123 134 143 133 160 129 C174 126 179 121 199 121', width: 2.25 }),
      step('Redondea el labio de abajo. Recoge la línea hacia adentro antes de continuar hacia el mentón.',
           'Скруглите нижнюю губу. Перед подбородком заверните линию внутрь.',
           { d: 'M199 121 Q196 124 194 126 C198 130 201 135 198 142 C193 152 174 155 165 162 Q157 169 168 180 Q178 189 175 199', width: 1.75 },
           { d: 'M105 130 Q128 150 152 155 Q167 157 179 151', width: .92 }),
      step('Sugiere el volumen con sombras cortas cerca de la comisura y debajo del labio superior. Deja clara la parte más saliente.',
           'Покажите объём короткими тенями у уголка и под верхней губой. Оставьте самую выступающую часть светлой.',
           tone('M103 128 Q127 126 144 116 C163 104 179 107 196 117 L199 121 C179 121 174 126 160 129 C143 133 123 134 104 129 Z', .16),
           { d: 'M109 126 Q105 123 103 126 M122 128 Q129 122 135 120 M139 129 Q145 123 152 119 M161 127 Q166 122 170 119', width: 1.05 }),
      step('Agrega un arco leve bajo el labio inferior. Borra las guías y comprueba cómo cambia la dirección del contorno hacia el mentón.',
           'Добавьте лёгкую дугу под нижней губой. Уберите направляющие и проследите, как контур меняет направление к подбородку.',
           { d: 'M129 159 Q145 168 163 165 M164 153 Q170 151 175 147 M149 153 Q153 150 157 148', width: .9 })
    ],
    [
      step('Marca el centro desplazado hacia la derecha. Deja más distancia hasta la comisura cercana y recoge el lado que queda atrás.',
           'Сместите центр вправо. Оставьте больше места до ближнего уголка, а дальнюю сторону укоротите.',
           guide('M39 126 Q139 141 225 102'), guide('M154 76 L154 177')),
      step('Dibuja la línea donde se juntan los labios. Haz el primer tramo largo y deja que el segundo suba suavemente.',
           'Проведите линию смыкания губ. Первый участок сделайте длиннее, второй мягко поднимите.',
           { d: 'M40 126 C69 131 93 125 117 129 Q132 133 149 128 Q161 124 175 123 C194 122 208 114 227 103', width: 2.25 }),
      step('Dibuja el arco de Cupido. Acorta la curva que queda del lado de la comisura lejana.',
           'Нарисуйте галочку верхней губы. Укоротите дугу со стороны дальнего уголка.',
           'M40 126 C78 119 104 102 130 97 Q141 95 153 102 Q158 104 163 99 Q174 91 183 94 C197 99 210 108 227 103'),
      step('Abre la curva inferior en el lado cercano y hazla más corta al otro lado. Enlázala con las comisuras.',
           'Раскройте нижнюю дугу на ближней стороне и укоротите на дальней. Соедините её с уголками.',
           { d: 'M45 129 C65 135 81 153 114 157 C151 161 182 151 198 133 Q214 115 224 107', width: 1.45 }),
      step('Aplica un tono ligero arriba y deja un brillo abajo. Añade líneas cortas que sigan la forma, sobre todo cerca de los bordes.',
           'Слегка затените верхнюю губу и оставьте блик на нижней. Добавьте короткие штрихи по форме, особенно у краёв.',
           tone('M40 126 C78 119 104 102 130 97 Q141 95 153 102 Q158 104 163 99 Q174 91 183 94 C197 99 210 108 227 103 C208 114 194 122 175 123 Q161 124 149 128 Q132 133 117 129 C93 125 69 131 40 126 Z', .14),
           { d: 'M86 124 Q92 116 97 113 M113 127 Q119 116 125 108 M131 130 Q136 121 138 113 M177 121 Q173 110 170 106 M185 119 Q182 111 179 107', width: .85 }),
      step('Refuerza las comisuras con dos acentos pequeños y marca la sombra bajo el labio. Borra las guías.',
           'Подчеркните уголки двумя короткими акцентами и наметьте тень под губой. Уберите направляющие.',
           tone('M39 123 Q48 127 53 127 Q49 131 41 130 Q34 128 39 123 Z', .8),
           tone('M216 109 Q226 101 228 100 Q232 100 230 104 Q225 109 216 110 Z', .8),
           { d: 'M109 164 Q137 171 160 162 M98 150 Q106 154 112 154 M159 151 Q168 146 172 143', width: .94 })
    ]
  ], {
    es: 'Compara la sonrisa en las tres vistas. Mira cómo se desplaza el arco de Cupido y qué parte del labio se ve más ancha en cada ángulo.',
    ru: 'Сравните улыбку в трёх ракурсах. Проследите, как смещается галочка и какая часть губ выглядит шире в каждом ракурсе.'
  });
}());
