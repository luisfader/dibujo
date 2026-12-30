# Luis Fader Arte

Sitio para aprender a dibujar paso a paso, para principiantes, en español, inglés y ruso.
Cada vez que se presiona **Siguiente** aparece una nueva línea, animada del punto A al punto B.

A site for learning to draw step by step, for beginners, in Spanish, English and Russian.

Сайт для обучения рисунку шаг за шагом для начинающих, на испанском, английском и русском языках.

## Temas

| Módulo | Lecciones |
|---|---|
| 01 · Formas | La línea · Del cuadrado al cubo · El círculo y la esfera · El cilindro |
| 02 · Teoría | Luz y sombra · Perspectiva con un punto de fuga · Composición: la regla de los tercios |
| 03 · Figura y fondo | ¿Qué es figura y fondo? · El jarrón de Rubin |
| 04 · Naturaleza muerta | La manzana · Bodegón: jarra y manzana |
| 05 · Paisaje | El mar y la isla · Lago, bosque y montañas · El desierto · Siberia en invierno · El puente de Rialto |
| 06 · Retrato (avanzado) | Una sonrisa · Miguel de Cervantes · Natalia en Venecia · Tatiana · El bogatir · Luciana · Eugenia · Jana junto a la puerta · Retrato de Fernando · Hombre con sintetizador · Mujer con dragón · Sofía de frente |
| 07 · Color | Sofía en acuarela · Perfil en acuarela · El Principito y la rosa · El zorro de fuego · La matrioshka |
| 08 · Animales | El pingüino |

## Uso en clase

- **→**, **espacio**, **PageDown** o el presentador (clicker): siguiente paso
- **←**: paso anterior · **R**: repetir el paso · **F**: pantalla completa · **G**: cuadrícula (sin cuadrícula, 4×3 u 8×6)
- Hacer clic en el dibujo también avanza.
- Velocidad: 0.5×, 1× o 2×. Idioma: español, inglés o ruso (se recuerda la elección; por defecto, el idioma del navegador).
- En español se tutea; en ruso se trata de «вы».

## Ver el sitio

Es un sitio estático, sin instalación: basta con abrir `index.html` en el navegador.
Para publicarlo gratis: en GitHub, **Settings → Pages → Deploy from a branch → `main` / root**.

## Añadir una lección

Las lecciones están en `js/lessons.js`. El lienzo mide 800 × 600. Cada lección tiene pasos; cada paso tiene:

```js
{
  t: { es: 'Texto en español', ru: 'Текст на русском' },
  draw: [
    line(100, 100, 500, 100),                    // línea firme (se dibuja de A a B)
    circle(300, 300, 80, { kind: 'guide' }),      // línea guía (suave)
    line(0, 0, 50, 50, { kind: 'hidden' }),       // arista oculta (discontinua)
    hatch([x0, y0, x1, y1], 6, 45, { clip: d }),  // rayado recortado a una forma
    dot(100, 100), label(100, 80, 'A')            // punto y etiqueta
  ],
  erase: ['guide']                                // borra las guías de pasos anteriores
}
```

El rojo es el color del esquema: las guías que luego se borran salen en rojo y las líneas definitivas, en grafito.

### Esquema en rojo

Cada dibujo empieza por un esquema lineal en rojo, y encima va todo lo demás. Ese esquema está en `js/esquema.js`: para cada lección se indica después de qué paso aparece y qué líneas de la lección repite en rojo. También puede llevar curvas propias. Cada línea roja se borra sola cuando ya está su línea definitiva. Al añadir una lección, añade también su esquema ahí (o en sus propios pasos, como `js/hombre-sintetizador.js`); si insertas o quitas pasos, revisa sus números.

### Inglés

La traducción de las lecciones está en `js/en.js`: cada texto en español va con su versión en inglés. En una lección nueva puedes añadirla ahí o escribirla en la propia lección: `{ es: '…', en: '…', ru: '…' }`. Si falta, se muestra el español. Para ver qué textos quedan sin traducir:

```
python3 tools/ingles.py
```

## Instalar como aplicación

El sitio es una app instalable (PWA): botón «Instalar app» arriba, funciona sin internet. Si añades o cambias archivos, regenera la lista de la app:

```
python3 tools/sw.py
```

## Miniaturas de la portada

La portada no dibuja nada en vivo: muestra imágenes fijas de `img/lecciones/`. Si cambias el dibujo de una lección o añades una nueva, vuelve a generarlas:

```
pip install playwright pillow && playwright install chromium
python3 tools/miniaturas.py
```

## Archivos

- `index.html`: página
- `css/styles.css`: estilo
- `js/geometry.js`: formas (líneas, elipses, rayados, sombras)
- `js/lessons.js`: contenido de las lecciones (módulos 01–04)
- `js/paisajes.js`: módulo 05, paisajes (trazo orgánico generado)
- `js/pinguino.js`: módulo 08, animales
- `js/esquema.js`: esquema en rojo con el que empieza cada dibujo
- `js/en.js`: traducción al inglés de las lecciones
- `js/app.js`: animación, navegación e idiomas
