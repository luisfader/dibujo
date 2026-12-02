/* Luis Fader Arte — Retrato lineal de Luciana (nivel avanzado). */
(function () {
  const { path, dot } = window.G;
  const strokes = window.LUCIANA;
  const scale = 0.41;
  const ink = '#292522';
  const paper = '#fbf8f1';
  const coordinates = (x, y) => [175 + x * scale, 12 + (y - 135) * scale];
  const steps = [];

  // Las curvas de la referencia usan pares de coordenadas absolutas.
  function trace(group, options) {
    return strokes[group].map(([d, width, dur]) => {
      const curve = d.replace(/(\d+(?:\.\d+)?) (\d+(?:\.\d+)?)/g, (_, x, y) =>
        coordinates(Number(x), Number(y)).map(value => value.toFixed(1)).join(' '));
      return path(curve, { color: ink, width, dur, tip: width >= 1, ...options });
    });
  }

  function add(es, ru, group, options) {
    steps.push({ t: { es, ru }, draw: trace(group, options) });
  }

  add('Empieza con un óvalo y un eje suave. La cabeza de Luciana gira por encima del hombro. Deja espacio debajo del mentón para el cuello y el pelo.',
      'Начните с овала и лёгкой осевой линии. Лусиана смотрит через плечо. Оставьте под подбородком место для шеи и волос.',
      'headGuide', { kind: 'guide', color: null });
  add('Marca las alturas de los ojos, la base de la nariz y la boca. Las tres guías suben hacia la derecha del papel. Dibuja con poca presión para poder borrarlas.',
      'Наметьте уровни глаз, основания носа и рта. Все три направляющие поднимаются вправо. Рисуйте легко, чтобы потом их стереть.',
      'featureGuides', { kind: 'guide', color: null });
  add('Desde la raya, dibuja hacia ambos lados la línea donde el pelo se encuentra con la frente. Baja por la sien cercana con una curva larga.',
      'От пробора проведите в обе стороны линию роста волос. У ближнего виска опустите её плавной дугой.',
      'hairline');
  add('Sigue la silueta desde la sien del otro lado hasta el mentón. Al girar hacia la mandíbula, conserva la curva amplia de la mejilla cercana.',
      'Проведите контур от дальнего виска до подбородка. Переходя к челюсти, сохраните плавный изгиб ближней щеки.',
      'face');
  add('Une la sien y la mejilla. Agrega un trazo fino junto a ese borde para indicar el mechón que pasa por delante.',
      'Соедините височную линию со щекой. Рядом проведите тонкую линию передней пряди.',
      'temple');
  add('Dibuja la ceja del lado izquierdo del papel. Empieza por el arco y añade unos pocos trazos en la dirección del pelo. Afina el extremo que apunta a la sien.',
      'Нарисуйте бровь слева на листе. Начните с дуги и добавьте несколько штрихов по росту волосков. Сузьте кончик у виска.',
      'nearBrow');
  add('La otra ceja queda más alta y se ve más corta por el giro. Deja que su arco siga la inclinación de la guía.',
      'Дальняя бровь выше и кажется короче из-за поворота головы. Сверяйте её изгиб с наклонной направляющей.',
      'farBrow');
  add('Para el ojo más cercano, dibuja primero el párpado superior. Cierra la almendra con una curva más fina y agrega el pliegue que va por encima.',
      'У ближнего глаза сначала нарисуйте верхнее веко. Замкните миндалевидный контур более тонкой дугой и добавьте складку над веком.',
      'nearEye');
  add('Encaja el ojo del lado derecho del papel. Su abertura se estrecha al acercarse a la sien. Mantén liviana la línea inferior.',
      'Впишите глаз справа на листе. Его разрез сужается у виска. Нижнюю линию ведите с лёгким нажимом.',
      'farEye');
  add('Orienta ambos iris en la misma dirección. Adapta su tamaño a la perspectiva de cada ojo y deja que el párpado superior cubra parte de cada iris.',
      'Направьте обе радужки в одну сторону. Учитывайте перспективу каждого глаза и оставьте часть радужки под верхним веком.',
      'irises');
  steps.push({
    t: {
      es: 'Ubica las pupilas dentro de los iris. Deja un punto claro hacia arriba en cada una para que la mirada tenga brillo.',
      ru: 'Поместите зрачки внутри радужек. Оставьте в верхней части каждого небольшой светлый блик.'
    },
    draw: [
      dot(...coordinates(465, 574), { r: 4.85, color: ink }),
      dot(...coordinates(646, 490), { r: 3.95, color: ink }),
      dot(...coordinates(468, 570), { r: 1.08, color: paper }),
      dot(...coordinates(648.6, 486.6), { r: .88, color: paper })
    ]
  });
  add('Agrega las pestañas de a una. Haz más largas las del extremo del párpado superior y apenas insinúa las de abajo.',
      'Добавляйте ресницы по одной. У внешнего уголка верхнего века сделайте их чуть длиннее, а нижние лишь наметьте.',
      'lashes');
  add('Desde el entrecejo, lleva la curva del puente hacia la punta. En el lado iluminado basta con un par de trazos cortos.',
      'От переносицы проведите плавную линию к кончику носа. На освещённой стороне достаточно двух коротких штрихов.',
      'bridge');
  add('Dibuja la punta y el ala de la nariz. Marca el orificio con un arco breve y deja que las curvas de alrededor se pierdan poco a poco.',
      'Нарисуйте кончик и крыло носа. Ноздрю обозначьте короткой дугой, а соседние линии постепенно сведите на нет.',
      'nose');
  add('Traza la línea de encuentro de los labios y levanta apenas las comisuras. Sigue la inclinación de la cara para que la sonrisa se vea natural.',
      'Проведите линию смыкания губ и чуть приподнимите уголки рта. Учитывайте наклон головы, чтобы улыбка выглядела естественно.',
      'lipSeam');
  add('Marca el arco del labio superior y sugiere el volumen del inferior con una línea fina. Borra las guías de la cara para revisar la expresión.',
      'Обозначьте изгиб верхней губы и передайте объём нижней тонкой линией. Сотрите направляющие лица и проверьте выражение.',
      'lipOutline');
  steps.at(-1).erase = ['guide'];
  add('Dibuja las partes del cuello que asoman bajo el mentón. Detén los trazos al llegar a los mechones que cruzarán por delante.',
      'Нарисуйте видимые участки шеи под подбородком. Прервите линии там, где их перекроют передние пряди.',
      'neck');
  add('Traza la curva amplia del hombro y baja hacia el brazo. Una línea delgada por dentro indica dónde gira el volumen.',
      'Проведите широкую дугу плеча и опустите её к руке. Тонкой внутренней линией покажите поворот формы.',
      'shoulder');
  add('Sigue el hombro con el borde de la prenda. Deja una franja clara entre el borde de la tela y la piel.',
      'Проведите край одежды вдоль плеча. Оставьте светлый промежуток между краем ткани и кожей.',
      'garment');
  add('Dibuja el volumen del pelo en la parte alta. Desde la raya, recorre la coronilla y baja por el lado izquierdo con una línea larga.',
      'Наметьте объём волос на макушке. От пробора проведите длинную линию через макушку вниз по левой стороне.',
      'crown');
  add('Completa la caída del pelo por detrás. Cambia la dirección en las puntas para que algunas se separen del resto.',
      'Завершите силуэт волос за спиной. Меняйте направление у концов, чтобы отдельные пряди отделялись от общей массы.',
      'backHairOutline');
  add('Dibuja el mechón que pasa por debajo de la mandíbula y se curva sobre el hombro. Haz que se ensanche al cambiar de dirección.',
      'Нарисуйте прядь, которая проходит под челюстью и изгибается над плечом. На повороте сделайте её шире.',
      'frontLock');
  add('Separa el mechón en curvas largas. Acerca algunas líneas bajo la mejilla y ábrelas a medida que llegan al hombro.',
      'Разделите прядь длинными дугами. Сближайте линии под щекой и разводите их по мере приближения к плечу.',
      'frontLockDetail');
  add('Deja caer las puntas hacia abajo y hacia la derecha. Varía la longitud de las líneas y deja espacios blancos entre ellas.',
      'Опустите концы прядей вниз и вправо. Меняйте длину линий и оставляйте между ними светлые промежутки.',
      'frontTips');
  add('En el lado izquierdo, traza los mechones largos de atrás. Sigue sus curvas sin cruzar el contorno del hombro.',
      'Слева проведите длинные задние пряди. Следите, чтобы их линии не пересекали контур плеча.',
      'leftLengths');
  add('Vuelve a la raya y dibuja algunas líneas que nazcan allí y se separen hacia los lados. Los espacios blancos dan volumen al pelo.',
      'Вернитесь к пробору. Проведите от него несколько линий, расходящихся в стороны. Светлые промежутки придадут волосам объём.',
      'crownFlow');
  add('Dibuja los mechones que se ven del otro lado del cuello. Afina las líneas donde el pelo se aleja del rostro.',
      'Дорисуйте пряди по другую сторону шеи. Делайте линии тоньше там, где волосы отходят от лица.',
      'rightLengths');
  add('Termina con unos trazos finos en la sien y las puntas. Aleja el dibujo y revisa que la mirada y los labios se lean con claridad.',
      'В завершение добавьте несколько тонких штрихов у виска и на концах прядей. Отодвиньте рисунок и проверьте, хорошо ли читаются взгляд и губы.',
      'details');

  window.LESSONS.push({
    id: 'luciana',
    module: 'retrato',
    level: 'avanzado',
    title: { es: 'Retrato de Luciana', ru: 'Портрет Лусианы' },
    intro: {
      es: 'Dibuja a Luciana mirando por encima del hombro. Empieza con un lápiz HB y una goma. Si quieres repasar las líneas definitivas al final, usa un rotulador fino.',
      ru: 'Нарисуйте Лусиану, которая смотрит через плечо. Начните карандашом HB и возьмите ластик. Готовые линии можно обвести тонким линером.'
    },
    reference: 'img/luciana.webp',
    steps
  });
})();
