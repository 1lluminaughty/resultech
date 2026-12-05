/* ── Szenen: verstreut · ein Produkt übernimmt · Ergebnis ─────────────
   Jede Szene hat denselben Aufbau: Quellen links, ein Kern in der Mitte,
   ein Ergebnis rechts. Was allen gemeinsam ist (Einräumen, Leitungen,
   Überschrift, Bühne), steht in szene(). Was nur ein Fall braucht, steht
   in EIGEN unter dem Namen aus data-szene. Keine Abhängigkeiten. */
(() => {
  'use strict';

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const narrow  = matchMedia('(max-width:760px)');

  const clamp  = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const span   = (p, from, to) => clamp((p - from) / (to - from));
  const smooth = t => t * t * (3 - 2 * t);
  const outExp = t => t >= 1 ? 1 : 1 - Math.pow(2, -9 * t);
  const lerp   = (a, b, t) => a + (b - a) * t;
  const fmt = (n, dec) => n.toLocaleString('de-DE', { minimumFractionDigits: dec, maximumFractionDigits: dec });
  const put = (el, text) => { if (el.textContent !== text) el.textContent = text; };

  /* Zeitplan über den Scrollweg (0–1), für alle Szenen gleich */
  const TIDY   = 0.09;   // bis hier liegen die Quellen verstreut
  const WIRE   = 0.28;   // Leitungen zum Kern
  const MODEL  = 0.31;
  const TRUNK  = 0.45;   // Leitung zum Ergebnis
  const REPORT = 0.48;
  const BUILD  = 0.53;   // ab hier füllt sich das Ergebnis

  /* ── Was nur ein Fall braucht ─────────────────────────────────────
     Jede Funktion bekommt die Szene und liefert eine Funktion für den
     einzelnen Frame. Die gibt zurück, wie stark die Strecke gerade
     „arbeitet" (0–1): das beschleunigt die Punkte auf den Leitungen. */
  const EIGEN = {

    /* Berichtswesen: Kennzahlen und Balken wachsen, dann Wochenwechsel */
    bericht(section, set) {
      const kpiBox = [...section.querySelectorAll('[data-k]')];
      const kpis   = [...section.querySelectorAll('[data-kpi]')];
      const bars   = [...section.querySelectorAll('[data-bar]')];
      const rows   = [...section.querySelectorAll('[data-row]')];
      const ranks  = [...section.querySelectorAll('[data-rank]')];
      const BUILD_END = 0.75, WEEK = 0.80, WEEK_END = 0.92;

      return (p, m, r) => {
        const b = span(p, BUILD, BUILD_END);
        const w = smooth(span(p, WEEK, WEEK_END));
        const pulse = Math.sin(Math.PI * w);
        set('--w', w);
        set('--pulse', pulse);
        set('--mb', Math.max(m * (1 - smooth(span(p, MODEL + .15, MODEL + .31))), pulse * .7));
        set('--rb', Math.max(r * (1 - smooth(span(p, BUILD_END - .12, BUILD_END + .04))), pulse));
        set('--foot', smooth(span(p, WEEK + .06, WEEK_END + .01)));

        kpis.forEach((el, i) => {
          const k = outExp(span(b, i * .12, .5 + i * .12));
          kpiBox[i].style.setProperty('--k', smooth(span(b, i * .12, .22 + i * .12)).toFixed(4));
          const a = +el.dataset.a, dec = +(el.dataset.dec || 0);
          put(el, fmt(lerp(lerp(+el.dataset.from, a, k), +el.dataset.b, w), dec));
        });
        bars.forEach((el, j) => {
          const g = j < 8 ? outExp(span(b, .16 + j * .07, .52 + j * .07)) : outExp(span(w, .15, 1));
          el.style.setProperty('--g', g.toFixed(4));
        });
        rows.forEach((el, j) => {
          el.style.setProperty('--g', outExp(span(b, .38 + j * .08, .78 + j * .08)).toFixed(4));
          put(ranks[j], fmt(lerp(+ranks[j].dataset.a, +ranks[j].dataset.b, w), 0));
        });
        return pulse;
      };
    },

    /* Erfassung: Felder füllen sich, ein Tipp auf „Speichern", der Eintrag
       steht in der Liste */
    erfassung(section, set) {
      const count = section.querySelector('[data-count]');
      const SAVE = 0.60;

      return (p, m, r) => {
        set('--a1', span(p, MODEL + .06, MODEL + .10));
        set('--a2', smooth(span(p, MODEL + .10, MODEL + .13)));
        set('--a3', span(p, MODEL + .13, MODEL + .20));

        const press = Math.sin(Math.PI * span(p, SAVE - .03, SAVE + .025));
        const ok    = smooth(span(p, SAVE - .005, SAVE + .025));
        const n     = outExp(span(p, SAVE + .03, SAVE + .13));
        const work  = Math.sin(Math.PI * span(p, SAVE, SAVE + .15));
        set('--press', press);
        set('--ok', ok);
        set('--nrow', n);
        set('--settle', smooth(span(p, SAVE + .15, SAVE + .23)));
        set('--pulse', work);
        put(count, n > .5 ? '4' : '3');
        set('--mb', Math.max(m * (1 - smooth(span(p, MODEL + .15, MODEL + .31))), work * .7));
        set('--rb', Math.max(r * (1 - smooth(span(p, REPORT + .08, REPORT + .16))), work));
        set('--foot', smooth(span(p, SAVE + .18, SAVE + .24)));
        return work;
      };
    }
  };

  /* ── Was allen Szenen gemeinsam ist ───────────────────────────────── */
  const NS = 'http://www.w3.org/2000/svg';

  const szene = section => {
    const stage  = section.querySelector('[data-stage]');
    const body   = section.querySelector('[data-body]');
    const svg    = section.querySelector('[data-wires]');
    const model  = section.querySelector('[data-model]');
    const report = section.querySelector('[data-report]');
    const titles = [...section.querySelectorAll('[data-act]')];
    const set = (name, v) => section.style.setProperty(name, v.toFixed(4));

    const srcs = [...section.querySelectorAll('[data-src]')].map((el, n) => ({
      el,
      x: +el.dataset.x, y: +el.dataset.y, mx: +el.dataset.mx, my: +el.dataset.my,
      r: +el.dataset.r, side: n % 2 ? 1 : -1, depth: n % 2 ? .45 : 1
    }));
    const loose = [...section.querySelectorAll('.loose')].map(el => ({
      el, to: +el.dataset.to,
      x: +el.dataset.x, y: +el.dataset.y,
      mx: +(el.dataset.mx ?? el.dataset.x), my: +(el.dataset.my ?? el.dataset.y),
      r: +el.dataset.r, on: true
    }));

    /* Leitungen: je Quelle eine zum Kern, dazu eine vom Kern zum Ergebnis.
       Jede besteht aus der Linie und den Punkten, die darauf laufen. */
    const mkPath = cls => {
      const el = document.createElementNS(NS, 'path');
      el.setAttribute('class', cls);
      svg.appendChild(el);
      return el;
    };
    const mkWire = dots => {
      const line = mkPath('wire'); line.setAttribute('pathLength', '1');
      return { line, dots: mkPath(dots) };
    };
    const wires = srcs.map(() => mkWire('wire-dots'));
    const trunk = mkWire(section.dataset.szene === 'bericht' ? 'wire-dots wire-dots--bi' : 'wire-dots');

    /* Lage relativ zur Strecke, ohne Transformationen */
    const pos = el => {
      let x = 0, y = 0, n = el;
      while (n && n !== body) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
      return { x, y, w: el.offsetWidth, h: el.offsetHeight };
    };

    const layout = () => {
      const m  = narrow.matches;
      const bw = body.offsetWidth, bh = body.offsetHeight;
      body.style.setProperty('--fit', Math.min(1, stage.clientHeight / bh).toFixed(4));

      const M = pos(model), R = pos(report);
      const boxes = srcs.map(c => pos(c.el));

      srcs.forEach((c, i) => {
        const b = boxes[i];
        /* Weg aus der verstreuten Lage an den Platz in der Spalte */
        c.dx = (m ? c.mx : c.x) * bw - (b.x + b.w / 2);
        c.dy = (m ? c.my : c.y) * bh - (b.y + b.h / 2);
        c.big = m ? 1.1 : 1.32;
        const len = Math.hypot(c.dx, c.dy) || 1;
        const amp = Math.min(m ? 40 : 90, len * .22) * c.side;
        c.nx = c.dy / len * amp; c.ny = -c.dx / len * amp;

        let d;
        if (m) {
          /* Handy: nach unten. Die obere Reihe taucht unter der unteren durch. */
          const right = i % 2 === 1, top = i < 2;
          const last = boxes[right ? boxes.length - 1 : boxes.length - 2];
          const sx = b.x + b.w * (top ? (right ? .7 : .3) : (right ? .3 : .7));
          const sy = last.y + last.h;
          const ex = M.x + M.w * (right ? (top ? .78 : .62) : (top ? .22 : .38));
          const ey = M.y;
          const k = (ey - sy) * .55;
          d = `M${sx} ${sy} C${sx} ${sy + k} ${ex} ${ey - k} ${ex} ${ey}`;
        } else {
          const sx = b.x + b.w, sy = b.y + b.h / 2;
          const ex = M.x,       ey = M.y + M.h * (.29 + .14 * i);
          const k = (ex - sx) * .55;
          d = `M${sx} ${sy} C${sx + k} ${sy} ${ex - k} ${ey} ${ex} ${ey}`;
        }
        wires[i].line.setAttribute('d', d);
        wires[i].dots.setAttribute('d', d);
      });

      const t = m
        ? `M${M.x + M.w / 2} ${M.y + M.h} L${R.x + R.w / 2} ${R.y}`
        : `M${M.x + M.w} ${M.y + M.h / 2} L${R.x} ${M.y + M.h / 2}`;
      trunk.line.setAttribute('d', t);
      trunk.dots.setAttribute('d', t);

      loose.forEach(c => {
        const w = c.el.offsetWidth, h = c.el.offsetHeight;
        c.on = w > 0;
        if (!c.on) return;
        const b = boxes[c.to];
        c.cx = (m ? c.mx : c.x) * bw - w / 2;
        c.cy = (m ? c.my : c.y) * bh - h / 2;
        /* Ziel ist die Quelle in ihrer verstreuten Lage: Die Kopie geht in
           ihrem Original auf, bevor es an seinen Platz fliegt. */
        c.tx = b.x + b.w / 2 + srcs[c.to].dx - w / 2;
        c.ty = b.y + b.h / 2 + srcs[c.to].dy - h / 2;
        c.fit = Math.min(.9, (b.w * 1.1) / w);
      });
    };

    layout();

    /* Ohne Bewegung: die fertige Strecke mit gezeichneten Leitungen */
    if (reduced) {
      addEventListener('resize', layout);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
      return;
    }

    section.classList.add('is-live');
    const eigen = EIGEN[section.dataset.szene](section, set);

    let ticking = false, speed = 26, visible = false, phase = 0, last = 0;

    const frame = () => {
      ticking = false;
      const rect  = section.getBoundingClientRect();
      const range = rect.height - innerHeight;
      if (range <= 0) return;

      const p = clamp(-rect.top / range);              // Fortschritt auf der Bühne
      const q = clamp(1 - rect.top / innerHeight);     // Einlauf, bevor die Bühne steht

      /* Akt 1 → 2: Kopien gehen in ihren Quellen auf, die Quellen räumen sich ein */
      loose.forEach(c => {
        if (!c.on) return;
        const e = smooth(span(p, TIDY - .05 + c.to * .012, TIDY + .07 + c.to * .012));
        const x = lerp(c.cx, c.tx, e);
        const y = lerp(c.cy, c.ty, e) + (1 - q) * 110 - p * 30 * (1 - e);
        c.el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${(c.r * (1 - e)).toFixed(2)}deg) scale(${lerp(1, c.fit, e).toFixed(3)})`;
        c.el.style.opacity = (1 - span(e, .72, 1)).toFixed(3);
      });

      srcs.forEach((c, i) => {
        const t0 = TIDY + i * .035;
        const e  = smooth(span(p, t0, t0 + .17));
        const arc = Math.sin(Math.PI * e);
        const x = c.dx * (1 - e) + c.nx * arc;
        const y = c.dy * (1 - e) + c.ny * arc
                + (1 - q) * c.depth * 150 - p * c.depth * 26 * (1 - e);
        c.el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${(c.r * (1 - e)).toFixed(2)}deg) scale(${lerp(c.big, 1, e).toFixed(3)})`;
        c.el.style.setProperty('--lift', (1 - e).toFixed(3));

        const d = smooth(span(p, WIRE + i * .03, WIRE + i * .03 + .13));
        wires[i].line.style.strokeDashoffset = (1 - d).toFixed(4);
        wires[i].dots.style.opacity = smooth(span(d, .6, 1)).toFixed(3);
      });

      /* Akt 2: der Kern */
      const m = outExp(span(p, MODEL, MODEL + .13));
      set('--m', m);
      set('--ml', smooth(span(p, MODEL + .06, MODEL + .18)));

      /* Akt 3: das Ergebnis */
      const td = smooth(span(p, TRUNK, TRUNK + .07));
      trunk.line.style.strokeDashoffset = (1 - td).toFixed(4);
      trunk.dots.style.opacity = smooth(span(td, .6, 1)).toFixed(3);
      const r = outExp(span(p, REPORT, REPORT + .12));
      set('--r', r);

      /* Tempo der Punkte: ruhig im Betrieb, schneller, wenn die Strecke arbeitet */
      speed = 26 + eigen(p, m, r) * 150;

      /* Überschrift: eine Zeile je Akt, nie zwei gleichzeitig */
      const cut1 = WIRE - .03, cut2 = REPORT + .02;
      const o = [
        1 - smooth(span(p, cut1 - .06, cut1)),
        smooth(span(p, cut1, cut1 + .07)) * (1 - smooth(span(p, cut2 - .06, cut2))),
        smooth(span(p, cut2, cut2 + .07))
      ];
      const dir = [-1, p < .4 ? 1 : -1, 1];
      titles.forEach((el, i) => {
        el.style.setProperty('--o', o[i].toFixed(4));
        el.style.setProperty('--dir', dir[i]);
      });
    };

    /* Die Punkte laufen über die Zeit, nicht über den Scrollweg: Die Strecke
       arbeitet weiter, auch wenn niemand scrollt. Nur solange sie im Bild ist. */
    const flow = now => {
      if (!visible) return;
      phase += Math.min(64, now - last) / 1000 * speed;
      last = now;
      const off = (-phase).toFixed(1);
      wires.forEach(wr => { wr.dots.style.strokeDashoffset = off; });
      trunk.dots.style.strokeDashoffset = off;
      requestAnimationFrame(flow);
    };
    new IntersectionObserver(([entry]) => {
      const was = visible;
      visible = entry.isIntersecting;
      if (visible && !was) { last = performance.now(); requestAnimationFrame(flow); }
    }).observe(section);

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
  };

  /* ── Kette: ein Vorgang wandert durch mehrere Apps ────────────────
     Outlook → Power Automate → Teams → SharePoint. Auf dem Desktop stehen
     alle vier Karten nebeneinander und erscheinen der Reihe nach. Auf dem
     Handy liegen sie untereinander, und offen ist nur die Karte, um die es
     gerade geht. */
  const kette = section => {
    const stage  = section.querySelector('[data-stage]');
    const body   = section.querySelector('[data-body]');
    const svg    = section.querySelector('[data-wires]');
    const titles = [...section.querySelectorAll('[data-act]')];
    const [outlook, flowApp, teams, sp] = section.querySelectorAll('[data-app]');
    const apps   = [outlook, flowApp, teams, sp];
    const bodies = apps.map(a => a.querySelector('.app__body'));
    const mails  = [...section.querySelectorAll('[data-mail]')];     // [Rechnung, Angebot]
    const steps  = [...section.querySelectorAll('[data-step]')];
    const pills  = [...section.querySelectorAll('[data-pill]')];
    const chips  = [...section.querySelectorAll('[data-chip]')];
    const unread = section.querySelector('[data-unread]');
    const state  = section.querySelector('[data-state]');
    const c0 = section.querySelector('[data-c0]'), c1 = section.querySelector('[data-c1]');
    const set = (name, v) => section.style.setProperty(name, v.toFixed(4));

    const mkPath = cls => {
      const el = document.createElementNS(NS, 'path');
      el.setAttribute('class', cls);
      svg.appendChild(el);
      return el;
    };
    const wires = [0, 1, 2].map(() => {
      const line = mkPath('wire'); line.setAttribute('pathLength', '1');
      return { line, dots: mkPath('wire-dots') };
    });   // 0 Outlook → Flow · 1 Flow → SharePoint · 2 Flow → Teams

    const pos = el => {
      let x = 0, y = 0, n = el;
      while (n && n !== body) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
      return { x, y, w: el.offsetWidth, h: el.offsetHeight };
    };
    const curve = (sx, sy, ex, ey) => {
      const k = (ex - sx) * .55;
      return `M${sx} ${sy} C${sx + k} ${sy} ${ex - k} ${ey} ${ex} ${ey}`;
    };

    let fit = 1, focusX = 0;

    const layout = () => {
      const m = narrow.matches;
      /* Gemessen wird der Endzustand: alle Mails da, alle Karten offen */
      mails.forEach(el => el.style.setProperty('--in', '1'));
      apps.forEach(a => a.style.setProperty('--open', '1'));
      outlook.style.transform = '';
      body.style.minHeight = '';

      const h = bodies.map(b => b.scrollHeight);
      apps.forEach((a, i) => a.style.setProperty('--h', h[i] + 'px'));
      let natural = body.offsetHeight;

      if (m && section.classList.contains('is-live')) {
        /* Handy: Höhe mit geschlossenen Karten plus das, was höchstens offen ist */
        apps.forEach(a => a.style.setProperty('--open', '0'));
        natural = body.offsetHeight + Math.max(h[0] + h[1], h[2], h[3]);
        body.style.minHeight = natural + 'px';
      } else {
        const O = pos(outlook), F = pos(flowApp), T = pos(teams), S = pos(sp);
        const st = steps.map(pos);
        const mid = b => b.y + b.h / 2;
        const d = [
          curve(O.x + O.w, mid(O), F.x, mid(st[0])),
          curve(F.x + F.w, mid(st[1]), S.x, mid(S)),
          curve(F.x + F.w, mid(st[2]), T.x, mid(T))
        ];
        wires.forEach((w, i) => { w.line.setAttribute('d', d[i]); w.dots.setAttribute('d', d[i]); });
        focusX = body.offsetWidth / 2 - (O.x + O.w / 2);
      }
      fit = Math.min(1, stage.clientHeight / natural);
      body.style.setProperty('--fit', fit.toFixed(4));
    };

    if (reduced) {
      layout();
      addEventListener('resize', layout);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
      return;
    }

    section.classList.add('is-live');
    layout();

    /* Zeitplan über den Scrollweg (0–1) */
    const T = {
      mailB: .03, mailA: .10,          // Mails treffen ein
      flow: .22,                       // Flow-Karte erscheint, Outlook rückt an seinen Platz
      s1: .30, s2: .37, s2end: .48,    // Auslöser · Anhänge holen und speichern
      s3: .53, click: .71, s3end: .75, // Genehmigung
      s4: .77, s4end: .89              // Verschieben
    };
    const run = (p, from, to) => smooth(span(p, from, from + .025)) * (1 - smooth(span(p, to - .02, to)));
    const done = (p, to) => smooth(span(p, to - .025, to));

    let ticking = false, speed = 26, visible = false, phase = 0, last = 0;

    const frame = () => {
      ticking = false;
      const rect  = section.getBoundingClientRect();
      const range = rect.height - innerHeight;
      if (range <= 0) return;
      const p = clamp(-rect.top / range);
      const m = narrow.matches;

      /* Akt 1: Outlook. Zwei Mails treffen ein, die Rechnung zuletzt. */
      const inB = outExp(span(p, T.mailB, T.mailB + .06));
      const inA = outExp(span(p, T.mailA, T.mailA + .07));
      mails[1].style.setProperty('--in', inB.toFixed(4));
      mails[0].style.setProperty('--in', inA.toFixed(4));
      put(unread, String((inB > .5) + (inA > .5)));

      if (!m) {
        const e = smooth(span(p, T.flow - .03, T.flow + .08));
        outlook.style.transform = `translate3d(${(focusX * (1 - e)).toFixed(1)}px,0,0) scale(${(1 + .12 * (1 - e)).toFixed(4)})`;
      } else if (outlook.style.transform) {
        outlook.style.transform = '';
      }

      /* Die Schritte des Flows */
      const runs  = [run(p, T.s1, T.s2), run(p, T.s2, T.s2end), run(p, T.s3, T.s3end), run(p, T.s4, T.s4end)];
      const dones = [done(p, T.s2), done(p, T.s2end), done(p, T.s3end), done(p, T.s4end)];
      steps.forEach((el, i) => {
        el.style.setProperty('--run', runs[i].toFixed(4));
        el.style.setProperty('--s', dones[i].toFixed(4));
      });
      const nr = p < T.s1 ? 0 : p < T.s2 ? 1 : p < T.s3 ? 2 : p < T.s4 ? 3 : 4;
      put(state, p >= T.s4end ? 'fertig' : nr ? `Schritt ${nr} von 4` : 'wartet');

      set('--pick', smooth(span(p, T.s1, T.s1 + .04)));
      set('--got',  smooth(span(p, T.s2 + .02, T.s2 + .08)));

      /* Karten erscheinen der Reihe nach */
      const a = [1,
        outExp(span(p, T.flow, T.flow + .1)),
        outExp(span(p, T.s3 + .01, T.s3 + .1)),
        outExp(span(p, T.s2 + .06, T.s2 + .14))];
      apps.forEach((el, i) => el.style.setProperty('--a', a[i].toFixed(4)));

      /* Handy: offen ist, worum es gerade geht */
      if (m) {
        const up = (t) => smooth(span(p, t, t + .055));
        const o = [
          1 - up(T.s2end - .03),
          up(T.flow) * (1 - up(T.s3 + .01)),
          up(T.s3 + .01) * (1 - up(T.s3end + .005)),
          up(T.s3end + .005)
        ];
        apps.forEach((el, i) => el.style.setProperty('--open', o[i].toFixed(4)));
      }

      /* Leitungen (nur Desktop sichtbar) */
      const wd = [smooth(span(p, T.flow + .03, T.flow + .1)),
                  smooth(span(p, T.s2 + .05, T.s2 + .12)),
                  smooth(span(p, T.s3, T.s3 + .07))];
      wires.forEach((w, i) => {
        w.line.style.strokeDashoffset = (1 - wd[i]).toFixed(4);
        w.dots.style.opacity = smooth(span(wd[i], .6, 1)).toFixed(3);
      });

      /* Akt 2: Die Anhänge wandern aus der Mail in den Flow */
      const br = body.getBoundingClientRect();
      const at = el => {
        const r = el.getBoundingClientRect();
        return { x: (r.left + r.width / 2 - br.left) / fit, y: (r.top + r.height / 2 - br.top) / fit };
      };
      chips.forEach((el, i) => {
        const e = span(p, T.s2 + .005 + i * .015, T.s2 + .075 + i * .015);
        if (e <= 0 || e >= 1) { el.style.opacity = 0; return; }
        const A = at(pills[i]), B = at(steps[1]);
        const k = smooth(e), arc = Math.sin(Math.PI * k);
        const x = lerp(A.x, B.x, k) - el.offsetWidth / 2;
        const y = lerp(A.y, B.y, k) - el.offsetHeight / 2 - arc * (m ? 14 : 34);
        el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${(1.08 - .25 * k).toFixed(3)})`;
        el.style.opacity = (span(e, 0, .12) * (1 - span(e, .82, 1))).toFixed(3);
      });

      /* SharePoint: Dateien liegen erst in „Eingang", am Ende in „Freigegeben" */
      const fin = smooth(span(p, T.s2end - .04, T.s2end));
      const mv  = smooth(span(p, T.s4 + .035, T.s4end - .015));
      set('--fin', fin);
      set('--mv', mv);
      put(c0, fin > .5 && mv < .5 ? '2' : '0');
      put(c1, mv >= .5 ? '2' : '0');

      /* Akt 3: Genehmigung in Teams */
      const ok = smooth(span(p, T.click + .008, T.click + .03));
      set('--cin', smooth(span(p, T.click - .075, T.click - .012)));
      set('--cur', smooth(span(p, T.click - .075, T.click - .045)) * (1 - smooth(span(p, T.click + .04, T.click + .07))));
      set('--press', Math.sin(Math.PI * span(p, T.click - .01, T.click + .028)));
      set('--ok', ok);

      /* Haken im Kartenkopf */
      const fertig = [dones[0], dones[3], ok, done(p, T.s4end)];
      apps.forEach((el, i) => el.style.setProperty('--done', fertig[i].toFixed(4)));

      set('--foot', smooth(span(p, T.s4end + .01, T.s4end + .06)));
      speed = 26 + Math.max(...runs) * 110;

      /* Überschrift: eine Zeile je Akt */
      const cuts = [T.flow + .01, T.s3 - .01, T.s4 - .01];
      titles.forEach((el, i) => {
        const on  = i ? smooth(span(p, cuts[i - 1], cuts[i - 1] + .06)) : 1;
        const off = i < cuts.length ? smooth(span(p, cuts[i] - .05, cuts[i])) : 0;
        el.style.setProperty('--o', (on * (1 - off)).toFixed(4));
        el.style.setProperty('--dir', off > 0 ? -1 : 1);
      });
    };

    const flow = now => {
      if (!visible) return;
      phase += Math.min(64, now - last) / 1000 * speed;
      last = now;
      const off = (-phase).toFixed(1);
      wires.forEach(w => { w.dots.style.strokeDashoffset = off; });
      requestAnimationFrame(flow);
    };
    new IntersectionObserver(([entry]) => {
      const was = visible;
      visible = entry.isIntersecting;
      if (visible && !was) { last = performance.now(); requestAnimationFrame(flow); }
    }).observe(section);

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(frame);
    };
    const relayout = () => { layout(); frame(); };

    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', relayout);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(relayout);
    relayout();
  };

  const szenen = [...document.querySelectorAll('[data-szene]')];
  szenen.forEach(szene);
  const ketten = [...document.querySelectorAll('[data-kette]')];
  ketten.forEach(kette);
  const alle = [...document.querySelectorAll('[data-szene], [data-kette]')];

  /* ── Wechsel zwischen den Beispielen ──────────────────────────────
     Erscheint, solange eine Szene die Bildmitte füllt, und zeigt, welche. */
  const cluster = document.querySelector('[data-cluster]');
  if (cluster && alle.length) {
    const links = [...cluster.querySelectorAll('a')];
    cluster.hidden = false;
    let queued = false;
    const mark = () => {
      queued = false;
      const mid = innerHeight / 2;
      const now = alle.find(s => {
        const r = s.getBoundingClientRect();
        return r.top <= mid && r.bottom >= mid;
      });
      cluster.classList.toggle('is-on', !!now);
      links.forEach(a => {
        if (now && a.getAttribute('href') === '#' + now.id) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    };
    addEventListener('scroll', () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(mark);
    }, { passive: true });
    mark();
  }
})();
