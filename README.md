# resultech.de

Statische Website (HTML/CSS/JS, kein Build-Step, keine externen Abhängigkeiten).

```
index.html                Startseite
styles.css                komplettes Design (auch Blog)
main.js                   Intro, Navigation, Reveals, Scroll-Animation, Lesefortschritt
szenen.css, szenen.js     die drei Beispiel-Szenen der Startseite (nur dort geladen)
blog/index.html           Blog-Übersicht
blog/<artikel>.html       je ein Artikel
leistungen/<produkt>.html je eine Seite pro Leistung (Power BI, Power Automate,
                          Power Apps, Microsoft Fabric), mit FAQ
impressum.html            Anbieterkennzeichnung
datenschutz.html          Datenschutzerklärung
404.html                  Fehlerseite, von GitHub Pages automatisch ausgeliefert
robots.txt, sitemap.xml   Hinweise für Suchmaschinen
og.png                    Vorschaubild beim Teilen (1200×630)
brand/                    Logo-Vorlagen (SVG)
fonts/                    Manrope und IBM Plex Mono, lokal
```

Elf HTML-Seiten. Nav und Footer sind in jeder dupliziert.

## Lokal ansehen

```bash
python3 -m http.server 4321
```

Im Projektordner ausführen, dann http://localhost:4321 öffnen.

`index.html` direkt per Doppelklick funktioniert auch, die Schriften liegen lokal in `fonts/`.

## Veröffentlichen

GitHub Pages veröffentlicht den Hauptzweig (`main`) direkt unter resultech.de;
die Domain steht in `CNAME`. Ein Push auf `main` ist damit die Veröffentlichung.
Ein Build-Kommando gibt es nicht.

**Nach jeder Änderung an `styles.css` oder `main.js`** die Versionsnummer in allen
elf HTML-Dateien hochzählen: `styles.css?v=…` im `<head>` und `main.js?v=…` am
Seitenende. Für `szenen.css` und `szenen.js` gilt dasselbe, sie stehen nur in
`index.html`. Üblich ist das Datum (`?v=20261204`, bei mehreren Ständen am Tag mit
angehängtem Buchstaben). GitHub Pages lässt Browser jede Datei zehn Minuten
zwischenspeichern. Ohne neue Nummer trifft bei wiederkehrenden Besuchern die neue
Seite auf das alte Stylesheet, und die Scroll-Animation erscheint als Haufen
ungestalteter Einzelteile.

## Designprinzip

