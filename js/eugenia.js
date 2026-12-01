/* Luis Fader Arte — Retrato lineal de Eugenia (nivel avanzado). */
(function () {
  const { path, dot } = window.G;
  const strokes = window.EUGENIA;
  const ink = '#282421';
  const leafInk = '#605b55';
  const paper = '#fbf8f1';
  const scale = 0.391;
  const position = (x, y) => [181.5 + x * scale, 10 + (y - 50) * scale];
  const steps = [];

  // Todas las curvas del dibujo están en coordenadas absolutas de la referencia.
  function onBoard(d) {
    return d.replace(/(\d+(?:\.\d+)?) (\d+(?:\.\d+)?)/g, (_, x, y) =>
      position(Number(x), Number(y)).map(n => n.toFixed(1)).join(' '));
  }

  const guide = { kind: 'guide', color: null };
  const behindLeaf = { minus: [onBoard(strokes.leafOutline[0][0])] };
  const behindPendant = {
    minus: [onBoard(strokes.pendantLink[2][0]) + ' Z', onBoard(strokes.pendant[0][0])]
  };

  function add(es, ru, group, style) {
    const draw = strokes[group].map(([d, width, dur]) =>
      path(onBoard(d), { color: ink, width, dur, tip: width >= 1, ...style }));
    steps.push({ t: { es, ru }, draw });
  }

  add('Empieza con un óvalo y un eje suave desplazado hacia la izquierda del papel. Deja espacio debajo para el hombro y a ambos lados para la melena.',
      'Начните с овала и лёгкой оси, смещённой влево. Оставьте место для плеча внизу и для волос по бокам.',
      'headGuide', guide);
  add('Marca las alturas del ojo, la base de la nariz y la boca. La guía de los labios baja un poco hacia la derecha del papel.',
      'Наметьте уровни глаза, основания носа и рта. Линия губ слегка опускается вправо.',
      'proportions', guide);
  add('Dibuja el perfil dentado de la hoja grande. Su punta tapa parte del ojo que queda a la izquierda del papel y te indica dónde interrumpir el rostro.',
      'Нарисуйте зубчатый контур большого листа. Нижний кончик частично прикрывает глаз слева и показывает, где прервать линию лица.',
      'leafOutline', { color: leafInk });
  add('Traza la mejilla que aparece debajo de la hoja. Baja con una curva suave desde la sien. También asoma un tramo corto junto al puente de la nariz.',
      'Обведите щёку, видимую под листом. Опустите плавную линию от виска. Рядом с переносицей оставьте короткий видимый участок.',
      'cheek', behindLeaf);
  add('Desde el mentón, lleva una curva amplia por la mandíbula hasta la oreja. La curva se hace más vertical al acercarse a ella.',
      'От подбородка проведите широкую дугу челюсти к уху. Возле уха линия становится более вертикальной.',
      'jaw');
  add('Dibuja el párpado superior del ojo visible. El arco sube rápido junto a la nariz y desciende hacia el flequillo.',
      'Нарисуйте верхнее веко видимого глаза. Дуга круто поднимается у носа и опускается к чёлке.',
      'upperLid');
  add('Cierra el ojo con una curva inferior más fina. Agrega un pliegue breve debajo y deja un rincón pequeño junto a la nariz.',
      'Замкните глаз более тонкой нижней дугой. Добавьте короткую складку под веком и обозначьте небольшой внутренний уголок глаза.',
      'lowerLid');
  add('Insinúa el otro ojo con tres trazos cortos en el hueco entre la hoja y la nariz. El borde de la hoja corta los párpados.',
      'Наметьте второй глаз тремя короткими штрихами в просвете между листом и носом. Край листа закрывает часть век.',
      'farEye', behindLeaf);
  add('Coloca el iris hacia la derecha del ojo, del lado del flequillo. Dibuja solo los tramos visibles entre ambos párpados.',
      'Расположите радужку ближе к правому краю глаза, со стороны чёлки. Проведите только видимые участки между веками.',
      'iris');
  steps.push({
    t: {
      es: 'Dibuja la pupila dentro del iris. Reserva dos brillos pequeños hacia arriba para mantener viva la mirada de reojo.',
      ru: 'Нарисуйте зрачок внутри радужки. Оставьте два небольших блика в его верхней части, чтобы оживить взгляд искоса.'
    },
    draw: [
      dot(...position(516, 602), { r: 4.65, color: ink }),
      dot(...position(512.2, 596.5), { r: 1.12, color: paper }),
      dot(...position(518.8, 598.9), { r: .56, color: paper })
    ]
  });
  add('Agrega las pestañas de a una. Cerca del flequillo, abre apenas los trazos hacia el costado.',
      'Добавляйте ресницы по одной. У чёлки слегка отведите штрихи в сторону.',
      'lashes');
  add('Traza la ceja baja y bien definida. Sigue su arco con líneas finas en la dirección del pelo y afina el extremo junto al flequillo.',
      'Наметьте низкую, выразительную бровь. Проведите тонкие линии по росту волосков и сузьте кончик у чёлки.',
      'brow');
  add('Baja por el puente de la nariz desde el borde de la hoja. La línea se inclina hacia la izquierda al acercarse a la punta.',
      'Проведите линию переносицы вниз от края листа. У кончика носа линия отклоняется влево.',
      'noseBridge', behindLeaf);
  add('Dibuja la punta redondeada y dos curvas cortas para el ala y el orificio. Aligera los trazos que van hacia la mejilla.',
      'Нарисуйте округлый кончик и две короткие дуги для крыла носа и ноздри. Ослабьте нажим по мере приближения к щеке.',
      'noseTip');
  add('Traza la línea entre los labios. La comisura de la izquierda se curva hacia arriba y la otra se afina hacia la mejilla.',
      'Проведите линию смыкания губ. Левый уголок слегка загните вверх, а другой плавно сведите на нет у щеки.',
      'mouthSeam');
  add('Marca el arco del labio superior y deja una curva más fina para el labio inferior. Unos trazos breves ayudan a sugerir el volumen.',
      'Обозначьте изгиб верхней губы, а нижнюю передайте более тонкой дугой. Несколько коротких штрихов помогут показать объём.',
      'lips');
  steps.push({
    t: {
      es: 'Marca el lunar debajo del ojo y borra las guías. Mira la expresión completa antes de seguir con la oreja.',
      ru: 'Отметьте родинку под глазом и сотрите направляющие. Посмотрите на выражение лица, прежде чем рисовать ухо.'
    },
    erase: ['guide'],
    draw: [dot(...position(575, 674), { r: 1.12, color: ink })]
  });
  add('Dibuja la oreja que asoma entre el flequillo y la melena. El contorno es más amplio arriba y se cierra suavemente en el lóbulo.',
      'Нарисуйте ухо, видимое между чёлкой и волосами. Сверху контур шире, а внизу плавно замыкается у мочки.',
      'earOutline');
  add('Agrega los pliegues de la oreja con curvas más livianas. Deja puntos de unión claros desde el borde hacia el centro.',
      'Более лёгкими дугами обозначьте складки уха. Наметьте, где линии идут от края к центру.',
      'earFolds');
  add('Dibuja el botón del pendiente sobre el lóbulo. Desde allí, baja con la pieza pequeña en forma de rombo.',
      'Наметьте маленькое крепление серьги на мочке. От него проведите вниз небольшую подвеску в форме ромба.',
      'pendantLink');
  add('Completa el pendiente con una gota alargada y otra más pequeña por dentro. Recuerda que ambas cuelgan hacia abajo.',
      'Дорисуйте удлинённую каплю и ещё одну, поменьше, внутри. Обе подвески направлены вниз.',
      'pendant');
  add('Agrega el motivo del centro del pendiente con trazos cortos. Usa una línea fina para que se distinga entre los mechones.',
      'Короткими тонкими линиями нарисуйте узор в центре серьги, чтобы он читался между прядями.',
      'pendantDetail');
  add('Dibuja el tramo de cuello que se ve debajo de la mandíbula. Interrumpe la línea donde se meterá por detrás del pelo.',
      'Нарисуйте видимый участок шеи под челюстью. Прервите линию там, где шея скрывается за волосами.',
      'neck');
  add('Traza el arco del hombro y el borde de la blusa. La abertura en la espalda forma una V suave debajo de la melena.',
      'Проведите дугу плеча и край блузки. На спине под волосами виден мягкий V-образный вырез.',
      'shoulder');
  add('Marca la coronilla con una curva larga y redondeada. Deja que el contorno desaparezca al pasar detrás de la hoja.',
      'Наметьте макушку длинной округлой линией. Прервите контур там, где он проходит за листом.',
      'crown', behindLeaf);
  add('Desde la raya, dibuja el borde del flequillo que cruza la frente y cae hacia la oreja. El mechón del otro lado queda cortado por la hoja.',
      'От пробора проведите край чёлки через лоб к уху. Прядь с другой стороны прерывается у листа.',
      'fringe', behindLeaf);
  add('Divide el flequillo en mechones curvos. Empieza cerca de la raya y deja un espacio claro entre las curvas que se abren hacia la oreja.',
      'Разделите чёлку на изогнутые пряди. Начинайте у пробора и оставляйте светлые промежутки между дугами, расходящимися к уху.',
      'fringeLocks');
  add('Dibuja los mechones cortos que se ven alrededor de la hoja. Sigue la misma caída y detén cada línea justo en el borde dentado.',
      'Нарисуйте короткие участки прядей вокруг листа. Следуйте направлению волос и останавливайте линии у зубчатого края.',
      'toLeaves', behindLeaf);
  add('Sigue la redondez de la cabeza con líneas largas en la parte alta. Junta algunas cerca de la raya y separa las que bajan al costado.',
      'Длинными линиями передайте округлость головы сверху. Сближайте их возле пробора и разводите по бокам.',
      'crownLocks', behindLeaf);
  add('Dibuja el contorno de la melena del lado izquierdo del papel. Al bajar, la curva se mete hacia el mentón y vuelve a abrirse hacia el hombro.',
      'Нарисуйте силуэт волос слева на листе. Внизу линия загибается к подбородку, а затем снова расширяется к плечу.',
      'leftOutline', behindLeaf);
  add('Completa esa parte de la melena con líneas que caen juntas y se curvan al final. Varía la longitud para que las puntas se vean naturales.',
      'Дорисуйте эту часть волос плавными линиями, которые загибаются на концах. Меняйте их длину, чтобы пряди выглядели естественно.',
      'leftLocks');
  add('En el otro lado, baja desde la coronilla y redondea el contorno de la melena hacia la nuca. La masa de pelo abraza el hombro.',
      'С другой стороны опустите линию от макушки и округлите силуэт волос к затылку. Волосы огибают плечо.',
      'rightOutline', behindPendant);
  add('Traza los mechones largos del lado del pendiente. Acompaña el giro de cada curva por detrás de la oreja y deja que las puntas se acerquen.',
      'Проведите длинные пряди со стороны серьги. Следуйте их изгибу за ухом и сближайте концы.',
      'rightLocks', behindPendant);
  add('Dibuja las puntas que se vuelven hacia el cuello. Deja que cada mechón empiece con una curva amplia y termine en un trazo fino.',
      'Нарисуйте кончики прядей, загибающиеся к шее. Начинайте широкой дугой и заканчивайте тонкой линией.',
      'neckCurls');
  add('Agrega el nervio principal de la hoja y algunas ramificaciones. Lleva cada línea hacia una punta distinta.',
      'Проведите главную жилку листа и несколько ответвлений. Направьте каждую линию к отдельному выступу.',
      'leafVeins', { color: leafInk, lag: 510 });
  add('Acompaña el retrato con unas hojas pequeñas en líneas claras. Deja aire alrededor de la cara para que lo primero que se vea sea la mirada.',
      'Дополните портрет небольшими листьями, проведёнными лёгкими линиями. Оставьте свободное пространство вокруг лица, чтобы первым замечался взгляд.',
      'backgroundLeaves', { color: '#988f85', lag: 430 });
  add('Termina con unos trazos finos en el flequillo, junto a la oreja y en las puntas. Aleja el dibujo y comprueba que la mirada, los labios y el pendiente se distingan.',
      'Закончите несколькими тонкими штрихами у чёлки, возле уха и на концах волос. Отодвиньте рисунок и проверьте, хорошо ли читаются взгляд, губы и серьга.',
      'details');

  window.LESSONS.push({
    id: 'eugenia', module: 'retrato', level: 'avanzado',
    title: { es: 'Retrato de Eugenia', ru: 'Портрет Евгении' },
    intro: {
      es: 'Dibuja a Eugenia mirando de reojo por encima del hombro. Trabaja con lápiz HB y una goma. Empieza por el encaje y sigue el flequillo, el pendiente y la hoja que tapa parte de la cara.',
      ru: 'Нарисуйте Евгению, смотрящую искоса через плечо. Возьмите карандаш HB и ластик. Начните с построения, затем нарисуйте чёлку, серьгу и лист, закрывающий часть лица.'
    },
    reference: 'img/eugenia.webp',
    steps
  });
})();
