/* ============================================================
   resultech — Interaktion
   0) Intro auf der Startseite
   1) Navigation: Hintergrund ab dem ersten Scrollen
   2) Reveal-Animationen per IntersectionObserver
   3) Showcase: scrollgesteuertes Aufklappen + Produkt-Karussell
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

     Das Intro hält den Inhalt nicht auf. Ablauf in Millisekunden:
       0    Icon-Blöcke bauen sich gestaffelt auf
     100    die Wortmarke schiebt sich daneben
     250    der Hero kaskadiert ein, noch unter dem Schleier
     300    die Marke wandert auf die gemessene Position des echten
            Nav-Logos (FLIP-Technik)
     540    der Schleier blendet aus. Die Marke hat die Bildmitte dann
            verlassen und kreuzt die Überschrift nicht.
     750    Marke und Nav-Logo tauschen, das Intro ist weg
     Die Überschrift ist damit nach rund 0,75 s lesbar. revealHero
     wird weiter unten in Abschnitt 2 gesetzt. */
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

      const WORD_AT  = 100;                 // Wortmarke schiebt sich neben das Icon
      const HERO_AT  = 250;                 // Hero kaskadiert unter dem Schleier ein
      const LAND_AT  = 300;                 // Marke wandert zum Nav-Logo
      const LAND_DUR = 420;                 // muss zu .preloader__mark in styles.css passen
      const OUT_AT   = 540;                 // Schleier blendet aus
      const DONE_AT  = LAND_AT + LAND_DUR + 30;

      requestAnimationFrame(() => requestAnimationFrame(() => {
        preloader.classList.add('is-blocks');
      }));
      setTimeout(() => preloader.classList.add('is-word'), WORD_AT);

      setTimeout(() => { if (revealHero) revealHero(); }, HERO_AT);
      setTimeout(() => preloader.classList.add('is-out'), OUT_AT);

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

  /* ── 3 · Showcase ───────────────────────────────────────── */
  const section = document.querySelector('[data-showcase]');
  if (!section) return;

  const laptop  = section.querySelector('[data-laptop]');
  const slides  = [...section.querySelectorAll('[data-slide]')];
  const ticks   = [...section.querySelectorAll('[data-go]')];
  const caption = section.querySelector('[data-sc-caption]');

  const LID_SHUT = -108;     // Grad, muss zu --open in styles.css passen
  const HOLD     = 0.05;     // solange bleibt das Gerät zu, bevor es aufklappt
  const OPEN_END = 0.26;     // Anteil des Scrollwegs für das Aufklappen
  const TAIL     = 0.04;     // Puffer am Ende, damit der letzte Slide steht
  const N        = slides.length;

  const CAPTIONS = [
    'Power BI · Berichte, die Entscheidungen auslösen',
    'Power Automate · Prozesse, die ohne Sie weiterlaufen',
    'Power Apps · Anwendungen für den Arbeitsalltag',
    'Microsoft Fabric · das Fundament unter allem'
  ];
  const IDLE = 'Scrollen Sie weiter — der Rest erklärt sich selbst.';

  let current = -1;

  const setSlide = i => {
    if (i === current) return;
    current = i;
    slides.forEach((s, n) => s.classList.toggle('is-active', n === i));
    ticks.forEach((t, n) => t.setAttribute('aria-selected', String(n === i)));
  };

  let label = null;
  const setCaption = text => {
    if (!caption || text === label) return;
    label = text;
    caption.textContent = text;
  };

  /* Bei reduzierter Bewegung: Gerät offen, Wechsel nur über die Schalter */
  if (reduced) {
    laptop.style.setProperty('--open', '0deg');
    laptop.style.setProperty('--zoom', '1');
    laptop.classList.add('is-lit');
    setSlide(0);
    setCaption(CAPTIONS[0]);
    ticks.forEach((t, i) => t.addEventListener('click', () => {
      setSlide(i);
      setCaption(CAPTIONS[i]);
    }));
    return;
  }

  /* Scrollgesteuerte Animation */
  let ticking = false;

  const frame = () => {
    ticking = false;

    const rect  = section.getBoundingClientRect();
    const range = rect.height - innerHeight;
    if (range <= 0) return;

    const p = clamp(-rect.top / range);

    /* Phase 1 — Deckel aufklappen */
    const o = smooth(clamp((p - HOLD) / (OPEN_END - HOLD)));
    laptop.style.setProperty('--open', `${LID_SHUT * (1 - o)}deg`);
    laptop.style.setProperty('--zoom', (0.78 + 0.22 * o).toFixed(4));
    laptop.style.setProperty('--shadow', (0.18 + 0.3 * o).toFixed(3));
    laptop.style.setProperty('--glare', (1 - 0.7 * o).toFixed(3));
    laptop.classList.toggle('is-lit', o > 0.45);

    /* Phase 2 — Produkte durchblättern */
    if (p < OPEN_END * 0.92) {
      setSlide(0);                       // Power BI liegt beim Aufklappen schon an
      setCaption(IDLE);
    } else {
      const span = (1 - OPEN_END - TAIL) / N;
      const i = clamp(Math.floor((p - OPEN_END) / span), 0, N - 1);
      setSlide(i);
      setCaption(CAPTIONS[i]);
    }
  };

  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(frame);
  };

  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  /* Schalter springen an die passende Scrollposition */
  ticks.forEach((btn, i) => {
    btn.addEventListener('click', () => {
      const range = section.offsetHeight - innerHeight;
      if (range <= 0) return;
      const span = (1 - OPEN_END - TAIL) / N;
      const p = OPEN_END + span * (i + 0.45);
      scrollTo({ top: section.offsetTop + range * p, behavior: 'smooth' });
    });
  });
})();
