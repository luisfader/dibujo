/* Luis Fader Arte — motor de dibujo y páginas del sitio */
(function () {
  const SVGNS = 'http://www.w3.org/2000/svg';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const mk = (tag, attrs = {}) => { const n = document.createElementNS(SVGNS, tag); for (const k in attrs) n.setAttribute(k, attrs[k]); return n; };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const ease = p => p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
  const flat = a => (a || []).flat(Infinity);
  let uid = 0;

  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* sin almacenamiento */ } }
  };
  const LANGS = ['es', 'en', 'ru'];
  const getLang = () => LANGS.includes(document.documentElement.dataset.lang) ? document.documentElement.dataset.lang : 'es';
  // Inglés: el de la propia lección o el de js/en.js; si falta, se muestra el español.
  const enOf = o => o.en || (window.EN || {})[o.es] || o.es;
  const inLang = o => getLang() === 'en' ? enOf(o) : o[getLang()] || o.es;

  // Texto en los tres idiomas: bloque (T) y en línea (TI)
  const T = o => typeof o === 'string' ? o : `<span class="es b" lang="es">${o.es}</span><span class="en b" lang="en">${enOf(o)}</span><span class="ru b" lang="ru">${o.ru}</span>`;
  const TI = (es, en, ru) => `<span class="ti"><span class="es" lang="es">${es}</span><span class="en" lang="en">${en}</span><span class="ru" lang="ru">${ru}</span></span>`;
  const TIo = o => TI(o.es, enOf(o), o.ru);

  // =====================================================================
  // Pizarra: dibuja los pasos de una lección y anima el paso actual
  // =====================================================================
  class Board {
    constructor(svg, opts = {}) { this.svg = svg; this.opts = opts; this.raf = 0; this.speed = 1; }

    stop() { if (this.raf) cancelAnimationFrame(this.raf); this.raf = 0; }

    erasedAt(steps, item, k, limit) {
      for (let j = k + 1; j <= limit; j++) {
        if (item.hasta === j) return j;
        const er = steps[j - 1].erase;
        if (!er) continue;
        if (er.includes(item.kind) || (item.id && er.includes(item.id))) return j;
      }
      return 0;
    }

    mask(item) {
      const key = (item.clip || '') + '|' + (item.minus || []).join('|');
      if (this.masks.has(key)) return this.masks.get(key);
      const id = 'lfm' + (++uid);
      const m = mk('mask', { id, maskUnits: 'userSpaceOnUse', x: -100, y: -100, width: 1000, height: 800 });
      m.append(item.clip ? mk('path', { d: item.clip, fill: '#fff' }) : mk('rect', { x: -100, y: -100, width: 1000, height: 800, fill: '#fff' }));
      (item.minus || []).forEach(d => m.append(mk('path', { d, fill: '#000' })));
      this.defs.append(m);
      this.masks.set(key, id);
      return id;
    }

    label(item) {
      const t = mk('text', { x: item.x, y: item.y, 'text-anchor': item.anchor || 'middle', class: 'lbl' });
      const txt = item.text;
      if (typeof txt === 'string') {
        const s = mk('tspan', { class: 'lbl-pt' }); s.textContent = txt; t.append(s); return t;
      }
      const sp = mk('tspan', { x: item.x, class: 'lbl-' + getLang() }); sp.textContent = inLang(txt); t.append(sp);
      return t;
    }

    inkLayer(ink, root) {
      const { src, x, y, width, height } = ink;
      const bounds = { x, y, width, height };
      const id = 'lfi' + (++uid);
      const mask = mk('mask', { ...bounds, id, maskUnits: 'userSpaceOnUse' });
      const image = mk('image', { ...bounds, href: src, mask: `url(#${id})` });
      this.defs.append(mask);
      if (!ink.color) {
        const filter = mk('filter', { ...bounds, id: id + '-paper', filterUnits: 'userSpaceOnUse',
          'color-interpolation-filters': 'sRGB' });
        // Conserva la intensidad del trazo y deja transparente el papel blanco.
        filter.append(mk('feColorMatrix', { type: 'matrix', values: [
          '0 0 0 0 .11',
          '0 0 0 0 .102',
          '0 0 0 0 .094',
          '-.223 -.750 -.077 0 1.035'
        ].join(' ') }));
        this.defs.append(filter);
        image.setAttribute('filter', `url(#${id}-paper)`);
      }
      root.append(image);
      // Difuminar solo el borde húmedo de la máscara. El grano del papel sigue nítido.
      if (ink.softness) {
        const filter = mk('filter', { ...bounds, id: id + '-edge', filterUnits: 'userSpaceOnUse' });
        filter.append(mk('feGaussianBlur', { stdDeviation: ink.softness }));
        this.defs.append(filter);
        const strokes = mk('g', { filter: `url(#${id}-edge)` });
        mask.append(strokes);
        return strokes;
      }
      return mask;
    }

    create(item) {
      const kind = item.kind || 'main';
      let n;
      if (kind === 'trace') {
        const paint = item.type === 'fill'
          ? { fill: '#fff', 'fill-opacity': item.strength ?? 1 }
          : { fill: 'none', stroke: '#fff', 'stroke-opacity': item.strength ?? 1,
              'stroke-width': item.width, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
        n = mk('path', { d: item.d, ...paint });
      }
      else if (item.type === 'dot') n = mk('circle', { cx: item.x, cy: item.y, r: item.r || 5, class: 'dot' });
      else if (item.type === 'label') n = this.label(item);
      else if (item.type === 'fill') n = mk('path', { d: item.d, class: 'f f-' + kind, 'fill-rule': 'evenodd' });
      else {
        n = mk('path', { d: item.d, class: 's s-' + kind + (item.light ? ' light' : '') + (item.dark ? ' dark' : '') });
        if (item.width) n.style.strokeWidth = item.width;
      }
      if (item.color) {
        if (item.type === 'fill') {
          n.style.fill = item.color;
          if (kind !== 'paper') n.style.mixBlendMode = 'multiply';
          if (item.fo != null) n.style.fillOpacity = item.fo;
        }
        else if (item.type === 'dot') n.style.fill = item.color;
        else n.style.stroke = item.color;
      }
      if (item.clip || item.minus) n.setAttribute('mask', `url(#${this.mask(item)})`);
      return n;
    }

    prep(node, item) {
      const kind = item.kind || 'main', type = item.type || 'path';
      const e = { node, item, type, kind };
      if (type === 'path') {
        const len = node.getTotalLength() + 1;
        e.len = len;
        if (kind === 'hidden') {
          // las líneas discontinuas se revelan con una máscara
          const id = 'lfr' + (++uid);
          const m = mk('mask', { id, maskUnits: 'userSpaceOnUse', x: -100, y: -100, width: 1000, height: 800 });
          const rp = mk('path', { d: item.d, fill: 'none', stroke: '#fff', 'stroke-width': 12, 'stroke-linecap': 'round' });
          rp.style.strokeDasharray = len + ' ' + len; rp.style.strokeDashoffset = len;
          m.append(rp); this.defs.append(m);
          node.setAttribute('mask', `url(#${id})`);
          e.target = rp; e.reveal = true;
        } else {
          node.style.strokeDasharray = len + ' ' + len; node.style.strokeDashoffset = len;
          e.target = node;
        }
        if (kind === 'hatch') { e.dur = 170; e.lag = 26; }
        else if (kind === 'leader') { e.dur = 380; e.lag = 300; }
        else if (item.dur) { e.dur = item.dur; e.lag = item.dur + 60; }
        else { e.dur = clamp(len / 0.42, 380, 2600); e.lag = e.dur + 140; }
        e.tip = /^(main|guide|hidden|trace|esquema)$/.test(kind) && item.tip !== false;
      } else {
        node.style.opacity = 0;
        e.dur = item.dur ?? (type === 'fill' ? 750 : type === 'dot' ? 280 : 450);
        e.lag = e.dur + (type === 'label' ? 40 : 120);
      }
      if (item.lag != null) e.lag = item.lag;
      return e;
    }

    render(lesson, stepIdx, { animate = false, onDone } = {}) {
      this.stop();
      const svg = this.svg;
      svg.textContent = '';
      this.defs = mk('defs'); this.masks = new Map();
      svg.append(this.defs);
      const root = mk('g', { class: 'drawing' });
      svg.append(root);
      if (lesson.paper) root.append(mk('rect', { width: 800, height: 600, fill: lesson.paper }));
      if (lesson.ink?.underlay) {
        const { x, y, width, height, underlay } = lesson.ink;
        root.append(mk('image', { x, y, width, height, href: underlay }));
      }
      // El esquema rojo queda debajo de las líneas definitivas.
      const sketch = mk('g', { class: 'esquema' });
      root.append(sketch);
      // Si el lápiz va encima, cada zona acabada cubre su boceto y su color base.
      const inkRoot = lesson.ink?.foreground ? mk('g') : root;
      const inkMask = lesson.ink && this.inkLayer(lesson.ink, inkRoot);
      const tip = mk('g', { class: 'tip' });
      tip.append(mk('circle', { r: 11, class: 'tip-halo' }), mk('circle', { r: 4, class: 'tip-dot' }));
      tip.style.display = 'none';

      const steps = lesson.steps, timeline = [], erasing = [];
      for (let k = 1; k <= stepIdx; k++) {
        const isCur = k === stepIdx;
        for (const item of flat(steps[k - 1].draw)) {
          if (this.opts.labels === false && (item.type === 'label' || item.kind === 'leader')) continue;
          const at = this.erasedAt(steps, item, k, stepIdx);
          if (at && (at < stepIdx || !animate)) continue;
          const node = this.create(item);
          // Las guías que se borran son construcción y van en rojo; las que se quedan son parte del dibujo.
          if (item.kind === 'guide' && this.erasedAt(steps, item, k, steps.length)) {
            node.classList.add('s-rojo');
            node.style.stroke = '';
          }
          (item.kind === 'trace' ? inkMask : item.kind === 'esquema' ? sketch : root).append(node);
          if (isCur && animate) timeline.push(this.prep(node, item));
          if (at === stepIdx) erasing.push(node);
        }
      }
      if (inkRoot !== root) root.append(inkRoot);
      root.append(tip);
      if (this.grid) this.grid(svg);
      if (!animate) { onDone && onDone(); return; }

      // muchos trazos de sombreado: se dibujan más juntos para que el paso no se haga eterno
      const nh = timeline.filter(e => e.kind === 'hatch').length;
      if (nh > 120) timeline.forEach(e => { if (e.kind === 'hatch') e.lag = Math.max(5, 3200 / nh); });
      // el esquema entero se dibuja en unos segundos, aunque tenga muchas líneas
      const total = timeline.reduce((s, e) => s + (e.kind === 'esquema' ? e.lag : 0), 0);
      if (total > 9000) timeline.forEach(e => { if (e.kind === 'esquema') { e.lag *= 9000 / total; e.dur = Math.max(260, e.dur * 9000 / total); } });
      let t = erasing.length ? 480 : 90;
      for (const e of timeline) { e.start = t; t += e.lag; }
      const end = timeline.reduce((m, e) => Math.max(m, e.start + e.dur), erasing.length ? 450 : 0);

      let last = performance.now(), el = 0;
      const frame = now => {
        el += (now - last) * this.speed; last = now;
        erasing.forEach(n => { n.style.opacity = 1 - clamp(el / 420, 0, 1); });
        let pt = null;
        for (const e of timeline) {
          const p = clamp((el - e.start) / e.dur, 0, 1), q = e.kind === 'hatch' ? p : ease(p);
          if (e.type === 'path') e.target.style.strokeDashoffset = e.len * (1 - q);
          else {
            e.node.style.opacity = q;
            if (e.type === 'dot') e.node.setAttribute('r', (e.item.r || 5) * (0.3 + 0.7 * q));
          }
          if (e.tip && e.len > 3 && p > 0 && p < 1) pt = e.node.getPointAtLength((e.len - 1) * q);
        }
        if (pt) { tip.style.display = ''; tip.setAttribute('transform', `translate(${pt.x} ${pt.y})`); }
        else tip.style.display = 'none';
        if (el >= end) {
          this.raf = 0;
          for (const e of timeline) {
            if (e.type === 'path') {
              if (e.reveal) e.node.removeAttribute('mask');
              else { e.node.style.strokeDasharray = ''; e.node.style.strokeDashoffset = ''; }
            } else e.node.style.opacity = '';
          }
          erasing.forEach(n => n.remove());
          tip.style.display = 'none';
          onDone && onDone();
          return;
        }
        this.raf = requestAnimationFrame(frame);
      };
      this.raf = requestAnimationFrame(frame);
    }
  }

  // =====================================================================
  // Páginas
  // =====================================================================
  const app = $('#app');
  let cleanup = [];
  let onLang = null;

  const lessonsOf = mid => LESSONS.filter(l => l.module === mid);
  const boardSVG = (cls = 'board') => `<svg class="${cls}" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid meet" role="img"></svg>`;

  const brand = () => inLang({ es: 'Luis Fader Arte', en: 'Luis Fader Art', ru: 'Луис Фадер Искусство' });
  const siteTitle = () => brand() + ' · ' + inLang({ es: 'Dibujo para principiantes', en: 'Drawing for beginners', ru: 'Рисунок для начинающих' });
  const stepsOf = l => l.n || l.steps.length;   // los paisajes no se calculan hasta abrirlos

  function renderHome() {
    document.title = siteTitle();
    onLang = renderHome;
    cleanup.push(() => { onLang = null; });
    const first = LESSONS[0];
    app.innerHTML = `
      <section class="hero">
        <p class="kicker">${TI('Dibujo para principiantes', 'Drawing for beginners', 'Рисунок для начинающих')}</p>
        <h1 class="sig" aria-label="${brand()}">
          <svg class="sig-svg" viewBox="0 0 560 170" aria-hidden="true">
            <text x="6" y="118" class="sig-text">${getLang() === 'ru' ? 'Луис Фадер' : 'Luis Fader'}</text>
            <path class="sig-line" d="M14 146 C150 128, 330 150, 548 122" />
          </svg>
          <span class="sig-sub">${inLang({ es: 'Arte', en: 'Art', ru: 'Искусство' })}</span>
        </h1>
        <p class="lead">${T({
          es: 'Aprende a dibujar paso a paso. Elige una lección: cada vez que presiones el botón aparecerá una nueva línea, como en mi pizarra, y podrás repetirla todas las veces que quieras.',
          en: 'Learn to draw step by step. Choose a lesson: each time you press the button a new line appears, just like on my board, and you can repeat it as many times as you like.',
          ru: 'Учитесь рисовать шаг за шагом. Выберите урок: каждое нажатие кнопки добавляет новую линию — как на моей доске, и повторять можно сколько угодно.'
        })}</p>
        <div class="hero-cta">
          <a class="btn btn-primary" href="#/leccion/${first.id}">${TI('Empezar por la primera', 'Start with the first one', 'Начать с первого урока')} <span aria-hidden="true">→</span></a>
        </div>
        <p class="materials"><span class="pencil" aria-hidden="true">✎</span> ${T({
          es: 'Necesitas: lápices HB y 2B, goma y hojas blancas.',
          en: 'You’ll need: HB and 2B pencils, an eraser and white paper.',
          ru: 'Понадобится: карандаши HB и 2B, ластик и белая бумага.'
        })}</p>
      </section>

      <section id="temas" class="modules">
        ${MODULES.map(m => `
          <div class="module">
            <header class="module-head">
              <span class="module-n">${m.n}</span>
              <div>
                <h2 class="module-title">${T(m.title)}</h2>
                <p class="module-desc">${T(m.desc)}</p>
                ${m.level === 'avanzado' ? `<p class="level">${TI('Nivel avanzado', 'Advanced level', 'Продвинутый уровень')}</p>` : ''}
              </div>
            </header>
            <div class="tiles">
              ${lessonsOf(m.id).map(l => `
                <a class="tile" href="#/leccion/${l.id}">
                  <span class="tile-img"><img src="img/lecciones/${l.id}.webp" alt="" loading="lazy" decoding="async" width="480" height="360"></span>
                  <span class="tile-body">
                    <span class="tile-n">${LESSONS.indexOf(l) + 1}</span>
                    <span class="tile-title">${T(l.title)}</span>
                    <span class="tile-meta">${TI(stepsOf(l) + ' pasos', stepsOf(l) + ' steps', stepsOf(l) + ' шагов')}</span>
                  </span>
                </a>`).join('')}
            </div>
          </div>`).join('')}
        <p class="soon">${T({ es: 'Próximamente, nuevos temas.', en: 'New topics coming soon.', ru: 'Скоро — новые темы.' })}</p>
      </section>

      <section class="how">
        <h2 class="section-title">${TI('Cómo funciona', 'How it works', 'Как это работает')}</h2>
        <ol class="how-list">
          <li><span class="num">1</span><div>${T({ es: 'Elige una lección.', en: 'Choose a lesson.', ru: 'Выберите урок.' })}</div></li>
          <li><span class="num">2</span><div>${T({ es: 'Presiona «Siguiente» y mira cómo aparece cada línea, del punto A al punto B. Primero, el esquema en rojo; encima, el dibujo definitivo.', en: 'Press “Next” and watch each line appear, from point A to point B. First the sketch in red; then the final drawing on top.', ru: 'Нажимайте «Далее» и смотрите, как появляется каждая линия — от точки A к точке B. Сначала красная схема, затем поверх неё — окончательный рисунок.' })}</div></li>
          <li><span class="num">3</span><div>${T({ es: 'Repite cada paso en tu hoja, a tu ritmo.', en: 'Repeat each step on your own sheet, at your own pace.', ru: 'Повторяйте каждый шаг на своём листе в своём темпе.' })}</div></li>
        </ol>
        <p class="teacher-tip">${T({
          es: 'En clase: abre una lección, pulsa pantalla completa y avanza con las flechas, la barra espaciadora o el presentador.',
          en: 'In class: open a lesson, switch to full screen and move forward with the arrow keys, the space bar or a clicker.',
          ru: 'На уроке: откройте урок, включите полноэкранный режим и переключайте шаги стрелками, пробелом или кликером.'
        })}</p>
      </section>

      <section class="about">
        <div class="about-mark" aria-hidden="true">LF</div>
        <div>
          <h2 class="section-title">${TI('Sobre mí', 'About me', 'Обо мне')}</h2>
          <p>${T({
            es: 'Hola, soy Luis Fader. Hice este sitio para mis estudiantes: aquí puedes repetir cada ejercicio de la clase todas las veces que quieras, a tu ritmo, paso a paso. Toma un lápiz, una hoja y dibuja conmigo.',
            en: 'Hi, I’m Luis Fader. I made this site for my students: here you can repeat every exercise from class as many times as you like, at your own pace, step by step. Pick up a pencil and a sheet of paper, and draw with me.',
            ru: 'Здравствуйте, я Луис Фадер. Я сделал этот сайт для своих учеников: здесь можно повторить любое упражнение с урока столько раз, сколько нужно, в своём темпе, шаг за шагом. Возьмите карандаш, лист бумаги — и рисуйте вместе со мной.'
          })}</p>
          <p class="about-sign">Luis Fader</p>
        </div>
      </section>`;
  }

  function renderLesson(id, stageId) {
    const L = LESSONS.find(l => l.id === id);
    if (!L) { location.hash = '#/'; return; }
    const mod = MODULES.find(m => m.id === L.module);
    const idx = LESSONS.indexOf(L), next = LESSONS[idx + 1], prev = LESSONS[idx - 1];
    const n = L.steps.length;
    document.title = `${inLang(L.title)} · ${brand()}`;

    app.innerHTML = `
      <nav class="crumbs">
        <a href="#/">${TI('Inicio', 'Home', 'Главная')}</a>
        <span aria-hidden="true">/</span>
        <span>${mod.n} · ${T(mod.title)}</span>
      </nav>
      <header class="lesson-head">
        <p class="lesson-num">${TI('Lección ' + (idx + 1), 'Lesson ' + (idx + 1), 'Урок ' + (idx + 1))}${L.level === 'avanzado' ? ' · ' + TI('Nivel avanzado', 'Advanced level', 'Продвинутый уровень') : ''}</p>
        <h1>${T(L.title)}</h1>
      </header>
      <section class="player">
        <div class="board-wrap sheet">
          ${boardSVG()}
          <button class="start-overlay" type="button">
            <span class="play" aria-hidden="true">▶</span>
            <span>${TI('Empezar', 'Start', 'Начать')}</span>
          </button>
          <div class="board-tools">
            <div class="speed" role="group" aria-label="Velocidad · Speed · Скорость">
              ${[0.5, 1, 2].map(s => `<button type="button" data-speed="${s}">${s}×</button>`).join('')}
            </div>
            <button type="button" class="tool-btn grid-btn" data-grid title="Cuadrícula · Grid · Сетка" aria-label="Cuadrícula · Grid · Сетка"><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M1.5 1.5h13v13h-13zM6 1.5v13M10.5 1.5v13M1.5 6h13M1.5 10.5h13" fill="none" stroke="currentColor" stroke-width="1.3"/></svg><span class="grid-n"></span></button>
            <button type="button" class="tool-btn" data-fs title="Pantalla completa · Full screen · Во весь экран">⛶</button>
          </div>
        </div>
        <aside class="panel">
          <div class="progress"><span></span></div>
          <p class="step-count"></p>
          <div class="step-text" aria-live="polite"></div>
          ${L.stages ? `<div class="stage-links">${L.stages.map(s =>
            `<a href="#/leccion/${L.id}/${s.id}">${TIo(s.link)}</a>`).join('')}</div>` : ''}
          <div class="step-dots"></div>
          <div class="controls">
            <button type="button" class="btn btn-ghost" data-prev>← ${TI('Atrás', 'Back', 'Назад')}</button>
            <button type="button" class="btn btn-ghost icon" data-repeat title="Repetir · Repeat · Повторить">↻</button>
            <button type="button" class="btn btn-primary" data-next></button>
          </div>
          <p class="kbd-hint">${TI('Flechas o espacio para avanzar', 'Arrow keys or space to move forward', 'Стрелки или пробел — следующий шаг')}</p>
        </aside>
      </section>
      <nav class="lesson-nav">
        ${prev ? `<a href="#/leccion/${prev.id}">← ${T(prev.title)}</a>` : '<span></span>'}
        ${next ? `<a href="#/leccion/${next.id}">${T(next.title)} →</a>` : '<span></span>'}
      </nav>`;

    const player = $('.player', app);
    const board = new Board($('.board-wrap svg', app));
    board.speed = parseFloat(store.get('lfa-speed', '1')) || 1;
    // cuadrícula: 0 = sin cuadrícula, 1 = 4 × 3, 2 = 8 × 6
    let gridMode = parseInt(store.get('lfa-grid', '0'), 10) || 0;
    board.grid = svg => {
      if (!gridMode) return;
      const n = gridMode === 1 ? 4 : 8, m = gridMode === 1 ? 3 : 6, gs = mk('g', { class: 'grid-layer' });
      for (let i = 1; i < n; i++) gs.append(mk('line', { x1: i * 800 / n, y1: 0, x2: i * 800 / n, y2: 600, class: i * 2 === n ? 'gl gl-mid' : 'gl' }));
      for (let j = 1; j < m; j++) gs.append(mk('line', { x1: 0, y1: j * 600 / m, x2: 800, y2: j * 600 / m, class: j * 2 === m ? 'gl gl-mid' : 'gl' }));
      gs.append(mk('rect', { x: .5, y: .5, width: 799, height: 599, class: 'gl' }));
      svg.append(gs);
    };
    const gridLabel = () => { $('.grid-n', app).textContent = gridMode === 1 ? '4×3' : gridMode === 2 ? '8×6' : ''; $('[data-grid]', app).classList.toggle('on', !!gridMode); };
    let step = 0;

    const dots = $('.step-dots', app);
    dots.innerHTML = L.steps.map((_, i) => `<button type="button" aria-label="${i + 1}">${i + 1}</button>`).join('');
    $$('button', dots).forEach((b, i) => b.addEventListener('click', () => go(i + 1)));
    $$('.stage-links a', app).forEach((a, i) => a.addEventListener('click', e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      go(L.stages[i].end, false);
    }));

    function panel() {
      $('.progress span', app).style.width = (step / n * 100) + '%';
      const phase = L.stages?.find(s => step <= s.end);
      $('.step-count', app).innerHTML = step === 0
        ? TI('Introducción', 'Introduction', 'Введение')
        : TI(`Paso ${step} de ${n}${phase ? ' · ' + phase.title.es : ''}`,
             `Step ${step} of ${n}${phase ? ' · ' + enOf(phase.title) : ''}`,
             `Шаг ${step} из ${n}${phase ? ' · ' + phase.title.ru : ''}`);
      const text = step === 0 ? L.intro : L.steps[step - 1].t;
      const done = step === n ? `<p class="done">${T(L.finish || { es: '¡Muy bien! Ahora dibújalo tú en tu hoja.', en: 'Well done! Now draw it yourself on your own sheet.', ru: 'Отлично! Теперь нарисуйте это сами на своём листе.' })}</p>` : '';
      const reference = L.reference && (step === 0 || step === n)
        ? `<p><a href="${L.reference}" target="_blank" rel="noopener">${L.referenceText ? TIo(L.referenceText) : TI('Ver retrato de referencia', 'See the reference portrait', 'Открыть портрет-образец')} ↗</a></p>`
        : '';
      const box = $('.step-text', app);
      box.innerHTML = `<p>${T(text)}</p>${done}${reference}`;
      box.classList.remove('fade'); void box.offsetWidth; box.classList.add('fade');
      $$('button', dots).forEach((b, i) => {
        b.classList.toggle('on', i + 1 === step);
        b.classList.toggle('seen', i + 1 < step);
      });
      $('[data-prev]', app).disabled = step === 0;
      $('[data-repeat]', app).disabled = step === 0;
      const nb = $('[data-next]', app);
      if (step === 0) nb.innerHTML = `${TI('Empezar', 'Start', 'Начать')} →`;
      else if (step < n) nb.innerHTML = `${TI('Siguiente', 'Next', 'Далее')} →`;
      else if (next) nb.innerHTML = `${L.nextLabel ? TIo(L.nextLabel) : TI('Siguiente lección', 'Next lesson', 'Следующий урок')} →`;
      else nb.innerHTML = `${TI('Volver al inicio', 'Back to home', 'На главную')}`;
      $('.start-overlay', app).hidden = step !== 0 || !!L.ink?.underlay;
      $$('[data-speed]', app).forEach(b => b.classList.toggle('on', parseFloat(b.dataset.speed) === board.speed));
    }

    function go(s, animate = true) {
      step = clamp(s, 0, n);
      // Enlazar cada dibujo terminado sin salir del modo de pantalla completa.
      if (L.stages) {
        const view = L.stages.find(st => st.end === step);
        const hash = '#/leccion/' + L.id + (view ? '/' + view.id : '');
        if (hash !== location.hash) history.replaceState(null, '', hash);
      }
      board.render(L, step, { animate: animate && step > 0 });
      panel();
    }
    function forward() {
      if (step < n) go(step + 1);
      else location.hash = next ? `#/leccion/${next.id}` : '#/';
    }

    $('[data-next]', app).addEventListener('click', forward);
    $('[data-prev]', app).addEventListener('click', () => go(step - 1, false));
    $('[data-repeat]', app).addEventListener('click', () => go(step));
    $('.start-overlay', app).addEventListener('click', () => go(1));
    $('.board-wrap svg', app).addEventListener('click', () => { if ((step > 0 || L.ink?.underlay) && step < n) go(step + 1); });
    $$('[data-speed]', app).forEach(b => b.addEventListener('click', () => {
      board.speed = parseFloat(b.dataset.speed); store.set('lfa-speed', board.speed); panel();
    }));
    $('[data-fs]', app).addEventListener('click', () => toggleFullscreen(player));
    $('[data-grid]', app).addEventListener('click', () => {
      gridMode = (gridMode + 1) % 3; store.set('lfa-grid', gridMode); gridLabel();
      const svg = $('.board-wrap svg', app), old = svg.querySelector('.grid-layer');
      if (old) old.remove();
      board.grid(svg);
    });
    gridLabel();

    const onKey = e => {
      if (e.target.closest('input, textarea')) return;
      if (['ArrowRight', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); forward(); }
      else if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); go(step - 1, false); }
      else if (e.key === 'r' || e.key === 'R') go(step);
      else if (e.key === 'f' || e.key === 'F') toggleFullscreen(player);
      else if (e.key === 'g' || e.key === 'G') $('[data-grid]', app).click();
    };
    document.addEventListener('keydown', onKey);
    onLang = () => { board.render(L, step); document.title = `${inLang(L.title)} · ${brand()}`; };
    cleanup.push(() => { document.removeEventListener('keydown', onKey); board.stop(); onLang = null; });

    go(L.stages?.find(st => st.id === stageId)?.end || 0, false);
  }

  function toggleFullscreen(el) {
    const fs = document.fullscreenElement || document.webkitFullscreenElement;
    if (fs) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    else if (el.requestFullscreen) el.requestFullscreen().catch(() => {});
    else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
  }

  // =====================================================================
  // Idioma y rutas
  // =====================================================================
  function setLang(l) {
    if (!LANGS.includes(l)) l = 'es';
    document.documentElement.dataset.lang = l;
    document.documentElement.lang = l;
    store.set('lfa-lang', l);
    if (!/#\/leccion\//.test(location.hash)) document.title = siteTitle();
    $$('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === l));
    if (onLang) onLang();
  }
  $$('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
  setLang(store.get('lfa-lang', (navigator.language || '').slice(0, 2).toLowerCase()));

  function route() {
    cleanup.forEach(f => f()); cleanup = [];
    const h = location.hash.slice(1) || '/';
    const m = h.match(/^\/leccion\/([\w-]+)(?:\/([\w-]+))?/);
    if (m) renderLesson(m[1], m[2]); else renderHome();
    window.scrollTo(0, 0);
  }
  window.LFA = { Board };   // para las herramientas (miniaturas)
  window.addEventListener('hashchange', route);
  route();
})();
