/* Luis Fader Arte — El bogatir, dibujo lineal paso a paso. */
(function () {
  const { path } = window.G;
  const strokes = window.BOGATIR;
  const scale = 0.96;

  function onBoard(d) {
    return d.replace(/(\d+(?:\.\d+)?) (\d+(?:\.\d+)?)/g, (_, x, y) =>
      `${(22 + Number(x) * scale).toFixed(1)} ${(23 + (Number(y) - 72) * scale).toFixed(1)}`);
  }

  const instructions = [
    ['headGuide', 'Encaja la cabeza con un óvalo y un eje inclinado. Marca la altura de los ojos con una curva suave.',
      'Наметьте голову овалом и наклонной осью. Мягкой дугой обозначьте уровень глаз.'],
    ['gestureGuide', 'Marca la dirección del brazo doblado y la línea de los hombros. Deja espacio a la derecha para el escudo.',
      'Наметьте направление согнутой руки и линию плеч. Оставьте справа место для щита.'],
    ['fingers', 'Traza la parte superior de la mano alzada. Alarga el índice sobre la frente y redondea la punta.',
      'Обведите верх поднятой кисти. Вытяните указательный палец над лбом и скруглите его кончик.'],
    ['curledFingers', 'Debajo del índice, separa los otros dedos con curvas cortas. Cada línea termina donde un dedo tapa al siguiente.',
      'Под указательным пальцем обозначьте остальные пальцы короткими дугами. Прерывайте линии там, где пальцы перекрывают друг друга.'],
    ['wrist', 'Une la mano con la muñeca. Dibuja el borde curvo del guante y continúa con el contorno ancho del antebrazo.',
      'Соедините кисть с запястьем. Наметьте изогнутый край перчатки и широкий контур предплечья.'],
    ['gauntlet', 'Agrega las uniones y pliegues del guante. Sigue la forma del antebrazo con pocas líneas.',
      'Добавьте стыки и складки перчатки. Несколькими линиями подчеркните форму предплечья.'],
    ['finial', 'En lo alto del casco dibuja el remate pequeño, con un cuello delgado bajo la punta.',
      'На вершине шлема нарисуйте небольшое навершие с тонким основанием.'],
    ['dome', 'Baja desde el remate con dos curvas para formar la cúpula. Interrumpe la de la izquierda cuando llega a la mano.',
      'Проведите две дуги от навершия вниз, чтобы получить купол. Слева прервите линию у кисти.'],
    ['band', 'Dibuja la banda del casco con dos arcos suaves. El borde inferior baja más del lado de la oreja.',
      'Нарисуйте обод шлема двумя плавными дугами. Нижний край опускается ближе к уху.'],
    ['studs', 'Coloca los adornos en forma de rombo siguiendo la curva del metal. Hazlos más pequeños al alejarse.',
      'Расположите ромбовидные украшения вдоль изгиба металла. Дальние сделайте меньше.'],
    ['temples', 'Marca la sien bajo el casco y la oreja que asoma del lado derecho del papel.',
      'Наметьте висок под шлемом и ухо, видимое справа на листе.'],
    ['brows', 'Dibuja las cejas cerca de la banda. La más lejana es más corta por el giro de la cabeza.',
      'Нарисуйте брови рядом с ободом. Из-за поворота головы дальняя бровь кажется короче.'],
    ['nearEye', 'Dibuja el ojo más cercano con un párpado superior firme. Añade el inferior y un pliegue más liviano.',
      'У ближнего глаза подчеркните верхнее веко. Затем проведите нижнее веко и лёгкую складку.'],
    ['farEye', 'Repite la forma en el ojo más lejano. Compara los dos con la guía y deja este un poco más estrecho.',
      'Повторите форму у дальнего глаза. Сверьте оба глаза с направляющей и сделайте дальний чуть уже.'],
    ['irises', 'Orienta los iris hacia la izquierda del papel. Deja que el párpado superior tape una parte de cada uno.',
      'Направьте взгляд влево по листу. Верхнее веко должно частично перекрывать каждую радужку.'],
    ['nose', 'Baja por el puente de la nariz y redondea la punta. Dos curvas pequeñas completan el ala y el orificio.',
      'Проведите линию переносицы и округлите кончик носа. Две короткие дуги обозначат крыло и ноздрю.'],
    ['mouth', 'Con un trazo corto, marca la línea entre los labios. La boca queda recogida debajo del bigote.',
      'Коротким штрихом наметьте линию смыкания губ. Рот лишь слегка виден под усами.'],
    ['moustache', 'Separa los dos lados del bigote debajo de la nariz. Lleva las puntas hacia las mejillas.',
      'Разделите усы на две половины под носом. Направьте кончики к щекам.'],
    ['beardEdge', 'Dibuja el contorno de la barba desde las mejillas hasta el mentón. Redondea las puntas a distintas alturas.',
      'Обведите бороду от щёк до подбородка. Скруглите концы прядей на разной высоте.'],
    ['beardLeft', 'En la mitad izquierda de la barba, añade mechones que bajen juntos y se abran al final.',
      'В левой половине бороды проведите пряди, которые идут вместе, а у концов расходятся.'],
    ['beardRight', 'Completa la barba con curvas hacia la derecha del papel. Ya puedes borrar las guías de construcción.',
      'Завершите бороду дугами вправо. Теперь можно стереть вспомогательные линии.'],
    ['raisedSleeve', 'Redondea el codo que queda a la izquierda y lleva la manga hacia el hombro. Deja que se ensanche al doblarse.',
      'Скруглите локоть слева и продолжите рукав к плечу. У сгиба рукав становится шире.'],
    ['sleeveFolds', 'Con pocas curvas, marca los pliegues que nacen en el codo. Deja espacios de papel para que se lea la forma.',
      'Несколькими дугами наметьте складки от локтя. Оставьте между ними просветы, чтобы форма легко читалась.'],
    ['torso', 'Continúa desde la manga hacia el costado del torso. Del otro lado, baja desde la barba por la curva del hombro.',
      'Продолжите линию от рукава к боку туловища. С другой стороны проведите её от бороды по изгибу плеча.'],
    ['frontSeams', 'Traza el borde de la prenda sobre el pecho. Sus curvas siguen el giro del cuerpo.',
      'Наметьте край одежды на груди. Его изгибы повторяют поворот туловища.'],
    ['rightSleeve', 'Añade algunos pliegues a la manga del otro lado. Sepáralos y cambia su longitud.',
      'Добавьте несколько складок на втором рукаве. Оставляйте промежутки и меняйте длину линий.'],
    ['shieldOuter', 'Dibuja el borde visible del escudo. Empieza en la punta y baja por fuera del hombro.',
      'Нарисуйте видимый край щита. Начните с острия и ведите линию вниз за плечом.'],
    ['shieldRim', 'Añade el reborde del escudo con una curva paralela. Marca unos remaches pequeños y separados.',
      'Параллельной дугой обозначьте обод щита. Добавьте несколько небольших заклёпок.'],
    ['accents', 'Termina con unos trazos finos en la manga, el casco y la barba. Comprueba que se distingan la mirada y el gesto de la mano.',
      'Добавьте тонкие штрихи на рукаве, шлеме и бороде. Проверьте, хорошо ли читаются взгляд и жест руки.']
  ];

  const steps = instructions.map(([group, es, ru], index) => {
    const guide = index < 2;
    const draw = strokes[group].map(([d, width]) =>
      path(onBoard(d), { width, kind: guide ? 'guide' : 'main', tip: width >= 1.2 }));
    return { t: { es, ru }, draw };
  });
  const beardStep = instructions.findIndex(([group]) => group === 'beardRight');
  steps[beardStep].erase = ['guide'];

  window.LESSONS.push({
    id: 'bogatir', module: 'retrato', level: 'avanzado',
    title: { es: 'El bogatir', ru: 'Богатырь' },
    intro: {
      es: 'Dibuja al bogatir mirando a lo lejos con la mano sobre los ojos. Usa un lápiz HB y una goma. Empieza por el gesto y sigue con el casco, el rostro, la barba y el escudo.',
      ru: 'Нарисуйте богатыря, который вглядывается вдаль, прикрыв глаза рукой. Возьмите карандаш HB и ластик. Начните с позы, затем нарисуйте шлем, лицо, бороду и щит.'
    },
    reference: 'img/bogatir-referencia.html',
    steps
  });
})();
