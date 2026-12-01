/* Luis Fader Arte — Natalia en Venecia, lección de dibujo lineal. */
(function () {
  const { path } = window.G;
  const scale = 0.39;
  const position = (x, y) => [188 + x * scale, 17 + y * scale];
  const stroke = (d, options) => path(d.replace(/(\d+(?:\.\d+)?) (\d+(?:\.\d+)?)/g, (_, x, y) =>
    position(Number(x), Number(y)).map(value => value.toFixed(1)).join(' ')), options);
  const guide = { kind: 'guide', width: 1.05, dur: 700 };
  const backdrop = { color: '#b6aea4', width: 0.8, dur: 490, tip: false };
  const steps = [];

  function add(es, ru, group, options = {}) {
    const lines = typeof group === 'number' ? window.NATALIA[group - 1] : group;
    const draw = lines.map(line => {
      const style = { width: 1.2, dur: 500, ...options };
      if (typeof line === 'string') return stroke(line, style);
      const [d, width, color] = line;
      return stroke(d, { ...style, width, ...(color ? { color } : {}) });
    });
    steps.push({ t: { es, ru }, draw });
  }

  add('Traza el eje de la figura del peinado al pie. Marca la inclinación de los hombros y la cintura. El torso gira y el rostro vuelve hacia quien mira.',
      'Проведите ось фигуры от макушки до стопы. Наметьте наклон плеч и линию талии. Корпус развёрнут, а лицо обращено к зрителю.', 1, guide);
  add('Encaja la cabeza en un óvalo y marca la línea oblicua de los ojos. Desde la cintura, abre dos guías para reservar sitio a toda la cola del vestido.',
      'Впишите голову в овал и наметьте наклонную линию глаз. От талии проведите две направляющие, оставляя место для всего шлейфа.', 2, guide);
  add('Dibuja el perfil visible de la cara. Une frente, mejilla y mentón con curvas suaves. Marca después los dos lados del cuello.',
      'Нарисуйте видимый контур лица. Плавно соедините лоб, щёку и подбородок. Затем обозначьте обе стороны шеи.', 3, { width: 1.35, dur: 820 });
  add('Ubica las cejas y los párpados. El ojo más alejado se ve un poco más estrecho por el giro de la cabeza.',
      'Наметьте брови и веки. Из-за поворота головы дальний глаз кажется чуть уже.', 4);
  add('Dibuja el iris parcialmente tapado por el párpado superior. Refuerza la pupila y añade unas pestañas finas para definir la mirada.',
      'Нарисуйте радужку, частично скрытую верхним веком. Подчеркните зрачок и добавьте несколько тонких ресниц.', 5, { width: .87, dur: 260 });
  add('Sugiere el puente y la punta de la nariz con trazos cortos. Para la sonrisa, da más peso a la línea entre los labios y levanta apenas la comisura visible. Indica el volumen del labio inferior con una curva suave.',
      'Наметьте переносицу и кончик носа короткими линиями. Сделайте линию между губами чуть выразительнее и слегка приподнимите видимый уголок рта. Объём нижней губы передайте мягкой дугой.', 6, { width: 1, dur: 400 });
  add('Deja asomar la oreja entre el pelo. Dibuja el pendiente con un pequeño motivo y una gota alargada que cuelgue de él.',
      'Покажите ухо между прядями. Нарисуйте серьгу в виде небольшого узора с подвеской-каплей.', 7, { width: .95, dur: 330 });
  add('Desde el hombro cercano, baja por los dos bordes del brazo. Haz una curva suave en el codo y estrecha el contorno hacia la muñeca.',
      'От ближнего плеча проведите две линии руки. Мягко обозначьте локоть и сузьте контур к запястью.', 8, { width: 1.45, dur: 1260 });
  add('Dibuja la mano que toma la tela. Empieza por el contorno y separa los dedos con trazos cortos siguiendo el gesto.',
      'Нарисуйте кисть, придерживающую ткань. Начните с контура и разделите пальцы короткими линиями по направлению жеста.', 9, { width: 1.05 });
  add('Completa el brazo del lado opuesto y la mano relajada. Empieza cada línea donde reaparece debajo del pelo.',
      'Дорисуйте дальнюю руку и свободно опущенную кисть. Начинайте линии там, где рука видна из-под волос.', 10);
  add('Dibuja el borde del vestido desde el hombro hasta la cintura. Interrumpe el tirante donde lo tapa el mechón y sugiere el omóplato con una curva liviana.',
      'Проведите край платья от плеча до талии. Прервите линию бретели там, где её скрывает прядь, и наметьте лопатку лёгкой дугой.', 11, { width: 1.25 });
  add('Abre la falda en dos grandes curvas. El borde de la izquierda se estira sobre el suelo. El de la derecha desciende primero y se ensancha después.',
      'Раскройте юбку двумя длинными кривыми. Левый край стелется по земле, правый сначала идёт вниз, а затем расширяется.', 12, { width: 1.45, dur: 1080 });
  add('Cierra el bajo de la falda con curvas de distintos tamaños. Deja abierto el tramo donde se verá el zapato.',
      'Замкните подол волнами разного размера. Оставьте промежуток там, где будет видна туфля.', 13, { width: 1.38, dur: 940 });
  add('En la abertura del vestido, dibuja el contorno de la pierna y el borde de la tela que la enmarca. Mantén las curvas suaves hasta el tobillo.',
      'В разрезе платья нарисуйте контур ноги и обрамляющий её край ткани. Ведите плавные линии до щиколотки.', 14, { width: 1.28, dur: 840 });
  add('Construye el zapato siguiendo la inclinación del pie. Dibuja la suela, el tacón, la tira delantera y la hebilla del tobillo.',
      'Постройте туфлю по наклону стопы. Нарисуйте подошву, каблук, передний ремешок и пряжку у щиколотки.', 15, { width: .98, dur: 400 });
  add('Marca la raya y el volumen del pelo en la parte alta. Desde la raíz, deja que los mechones cambien de dirección al rodear la frente.',
      'Наметьте пробор и общий объём волос на макушке. У корней меняйте направление прядей, чтобы они обрамляли лоб.', 16, { width: 1.45, dur: 760 });
  add('Baja con ondas a la izquierda del rostro. Alterna curvas largas y rizos cortos, dejando despejado el contorno del brazo.',
      'Спускайтесь волнами слева от лица. Чередуйте длинные дуги и короткие локоны, оставляя контур руки открытым.', 17, { width: 1.38, dur: 730 });
  add('Completa la silueta del pelo sobre la espalda. Deja que algunas puntas sobresalgan y que otras se vuelvan hacia el interior.',
      'Завершите силуэт волос на спине. Одни кончики выпустите наружу, другие заверните внутрь.', 18, { width: 1.38, dur: 640 });
  add('Agrega líneas finas desde la raya hasta las sienes. Júntalas donde el pelo se curva y deja espacios blancos donde recibe luz.',
      'Добавьте тонкие линии от пробора к вискам. Сближайте их на изгибах и оставляйте белые промежутки на свету.', 19, { width: .82, dur: 470 });
  add('Dentro de los mechones de la izquierda, dibuja líneas que acompañen el movimiento. Detén el trazo donde una onda cubre a otra.',
      'В левых прядях проведите линии по направлению движения. Прерывайте штрих там, где одна волна перекрывает другую.', 20, { width: .82, dur: 470 });
  add('Detalla las ondas sobre el hombro y en la parte alta de la espalda. Conserva franjas de papel blanco entre dos grupos de líneas.',
      'Уточните волны над плечом и в верхней части спины. Между группами линий оставьте белые полосы бумаги.', 21, { width: .82, dur: 480 });
  add('Termina el pelo con curvas en S y espirales abiertas. A medida que te acerques a las puntas, aligera la presión del lápiz.',
      'Завершите волосы S-образными линиями и открытыми спиралями. У самых кончиков ослабьте нажим карандаша.', 22, { width: .82, dur: 490 });
  add('Haz converger los primeros pliegues en la mano que sujeta la tela. A partir de ese punto, abre las líneas hacia la cintura y hacia abajo.',
      'Сведите первые складки к кисти, которая держит ткань. От неё разведите линии вверх к талии и вниз.', 23, { width: .95 });
  add('Traza varios pliegues desde la mano hasta la cola izquierda. Deja respirar la tela con curvas largas y espacios irregulares entre ellas.',
      'Проведите несколько складок от кисти к левому краю шлейфа. Ведите длинные кривые, оставляя между ними промежутки разной ширины.', 24, { width: .94, dur: 770 });
  add('A la derecha, los pliegues nacen en la cintura y se separan al tocar el suelo. Varía la presión para sugerir qué bordes quedan más cerca.',
      'Справа складки начинаются у талии и расходятся у земли. Меняйте нажим, чтобы показать, какие края ближе.', 25, { width: .96, dur: 790 });
  add('Agrega vueltas suaves al bajo, donde la tela se dobla sobre sí misma. Repite solo algunos bordes para sugerir su grosor.',
      'Добавьте мягкие завитки по подолу, где ткань подворачивается. Продублируйте лишь отдельные края, чтобы передать толщину.', 26, { width: .88 });
  add('Las líneas detrás de la pierna corresponden a otra capa de tela. Hazlas más finas y cercanas entre sí para darle profundidad a la abertura.',
      'Линии за ногой относятся к внутреннему слою ткани. Сделайте их тоньше и ближе друг к другу, чтобы обозначить глубину разреза.', 27, { width: .73 });
  add('Detalla el corpiño con hojas pequeñas y líneas curvas. Mantén estos detalles más finos que el contorno del vestido.',
      'Украсьте лиф небольшими листьями и завитками. Эти детали рисуйте тоньше контура платья.', 28, { width: .76, dur: 350 });

  function star(x, y, height, width) {
    return `M${x} ${y-height} L${x+2} ${y-3} L${x+width} ${y-5} L${x+3} ${y} L${x+width} ${y+4} L${x+1} ${y+3} L${x-1} ${y+height} L${x-3} ${y+2} L${x-width} ${y+5} L${x-4} ${y} L${x-width} ${y-4} L${x-2} ${y-3} Z`;
  }
  add('Distribuye algunas estrellas bordadas a lo largo de los pliegues. Cambia su tamaño y deja bastante espacio entre ellas. Ahora puedes borrar las guías.',
      'Расположите несколько вышитых звёзд вдоль складок. Меняйте их размер и оставляйте между ними достаточно места. Теперь сотрите направляющие.',
      [[609,619,11,7],[581,694,12,8],[580,791,13,9],[483,898,11,8],[461,984,12,9],[436,1061,12,8],[392,1202,13,9]].map(p => star(...p)),
      { width: .76, dur: 300 });
  steps.at(-1).erase = ['guide'];

  add('Al fondo, dibuja los aleros y las bases de los edificios de la izquierda con poca presión. Dirige las líneas de la calle hacia el centro del canal.',
      'На заднем плане лёгким нажимом наметьте карнизы и основания домов слева. Направляйте линии улицы к середине канала.', 29, backdrop);
  add('Añade las fachadas de la derecha. Separa los pisos con unas pocas líneas y deja que todo el fondo se interrumpa al llegar al pelo de Natalia.',
      'Добавьте фасады справа. Разделите этажи несколькими линиями и прерывайте фон там, где начинается силуэт волос Натальи.', 30, backdrop);

  function arch(x, y, w, h) {
    return `M${x} ${y+h} L${x} ${y+w} Q${x} ${y+4} ${x+w/2} ${y} Q${x+w} ${y+4} ${x+w} ${y+w} L${x+w} ${y+h} Z`;
  }
  add('Dibuja ventanas en arco. Las que están más cerca son altas y separadas. A lo lejos se achican y quedan más juntas.',
      'Нарисуйте арочные окна. Ближние окна выше, а промежутки между ними шире. Вдали окна уменьшаются и сближаются.',
      [[27,324,13,51],[53,335,12,48],[76,344,11,46],[102,350,13,51],[129,366,11,46],[155,379,11,40],[180,393,9,38],[211,423,8,35],
       [44,475,21,75],[114,461,15,84],[145,462,14,82],[173,468,12,76],[259,456,8,29],[281,464,8,25],[303,475,7,23],
       [864,424,8,31],[903,387,11,42],[928,378,12,42],[954,363,12,48],[988,328,14,54],[1014,314,14,57],[1041,302,15,59],
       [912,479,13,57],[942,466,14,68],[993,449,16,85],[1026,435,16,98],[1050,424,14,107]].map(p => arch(...p)),
      { ...backdrop, dur: 270, lag: 90 });
  add('En el centro lejano, sugiere la cúpula y su reflejo con curvas pálidas. Mantén el cielo y casi toda el agua en blanco.',
      'Вдали по центру лёгкими дугами наметьте купол и его отражение. Оставьте небо и почти всю воду белыми.', 31, backdrop);
  const ripples = [
    [23,583,64],[122,579,65],[195,588,72],[275,597,82],[315,610,104],[232,633,101],
    [865,597,61],[935,623,112],[903,653,77],[48,810,100],[140,817,115],[161,826,98],
    [127,838,96],[139,848,115],[97,861,84],[125,879,69],[87,898,59],[81,917,36],
    [341,550,48],[363,559,58],[315,568,78]
  ].map(([x,y,w]) => `M${x} ${y} Q${x+Math.round(w/2)} ${y-3} ${x+w} ${y}`);
  steps.at(-1).draw.push(...ripples.slice(-3).map(d => stroke(d, { ...backdrop, dur: 250 })));

  add('Traza primero el hierro curvo de la proa y luego el casco. La curva baja cerca de la proa y se eleva suavemente hacia el asiento.',
      'Сначала нарисуйте изогнутый носовой гребень гондолы, затем корпус. Его линия опускается у носа и плавно поднимается к сиденью.', 32, { ...backdrop, color:'#8e857b', width: 1.05 });
  add('Añade el asiento y tres líneas paralelas al borde del casco. Conserva el interior de la góndola claro para que permanezca en segundo plano.',
      'Добавьте сиденье и три линии вдоль борта. Оставьте гондолу светлой, чтобы она оставалась на втором плане.', 33, { ...backdrop, color:'#a69b90', width: .85 });
  add('Sugiere el agua con rayas casi horizontales, cortas a lo lejos y más largas junto a la góndola. Deja espacios de papel entre los reflejos.',
      'Передайте воду почти горизонтальными штрихами: короткими вдали и более длинными у гондолы. Оставляйте белые промежутки между отражениями.',
      ripples.slice(0,-3), { ...backdrop, dur: 220, lag: 85 });
  add('Marca unas juntas discretas en la piedra bajo el zapato y el vestido. Compara tu versión con la ilustración completa y revisa que la mirada siga siendo lo primero que se ve.',
      'Наметьте несколько швов каменной мостовой под туфлей и платьем. Сравните рисунок с образцом и убедитесь, что взгляд Натальи по-прежнему первым привлекает внимание.',
      ['M427 1379 L521 1379','M439 1393 L522 1392','M645 1396 L719 1397','M901 1414 L1051 1412',
       'M497 1366 L479 1379','M488 1381 L469 1392','M672 1397 L661 1409','M520 1410 L663 1409','M511 1410 L495 1422',
       'M45 1413 L137 1410','M155 1402 L144 1411','M870 1423 L1000 1421'], { ...backdrop, dur: 270 });

  window.LESSONS.push({
    id: 'natalia',
    module: 'retrato',
    level: 'avanzado',
    title: { es: 'Natalia en Venecia', ru: 'Наталья в Венеции' },
    intro: {
      es: 'Dibuja a Natalia junto al canal, con un vestido largo bordado de estrellas. Empieza por el gesto de la figura y termina con la góndola y Venecia en líneas claras. Puedes abrir la ilustración completa de referencia antes de empezar o al terminar.',
      ru: 'Нарисуйте Наталью у канала в длинном платье со звёздной вышивкой. Начните с позы и закончите лёгкими линиями гондолы и Венеции. Иллюстрацию-образец можно открыть в начале и в конце урока.'
    },
    reference: 'img/natalia.webp',
    steps
  });
})();