Helles Thema: warmes Off-White als Fläche (`--paper` #FBFBF9), Karten in Reinweiß mit
weichen Schatten, Text in Near-Black (`--ink` #101215). Die Fläche bleibt **neutral** —
Farbe erscheint ausschließlich dort, wo ein Power-Platform-Produkt gemeint ist.

Jede Produktfarbe existiert in zwei Werten, weil der reine Markenton auf Weiß zu hell
für Text wäre:

| Produkt        | Text / Linien        | Flächen / Diagramme       |
|----------------|----------------------|---------------------------|
| Power BI       | `--bi` #8B6B03       | `--bi-pure` #F2C811       |
| Power Automate | `--flow` #2563EB     | `--flow-pure` #3E7BFA     |
| Power Apps     | `--apps` #9333EA     | `--apps-pure` #B267E6     |
| Fabric         | `--fabric` #0B7E68   | `--fabric-pure` #2FD3AE   |

Regel: `--x` für alles, was gelesen werden muss. `--x-pure` für Balken, Ringe und die
zarten Farbschleier im Hero und im CTA. Keine weiteren Farben einführen.

Schriften: **Manrope** (400–800; Headlines in 700/800 mit engem Tracking) und
**IBM Plex Mono** für Labels, Zahlen und Codeschnipsel.

## Logo

Die Bildmarke liegt als Inline-SVG in jeder HTML-Datei: `.logo__icon` (vier
abgerundete Blöcke) und `.logo__word` (Wortmarke als Pfad), zusammengefasst in
`.logo__lockup`. Es ist die offizielle Vorlage; die Ausgangsdateien liegen in
`brand/`. Beide Teile färben sich über `currentColor`. Auf der Startseite
verwendet zusätzlich das Intro (`.preloader`) dieselben Pfade.

Der Abstand zwischen Icon und Wort steht einmal in `:root { --logo-gap }` und
gilt für Navigation, Footer und Intro.

## Blog

Bewusst ohne Generator: jeder Artikel ist eine eigene HTML-Datei. Solange es unter
etwa zwanzig Beiträge bleibt, ist das die wartungsärmste Lösung — kein Build, keine
Abhängigkeiten, die veralten.

### Neuen Artikel anlegen

1. Eine bestehende Artikeldatei in `blog/` kopieren und umbenennen. Der Dateiname ist
   die URL, also sprechend und klein schreiben: `blog/dax-oder-power-query.html`.
2. Im `<body style="--a:var(--bi)">` die Akzentfarbe auf das Thema setzen
   (`--bi`, `--flow`, `--apps`, `--fabric`). Sie färbt Kategorie, Listenpunkte,
   Callout-Kante und Lesefortschritt in einem Zug.
3. `<title>`, `<meta name="description">`, Kategorie, Überschrift, Lede und Datum
   ersetzen, dann den Text zwischen `<div class="prose">` schreiben.
4. In `blog/index.html` ein `<li class="post">` ergänzen — **oben**, die Liste ist
   chronologisch absteigend.
5. Optional in `index.html` in der Sektion `.journal` die älteste der drei Teaser-Karten
   austauschen.
6. Im `<head>` des neuen Artikels den Block „Teilen und Suchmaschinen" anpassen:
   `canonical` und `og:url` (die neue Adresse), `og:title`, `og:description`,
   `article:published_time` sowie `headline`, `description`, `datePublished` und
   `mainEntityOfPage` in den strukturierten Daten.
7. In `sitemap.xml` eine Zeile für den Artikel ergänzen.
8. Am Ende jedes Artikels stehen unter „Weiterlesen" zwei Verweise auf andere Beiträge.
   Die pflegt man mit.

### Bausteine im Lauftext

Innerhalb von `<div class="prose">` stehen zur Verfügung: `h2`, `h3`, `p`, `ul`, `ol`
(nummeriert mit führender Null), `blockquote` (groß, fett), `hr`, `code` und:

```html
<div class="callout">
  <span class="callout__k">Überschrift des Kastens</span>
  <p>Der Merksatz.</p>
</div>

<div class="table-scroll">   <!-- wichtig: Tabellen immer so umschließen,
  <table>…</table>                 sonst scrollt auf dem Handy die ganze Seite -->
</div>

<p class="note">Kleingedruckter Hinweis in Versalien.</p>
```

Die Absatzabstände regelt `.prose > * + *`. Deshalb **kein** `margin` an `p` setzen —
das überschreibt die Regel und die Absätze kleben aneinander.

Nav und Footer sind in jeder Datei dupliziert — bei einer Änderung an der Navigation
also in allen elf HTML-Dateien nachziehen. Die Blöcke sind bis auf drei Dinge
wortgleich: die relativen Pfade (`../` in `blog/`), `aria-current="page"` am
Blog-Link der Blog-Übersicht und die Klasse `stuck`, die auf der Startseite fehlt,
weil die Kopfzeile dort erst beim Scrollen ihren Hintergrund bekommt. Ab etwa zwanzig Artikeln lohnt der Umstieg
auf einen Generator (Eleventy oder Astro); dann können Kopf und Fuß in ein Layout
wandern.

## Leistungsseiten und häufige Fragen

Jede Leistung hat eine eigene Seite unter `leistungen/`, aufgebaut wie ein
Blogartikel (gleiche Klassen, Akzentfarbe über `<body style="--a:…">`). Am Ende
steht ein Abschnitt „Häufige Fragen". Die Startseite hat zusätzlich die Sektion
`#faq` mit allgemeinen Fragen.

**Fragen und Antworten stehen doppelt:** sichtbar im Text und als `FAQPage` in den
strukturierten Daten im `<head>`. Wer eine Antwort ändert, ändert beide Stellen,
sonst widersprechen sich Seite und Suchmaschinen-Daten.

Die strukturierten Daten der Startseite beschreiben resultech als
`ProfessionalService` mit Adresse, Einzugsgebiet, Personen, Zertifizierung und
Verweisen auf die vier Leistungsseiten. Die Telefonnummer steht dort bewusst nicht,
weil sie sonst im Klartext im HTML läge.

## Scroll-Animation „Ablauf"

Direkt unter dem Hero steht die Sektion `.ablauf`. Sie erzählt in drei Akten,
an den Scrollfortschritt gekoppelt:

1. **Chaos.** Zwölf Einzelteile eines manuellen Montags liegen verstreut auf der
   Bühne (Handy: acht). Alles ist neutral.
2. **Ordnung.** Die Teile fliegen stationsweise in vier Stapel und werden zu vier
   Stationen eines Ablaufs. Eine Linie verbindet sie, das Namensschild
   „resultech" fährt an ihrer Spitze mit. Farbe erscheint erst hier, je Station
   in der Farbe des Produkts, das die Arbeit übernimmt.
3. **Übergabe.** „resultech" verlässt die Bühne, „Ihr Team" setzt eine fünfte,
   farblose Station.

Der Grundzustand im CSS ist der fertige Ablauf: Ohne JavaScript und bei
`prefers-reduced-motion` steht er statisch da. Erst die Klasse `.is-live`, die
`main.js` setzt, schaltet die stehende Bühne und die Einzelteile frei.

Justierschrauben:

| Wo | Was |
|----|-----|
| `styles.css` → `.ablauf.is-live { height: 270vh }` | Länge des Scrollwegs (Handy: `250svh`). Kleiner = schneller |
| `main.js` → `START` | Anteil des Scrollwegs, in dem das Chaos stehen bleibt |
| `main.js` → `STAGGER`, `TRAVEL` | Versatz zwischen den Stationen und Flugdauer der Teile |
| `main.js` → `HANDOVER` | Beginn des dritten Akts |
| `index.html` → `data-x`, `data-y`, `data-r` an `.mess` | Lage und Drehung eines Teils im Chaos, als Anteil der Bühne. `data-mx`/`data-my` gelten auf dem Handy, `data-m="0"` blendet das Teil dort aus |
| `index.html` → `data-to` an `.mess` | Station (0–3), in die das Teil fällt |

Ein neues Einzelteil ist ein weiteres `<div class="mess …">` mit diesen
Attributen. Die Beschriftungen sind ausgedachte Alltagsbeispiele; Kennzahlen
gehören dort nicht hinein.

## Beispiel-Szenen

Nach den Leistungen stehen drei Szenen, je eine pro Produkt: Berichtswesen
(Power BI), Freigaben (Power Automate), Erfassung (Power Apps). Gestaltung in
`szenen.css`, Bewegung in `szenen.js`. Der Grundzustand im CSS ist das fertige
Bild jeder Szene; ohne JavaScript und bei reduzierter Bewegung steht es statisch
da.

* **Zwei Bauarten.** `szene()` in `szenen.js` baut Quellen links, einen Kern in
  der Mitte, ein Ergebnis rechts (Berichtswesen, Erfassung). Was nur ein Fall
  braucht, steht in `EIGEN` unter dem Namen aus `data-szene`. `kette()` führt
  einen Vorgang durch mehrere Apps (Freigaben); auf dem Handy ist dort immer nur
  die Karte offen, um die es gerade geht.
* **Zeitplan.** Die Konstanten `TIDY`, `WIRE`, `MODEL`, `TRUNK`, `REPORT`,
  `BUILD` gelten für beide `szene()`-Fälle, das Objekt `T` in `kette()` für die
  Freigabe. Die Länge des Scrollwegs steht in `szenen.css` (`.szene.is-live`,
  `.szene--kette.is-live`).
* **Niedrige Fenster.** Passt eine Szene nicht in die Bühne, verkleinert
  `layout()` sie als Ganzes (`--fit`), statt sie abzuschneiden.
* **Beispieldaten.** Alle Zahlen, Namen und Belege in den Szenen sind erfunden
  und in der Szene als Beispiel beschriftet. Das muss so bleiben.
* **Symbole.** Die App-Symbole sind eigene Zeichnungen, als Sprite am Anfang
  des Blocks `.beispiele` in `index.html`. Bewusst keine Logos von Microsoft:
  Deren Icon-Pakete sind nur für Architekturdiagramme, Schulungsunterlagen und
  Dokumentation freigegeben. Der App-Name steht immer als Text daneben.

## Technische Hinweise

* Das Ziel jedes Einzelteils misst `layout()` in `main.js` aus der Lage seiner
  Station. Solange die fünfte Station fehlt, ist die Reihe per `transform` um
  einen halben Platz versetzt; `layout()` rechnet diesen Versatz hinzu. Wer das
  Raster der Stationen ändert, muss das mitziehen.
* Die Maße der Einzelteile hängen von der geladenen Schrift ab, deshalb wird
  nach `document.fonts.ready` neu gemessen.
* Läuft `main.js` nicht, blendet sich alles, was sonst beim Scrollen erscheint,
  nach zwei Sekunden per CSS von selbst ein (`reveal-safe` in `styles.css`).
* Auf den Seiten selbst gibt es keine Bilder: alle Grafiken sind Inline-SVG oder
  CSS. Einzige Bilddatei neben den Favicons ist `og.png`, das Vorschaubild für
  geteilte Links. Es wurde einmalig aus einer lokalen HTML-Vorlage gerendert und
  muss nur neu entstehen, wenn sich die Hero-Überschrift ändert.
* Die kanonischen Adressen stehen im `<head>` jeder Seite und in `sitemap.xml`
  (`/` und `/blog/` ohne `index.html`). Die internen Links nennen `index.html`
  weiterhin ausdrücklich, damit die Seite auch per Doppelklick lokal funktioniert.
* `404.html` erscheint unter beliebigen Adressen, auch in Unterordnern. Deshalb
  sind dort alle Pfade absolut (`/styles.css`, `/index.html`). Lokal per
  Doppelklick geöffnet, findet sie ihr Stylesheet nicht; über
  `python3 -m http.server` schon.
