/* ============================================================
   resultech — Interaktion
   0) Intro auf der Startseite
   1) Navigation: Hintergrund ab dem ersten Scrollen
   2) Reveal-Animationen per IntersectionObserver
   3) Ablauf: scrollgesteuerte Animation Chaos · Ordnung · Übergabe
   ============================================================ */
(() => {
  'use strict';

  /* Hebt die CSS-Absicherung auf (styles.css, „reveal-safe"): Ab hier
     übernimmt das Skript das Einblenden. Kommt es erst an, nachdem die
     Absicherung schon gegriffen hat, bleibt alles sichtbar und das Intro
     entfällt, statt den Inhalt noch einmal zu verstecken. */
  const root = document.documentElement;
  const late = performance.now() > 1900;
  root.classList.add('js-ready');

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const smooth  = t => t * t * (3 - 2 * t);   // sanft an beiden Enden

  /* ── Jahr im Footer ─────────────────────────────────────── */
  const y = document.querySelector('[data-year]');
  if (y) y.textContent = new Date().getFullYear();

  /* ── Telefonnummer ──────────────────────────────────────────
     Steht rückwärts in data-tel, damit sie nicht als Klartext im
     HTML liegt. Erst hier wird sie zusammengesetzt und sichtbar. */
  document.querySelectorAll('[data-tel]').forEach(a => {
    const n = a.dataset.tel.split('').reverse().join('');
    a.href = 'tel:' + n;
    if (a.dataset.telLabel !== 'keep') {
      a.textContent = n.replace(/^\+49(\d{3})(\d+)$/, '+49 $1 $2');
    }
    a.hidden = false;
  });

  /* ── 0 · Intro ──────────────────────────────────────────────
     Nur auf der Startseite vorhanden (kein Element auf den
     Unterseiten). Läuft einmal pro Tab-Sitzung: sessionStorage
     verhindert eine Wiederholung, wenn man von einer Unterseite
     zurück auf die Startseite navigiert.

     Ablauf in Millisekunden:
        0   die vier Icon-Blöcke setzen sich gestaffelt zusammen
      950   das Icon rutscht nach links, die Wortmarke blendet ein
     1550   das fertige Lockup steht kurz
     1900   die Marke schrumpft und wandert auf die gemessene Position
            des echten Nav-Logos (FLIP-Technik)
     2550   sie landet: der Schleier blendet aus, der Hero kaskadiert
            in genau diesem Moment ein
     2950   Marke und Nav-Logo tauschen, das Intro ist weg
     revealHero wird weiter unten in Abschnitt 2 gesetzt. */
  const preloader = document.getElementById('preloader');
  let preloaderActive = false;
  let revealHero = null;

  if (preloader) {
    let seen = null;
    try { seen = sessionStorage.getItem('resultech-intro-seen'); } catch (e) { /* Speicher gesperrt */ }
    if (reduced || seen || late) {
      preloader.remove();
    } else {
      preloaderActive = true;
      try { sessionStorage.setItem('resultech-intro-seen', '1'); } catch (e) { /* dann eben jedes Mal */ }
      root.classList.add('intro');

      // Die Dauern müssen zu den Übergängen unter .preloader in styles.css passen.
      const BLOCKS   = 950;                 // vier Icon-Blöcke fertig gestaffelt
      const WORD_DUR = 600;                 // Icon rutscht, Wort blendet ein
      const HOLD     = 350;                 // komplettes Lockup steht kurz
      const LAND_AT  = BLOCKS + WORD_DUR + HOLD;
      const LAND_DUR = 650;                 // Marke wandert zum Nav-Logo
      const OUT_AT   = LAND_AT + LAND_DUR;
      const OUT_DUR  = 300;                 // Schleier blendet aus
      const DONE_AT  = OUT_AT + OUT_DUR + 100;

      requestAnimationFrame(() => requestAnimationFrame(() => {
        preloader.classList.add('is-blocks');
      }));
      setTimeout(() => preloader.classList.add('is-word'), BLOCKS);

      setTimeout(() => {
        preloader.classList.add('is-out');
        if (revealHero) revealHero();
      }, OUT_AT);

      setTimeout(() => {
        const mark = preloader.querySelector('.preloader__mark');
        const navMark = document.querySelector('.nav .logo__lockup');
        if (mark && navMark) {
          const from = mark.getBoundingClientRect();
          const to = navMark.getBoundingClientRect();
          const scale = to.height / from.height;
          const tx = (to.left + to.width / 2) - (from.left + from.width / 2);
          const ty = (to.top + to.height / 2) - (from.top + from.height / 2);
          mark.style.setProperty('--tx', tx.toFixed(2) + 'px');
          mark.style.setProperty('--ty', ty.toFixed(2) + 'px');
          mark.style.setProperty('--ts', scale.toFixed(4));
        }
        preloader.classList.add('is-land');
      }, LAND_AT);

      setTimeout(() => {
        root.classList.remove('intro');
        preloader.classList.add('is-done');
      }, DONE_AT);
    }
  }

  /* ── 1 · Navigation ─────────────────────────────────────── */
  const nav = document.getElementById('nav');
  const onNav = () => nav.classList.toggle('stuck', scrollY > 24);
  addEventListener('scroll', onNav, { passive: true });
  onNav();

  /* Menü auf dem Handy. Der Schalter steht mit hidden im HTML und wird
     erst hier eingeblendet: Ohne Skript gibt es keinen toten Knopf, die
     Links stehen dann als zweite Zeile da (styles.css, RESPONSIVE). */
  const toggle = nav.querySelector('.nav__toggle');
  const menu   = document.getElementById('nav-links');
  if (toggle && menu) {
    toggle.hidden = false;
    const isOpen  = () => toggle.getAttribute('aria-expanded') === 'true';
    const setOpen = open => {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
    };
    toggle.addEventListener('click', () => setOpen(!isOpen()));
    menu.addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });
    addEventListener('keydown', e => {
      if (e.key === 'Escape' && isOpen()) { setOpen(false); toggle.focus(); }
    });
    addEventListener('click', e => { if (isOpen() && !nav.contains(e.target)) setOpen(false); });
    matchMedia('(min-width:761px)').addEventListener('change', e => { if (e.matches) setOpen(false); });
  }

  /* ── 1b · Lesefortschritt (nur Artikelseiten) ───────────── */
  const bar = document.querySelector('[data-progress]');
  if (bar) {
    const article = document.querySelector('.article') || document.body;
    let queued = false;

    const drawBar = () => {
      queued = false;
      const end = article.offsetTop + article.offsetHeight - innerHeight;
      const span = end - article.offsetTop;
      bar.style.setProperty('--p', span > 0 ? clamp((scrollY - article.offsetTop) / span).toFixed(4) : '0');
    };
    const onRead = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(drawBar);
    };

    addEventListener('scroll', onRead, { passive: true });
    addEventListener('resize', onRead);
    drawBar();
  }

  /* ── 2 · Reveal ─────────────────────────────────────────── */
  const targets    = document.querySelectorAll('.reveal');
  const heroTargets = document.querySelectorAll('.hero-in');

  if (reduced || late || !('IntersectionObserver' in window)) {
    targets.forEach(el => el.classList.add('in'));
  } else {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        obs.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.15 });

    /* Hero-Elemente laufen nur dann NICHT über den normalen Scroll-
       Reveal, wenn der Preloader gerade aktiv ist — dann übernimmt
       revealHero() den Auslöser, synchron zum Logo-Handoff. */
    targets.forEach(el => {
      if (preloaderActive && el.classList.contains('hero-in')) return;
      io.observe(el);
    });

    if (preloaderActive) {
      revealHero = () => heroTargets.forEach(el => el.classList.add('in'));
    }
  }

  /* ── 3 · Ablauf: Chaos · Ordnung · Übergabe ─────────────────
     Die Scroll-Animation der Startseite. Der Grundzustand im CSS
     ist der fertige Ablauf und ohne dieses Skript vollständig
     lesbar. Erst die Klasse .is-live schaltet die stehende Bühne
     und die Einzelteile frei. Bei reduzierter Bewegung bleibt es
     beim Grundzustand. */
  const section = document.querySelector('[data-ablauf]');
  if (!section || reduced) return;

  const stage  = section.querySelector('[data-stage]');
  const flow   = section.querySelector('[data-flow]');
  const list   = section.querySelector('[data-steps]');
  const steps  = [...list.querySelectorAll('[data-station]')];
  const titles = [...section.querySelectorAll('[data-act]')];
  const narrow = matchMedia('(max-width:760px)');

  const span   = (p, from, to) => clamp((p - from) / (to - from));
  const outExp = t => t >= 1 ? 1 : 1 - Math.pow(2, -9 * t);
  const lerp   = (a, b, t) => a + (b - a) * t;

  /* Zeitplan über den Scrollweg (0–1) */
  const START   = 0.10;   // bis hier steht das Chaos
  const STAGGER = 0.085;  // Versatz von Station zu Station
  const TRAVEL  = 0.27;   // Dauer, in der die Teile einer Station einfliegen
  const HANDOVER = 0.70;  // ab hier Akt 3

  const cards = [...section.querySelectorAll('.mess')].map((el, n) => ({
    el,
    to: +el.dataset.to,
    x: +el.dataset.x, y: +el.dataset.y,
    mx: +(el.dataset.mx ?? el.dataset.x), my: +(el.dataset.my ?? el.dataset.y),
    r: +el.dataset.r,
    far: el.dataset.z === '1',
    order: 0, side: n % 2 ? 1 : -1, on: true
  }));
  /* Reihenfolge innerhalb einer Station, für den kleinen Versatz im Stapel */
  steps.forEach((_, k) => cards.filter(c => c.to === k).forEach((c, j) => { c.order = j; }));

  section.classList.add('is-live');

  /* Lage im Chaos und Ziel im Stapel, jeweils als linke obere Ecke */
  const layout = () => {
    const sw = stage.clientWidth, sh = stage.clientHeight;
    const m = narrow.matches;
    const cs = getComputedStyle(list);
    const gap = parseFloat(m ? cs.rowGap : cs.columnGap) || 0;
    /* Solange die fünfte Station fehlt, sitzt die Reihe um einen halben
       Platz versetzt. offsetLeft/-Top kennen diese Verschiebung nicht. */
    const offX = m ? 0 : (flow.offsetWidth + gap) / 10;
    const offY = m ? (flow.offsetHeight + gap) / 10 : 0;

    cards.forEach(c => {
      const w = c.el.offsetWidth, h = c.el.offsetHeight;
      c.on = w > 0;
      if (!c.on) return;
      const st = steps[c.to];
      c.cx = (m ? c.mx : c.x) * sw - w / 2;
      c.cy = (m ? c.my : c.y) * sh - h / 2;
      c.tx = flow.offsetLeft + st.offsetLeft + st.offsetWidth  / 2 + offX - w / 2;
      c.ty = flow.offsetTop  + st.offsetTop  + st.offsetHeight / 2 + offY - h / 2;
      /* Am Ziel so klein, dass das Teil in die Station passt */
      c.fit = Math.min(.86, (st.offsetWidth * .86) / w, (st.offsetHeight * .8) / h);
      const dx = c.tx - c.cx, dy = c.ty - c.cy, len = Math.hypot(dx, dy) || 1;
      const amp = Math.min(m ? 46 : 96, len * .24) * c.side;
      c.nx = -dy / len * amp; c.ny = dx / len * amp;     // Bogen quer zur Flugrichtung
    });
  };

  let ticking = false;

  const frame = () => {
    ticking = false;
    const rect  = section.getBoundingClientRect();
    const range = rect.height - innerHeight;
    if (range <= 0) return;

    const p = clamp(-rect.top / range);              // Fortschritt auf der Bühne
    const q = clamp(1 - rect.top / innerHeight);     // Einlauf, bevor die Bühne steht

    /* Akt 1 → 2: Teile fliegen stationsweise in ihre Stapel */
    const done = steps.map((st, k) => {
      const g = span(p, START + k * STAGGER, START + k * STAGGER + TRAVEL);
      const s = outExp(span(g, .74, 1));
      st.style.setProperty('--s', s.toFixed(4));
      const end = START + k * STAGGER + TRAVEL;
      st.style.setProperty('--bloom', (s * (1 - smooth(span(p, end, end + .16)))).toFixed(4));
      return s;
    });

    cards.forEach(c => {
      if (!c.on) return;
      const t0 = START + c.to * STAGGER + c.order * .018;
      const e  = smooth(span(p, t0, t0 + TRAVEL * .86));
      const depth = c.far ? 1 : .45;
      const arc = Math.sin(Math.PI * e);
      const x = lerp(c.cx, c.tx + (c.order - 1) * 7, e) + c.nx * arc;
      const y = lerp(c.cy, c.ty - (c.order - 1) * 6, e) + c.ny * arc
              + (1 - q) * depth * 150                         // läuft beim Einscrollen ein
              - p * depth * 26 * (1 - e);                     // treibt leicht, solange es Chaos ist
      const rot   = lerp(c.r, (c.order - 1) * 2.5, e);
      const scale = lerp(c.far ? .84 : 1, c.fit, e);
      const fade  = 1 - span(e, .8, 1);
      c.el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      c.el.style.opacity = (fade * (c.far ? lerp(.72, 1, e) : 1)).toFixed(3);
      c.el.style.filter = c.far && e < .98 ? `blur(${(1 * (1 - e)).toFixed(2)}px)` : '';
      c.el.style.zIndex = c.far ? 1 : 2;
    });

    /* Die Linie wächst mit jeder weiteren Station */
    const rail = (done[1] + done[2] + done[3]) / 3;
    section.style.setProperty('--rail', rail.toFixed(4));

    /* Akt 3: Übergabe */
    const leave = smooth(span(p, HANDOVER, HANDOVER + .07));
    const you   = smooth(span(p, HANDOVER + .03, HANDOVER + .12));
    const next  = outExp(span(p, HANDOVER + .11, HANDOVER + .22));
    section.style.setProperty('--shift', smooth(span(p, HANDOVER, HANDOVER + .13)).toFixed(4));
    section.style.setProperty('--us', (smooth(span(done[0], .3, 1)) * (1 - leave)).toFixed(4));
    section.style.setProperty('--leave', leave.toFixed(4));
    section.style.setProperty('--you', you.toFixed(4));
    section.style.setProperty('--next', next.toFixed(4));

    /* Überschrift: eine Zeile je Akt, nie zwei gleichzeitig */
    const cut1 = START + STAGGER * 1.2, cut2 = HANDOVER - .03;
    const o = [
      1 - smooth(span(p, cut1 - .06, cut1)),
      smooth(span(p, cut1, cut1 + .07)) * (1 - smooth(span(p, cut2 - .06, cut2))),
      smooth(span(p, cut2, cut2 + .07))
    ];
    const dir = [-1, p < .5 ? 1 : -1, 1];
    titles.forEach((el, i) => {
      el.style.setProperty('--o', o[i].toFixed(4));
      el.style.setProperty('--dir', dir[i]);
    });
  };

  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(frame);
  };
  const relayout = () => { layout(); onScroll(); };

  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', relayout);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(relayout);
  relayout();
})();
