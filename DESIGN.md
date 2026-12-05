---
name: resultech
description: Warmes Papier, ruhige Flächen, Farbe ausschließlich dort, wo ein Power-Platform-Produkt gemeint ist.
colors:
  paper: "#FBFBF9"
  card: "#FFFFFF"
  tint: "#F4F4F1"
  tint-2: "#EEEFEB"
  ink: "#101215"
  ink-2: "#3D4147"
  muted: "#6B7076"
  muted-2: "#697079"
  line: "rgba(16,18,21,.09)"
  line-2: "rgba(16,18,21,.17)"
  bi: "#8B6B03"
  bi-pure: "#F2C811"
  flow: "#2563EB"
  flow-pure: "#3E7BFA"
  apps: "#9333EA"
  apps-pure: "#B267E6"
  fabric: "#0B7E68"
  fabric-pure: "#2FD3AE"
typography:
  display:
    fontFamily: "Manrope, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(2.6rem, 6.4vw, 5.2rem)"
    fontWeight: 800
    lineHeight: 1.03
    letterSpacing: "-0.042em"
  headline:
    fontFamily: "Manrope, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(2rem, 4.2vw, 3.3rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.032em"
  title:
    fontFamily: "Manrope, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(1.5rem, 2.3vw, 1.95rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.034em"
  body:
    fontFamily: "Manrope, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(15px, 1.02vw, 17px)"
    fontWeight: 400
    lineHeight: 1.62
    letterSpacing: "-0.002em"
  label:
    fontFamily: "IBM Plex Mono, ui-monospace, SF Mono, monospace"
    fontSize: "0.72rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.14em"
rounded:
  sm: "10px"
  md: "16px"
  lg: "26px"
  pill: "999px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.card}"
    rounded: "{rounded.pill}"
    padding: "0.85em 1.5em"
  button-primary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.card}"
  button-ghost:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.85em 1.5em"
  card-service:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "clamp(1.8rem, 3vw, 2.6rem)"
  eyebrow:
    textColor: "{colors.muted}"
    typography: "{typography.label}"
---

# Design System: resultech

## Overview

**Creative North Star: „Die ruhige Werkbank"**

Das Werkzeug tritt zurück, das Ergebnis liegt vorn. Die Oberfläche verhält sich
wie eine aufgeräumte Werkbank: warmes Papier als Fläche, alles Gebaute liegt
reinweiß und klar abgesetzt darauf, und nichts drängt sich vor die Sache. Das
ist keine Zurückhaltung aus Vorsicht, sondern die visuelle Entsprechung der
Positionierung — wer Übergabe verspricht, darf sich nicht unentbehrlich
inszenieren.

Der Ton ist warm, handwerklich und konkret. Das Off-White (`#FBFBF9`) ist kein
Grau, sondern Papier; das Near-Black (`#101215`) ist kein Schwarz, sondern
Druckfarbe. Beides ist minimal ins Warme gezogen, und genau diese Abweichung von
den reinen Werten trägt den handwerklichen Eindruck. Großzügige Radien und
weiche, fast unsichtbare Schatten machen Flächen greifbar, ohne sie zu
dramatisieren.

Die härteste Regel des Systems ist eine Farbregel: Die Fläche bleibt neutral.
Farbe erscheint ausschließlich dort, wo ein konkretes Power-Platform-Produkt
gemeint ist. Dadurch wird Farbe zur Information statt zur Dekoration — vier
Produkte, vier Farben, kein fünfter Ton. Ausdrücklich abgelehnt ist die Optik
der SaaS-Startup-Landingpage: lila-blaue Verläufe, Karten in Karten,
Icon-Kächelchen über jeder Überschrift, „Trusted by"-Leisten.

**Key Characteristics:**

- Warmes Off-White als Grund, Reinweiß ausschließlich für Aufliegendes
- Farbe nur als Produktzuordnung, nie als Schmuck
- Zwei Schriften: Manrope für alles Gelesene, IBM Plex Mono für alles Gezählte
- Enges negatives Tracking in Headlines (−0.032 bis −0.042em)
- Fast flach im Ruhezustand; Tiefe ist eine Antwort auf Interaktion
- Keine Bilder auf den Seiten — alle Grafiken sind Inline-SVG oder CSS

## Colors

Eine neutrale Papierfläche, auf der vier Produktfarben als einzige Buntwerte
erscheinen — jede in zwei Ausprägungen, weil der reine Markenton auf Weiß zu
hell für Text wäre.

### Primary

- **Druckfarbe** (`{colors.ink}`): Der tragende Textwert und die Füllung des
  primären Buttons. Ein ins Blaugraue gezogenes Near-Black, nie reines Schwarz.
- **Warmes Papier** (`{colors.paper}`): Der Seitengrund. Alles Übrige liegt
  darauf.

### Secondary

Die vier Produktfarben. Sie sind keine Markenfarben von resultech, sondern
Zuordnungen — ihre Bedeutung ist die Zugehörigkeit zu einem Microsoft-Produkt.

- **Power-BI-Gold** (`{colors.bi}` für Text, `{colors.bi-pure}` für Flächen):
  Alles, was Power BI zuzuordnen ist — Kategorie-Labels, Diagrammbalken,
  Farbschleier.
- **Automate-Blau** (`{colors.flow}` / `{colors.flow-pure}`): Power Automate,
  Flow-Schritte, Prozessdarstellungen.
- **Apps-Violett** (`{colors.apps}` / `{colors.apps-pure}`): Power Apps,
  Erfassung und Anwendungen.
- **Fabric-Türkis** (`{colors.fabric}` / `{colors.fabric-pure}`): Microsoft
  Fabric, Datenfundament, Semantic Model.

### Neutral

- **Zweite Textstufe** (`{colors.ink-2}`): Leadtexte und alles, was unter einer
  Überschrift steht, ohne Fließtext zu sein.
- **Gedämpft** (`{colors.muted}`, `{colors.muted-2}`): Fließtext in
  Nebenrollen, Meta-Zeilen, Datumsangaben.
- **Papiertöne** (`{colors.tint}`, `{colors.tint-2}`): Abgesetzte Flächen
  innerhalb heller Bereiche.
- **Linien** (`{colors.line}`, `{colors.line-2}`): Trennung und Rahmen. Als
  Alpha-Werte auf Tinte definiert, damit sie sich dem Untergrund anpassen.

### Named Rules

**Die Farbe-gleich-Produkt-Regel.** Ein Buntwert erscheint ausschließlich dort,
wo ein konkretes Power-Platform-Produkt gemeint ist. Erscheint Farbe irgendwo
sonst, ist es ein Fehler — nicht eine Geschmacksfrage. Prüftest: Zu jedem
farbigen Element auf der Seite muss sich in einem Satz sagen lassen, welches
Produkt es meint.

**Die Zwei-Werte-Regel.** Jede Produktfarbe existiert doppelt. `--x` für alles,
was gelesen werden muss (Text, Linien, Icons); `--x-pure` für Balken, Ringe und
Farbschleier. Ein `--x-pure` hinter Text ist immer falsch.

**Die Kein-fünfter-Ton-Regel.** Es gibt vier Produkte und damit vier Farben. Ein
neuer Buntwert wird nur mit einem neuen Produkt eingeführt, nie für einen neuen
Anlass.

**Die Symbol-Regel.** In den Beispiel-Szenen der Startseite tragen Karten, die
eine App zeigen, ein eigenes kleines Symbol (22px) mit dem App-Namen daneben.
Keine Hersteller-Logos. Die Farbregel gilt auch hier: neutral für Outlook, Teams,
SharePoint und Dataverse, Produktfarbe nur für Power Automate und Power Apps.

## Typography

**Display Font:** Manrope (mit `-apple-system`, `Segoe UI`, `sans-serif`)
**Body Font:** Manrope — dieselbe Familie über die gesamte Hierarchie
**Label/Mono Font:** IBM Plex Mono (mit `ui-monospace`, `SF Mono`, `monospace`)

**Character:** Eine einzige Groteske trägt alles Gelesene, von der Hero-Zeile
bis zur Fußnote; die Hierarchie entsteht über Gewicht, Größe und Tracking, nicht
über einen Schriftwechsel. Daneben steht IBM Plex Mono als zweite Stimme, und
sie hat eine klare Zuständigkeit: alles, was gezählt, datiert oder etikettiert
ist. Der Wechsel zur Mono signalisiert „Messwert", nicht „technisch".

### Hierarchy

- **Display** (800, `clamp(2.6rem, 6.4vw, 5.2rem)`, 1.03): Ausschließlich
  Hero-Zeilen. Das aggressive Tracking von −0.042em ist bei dieser Größe kein
  Effekt, sondern optische Korrektur.
- **Headline** (700, `clamp(2rem, 4.2vw, 3.3rem)`, 1.08): Sektionsüberschriften.
  Mit `text-wrap: balance` gesetzt, damit Zeilen nicht als Einzelwort brechen.
- **Title** (700, `clamp(1.5rem, 2.3vw, 1.95rem)`, 1.1): Leistungs- und
  Schrittkarten.
- **Body** (400, `clamp(15px, 1.02vw, 17px)`, 1.62): Fließtext. Maßhaltend
  begrenzt — Leadtexte auf 44ch, Hero-Lede auf 53ch, Schritttexte auf 62ch.
- **Label** (400, 0.72rem, +0.14em, Versalien, Mono): Eyebrows, Kategorien,
  Datumsangaben, Dateinamen und Produktnamen in der Scroll-Animation.

### Named Rules

**Die Unterstrich-Regel.** Betonung innerhalb einer Überschrift ist ein
Unterstrich — nie Kursiv, nie Farbe. Das `<em>` wird auf `font-style: normal`
zurückgesetzt, auf Gewicht 800 gehoben und mit einer Unterstreichung in 0.06em
Stärke und 0.22 Deckkraft versehen. Kursive Headlines gibt es in diesem System
nicht.

**Die Mono-gleich-Messwert-Regel.** IBM Plex Mono erscheint nur, wo etwas
gezählt, datiert oder etikettiert wird. Fließtext in Mono ist immer falsch.

**Die Tracking-folgt-Größe-Regel.** Je größer der Grad, desto enger das
Tracking: −0.042em im Display, −0.032em in Headlines, −0.002em im Fließtext,
und ins Positive umgekehrt bei Labels (+0.14em).

## Layout

Ein einzelner zentrierter Textkorpus von maximal 1180px (`--wrap`), der auf
kleinen Bildschirmen über `width: min(1180px, calc(100% - 2.6rem))` einen
konstanten Randabstand von 1.3rem je Seite behält. Kein mehrspaltiges Raster als
Grundordnung — Spalten entstehen lokal in Karten- und Schrittlisten.

Der vertikale Rhythmus ist nicht auf eine feste Skala getaktet, sondern durchweg
viewport-relativ per `clamp()` gesetzt; Sektionsköpfe halten
`clamp(3rem, 6vh, 4.5rem)` Abstand zu ihrem Inhalt. Textblöcke sind konsequent
in `ch` begrenzt statt in Pixeln, damit die Zeilenlänge unabhängig von der
Schriftgröße stimmt.

Zwei Umbruchpunkte: **1020px** (mehrspaltige Bereiche fallen zusammen) und
**760px** (Navigation und Kartenraster gehen in die Einspaltigkeit; die
Scroll-Animation läuft ab hier von oben nach unten statt von links nach rechts).

## Elevation & Depth

Das System ist **fast flach**. Im Ruhezustand liegt auf Karten nur
`0 1px 2px rgba(16,18,21,.05)` — an der Wahrnehmungsschwelle, gerade genug, um
Reinweiß vom Papier zu trennen. Spürbare Tiefe ist ausschließlich eine Antwort
auf Interaktion: Beim Hover hebt sich das Element und der Schatten wächst auf
die zweite Stufe.

Getragen wird die Trennung im Ruhezustand nicht vom Schatten, sondern vom
Zusammenspiel aus Reinweiß auf warmem Off-White und einer 1px-Linie in 9 %
Tinte.

### Shadow Vocabulary

- **Ruhe** (`0 1px 2px rgba(16,18,21,.05), 0 1px 1px rgba(16,18,21,.03)`):
  Der Grundzustand aller Karten und Buttons.
- **Antwort** (`0 2px 6px rgba(16,18,21,.04), 0 14px 32px -14px rgba(16,18,21,.14)`):
  Hover und Fokus. Der weite, negativ gespreizte zweite Wert erzeugt den Anhub.

### Named Rules

**Die Ruhe-zuerst-Regel.** Flächen sind im Ruhezustand nahezu schattenlos.
Wächst ein Schatten, dann als Reaktion auf den Nutzer — nie, um Wichtigkeit zu
behaupten.

## Shapes

Zwei getrennte Formsprachen, streng nach Funktion getrennt: **Interaktives ist
vollrund, Flächiges ist gerundet-rechteckig.**

Buttons laufen mit `999px` zu echten Pillen aus. Flächen benutzen eine
dreistufige Radienskala — 10px für kleine Elemente, 16px für mittlere Container,
26px für die großen Leistungskarten.

Rahmen sind durchgehend 1px in Alpha-Tinte statt in einem festen Grau, damit sie
sich dem Untergrund anpassen. Es gibt keine gestrichelten oder doppelten
Rahmen.

### Named Rules

**Die Pillen-Regel.** Vollrund heißt anklickbar. Ein `999px`-Radius auf einem
nicht-interaktiven Element ist falsch, und ein Button mit eckigem Radius ebenso.

## Components

Der Grundcharakter ist **ruhig und griffig**: großzügige Innenmaße, ein weicher
Anhub um 2px beim Hover, lange Übergänge (0.35–0.5s) auf einer eigenen
Beschleunigungskurve (`cubic-bezier(.22,.61,.24,1)`). Nichts klickt hart, nichts
springt.

### Buttons

- **Shape:** Vollrunde Pille (`999px`), Innenmaß `0.85em 1.5em`, Schrift 0.92rem
  in Gewicht 600.
- **Primary:** Druckfarbe als Fläche, Weiß als Schrift, Rahmen in derselben
  Tinte. Trägt die Ruhe-Schattenstufe.
- **Ghost:** Reinweiß als Fläche, Druckfarbe als Schrift, 1px-Linie in 17 %
  Tinte.
- **Hover:** Anhub um 2px (`translateY(-2px)`), Schatten wächst auf die
  Antwort-Stufe. Ein enthaltener Pfeil (`.btn__arrow`) wandert dabei 4px nach
  rechts — die Bewegung geht in Leserichtung weiter, nicht zurück.
- **Fokus:** Für die Tastatur (`:focus-visible`) eine 2px-Linie in Druckfarbe
  mit 3px Abstand, auf allen interaktiven Elementen gleich. Bei Pillen folgt
  sie der Rundung.

### Cards / Containers

- **Corner Style:** 26px bei Leistungskarten, 16px bei mittleren Containern.
- **Background:** Reinweiß auf warmem Papier.
- **Shadow Strategy:** Ruhe-Stufe im Grundzustand, Antwort-Stufe beim Hover
  (siehe Elevation & Depth).
- **Border:** 1px in 9 % Tinte.
- **Internal Padding:** `clamp(1.8rem, 3vw, 2.6rem)` — skaliert mit dem
  Viewport statt in festen Stufen.
- **Isolation:** `isolation: isolate` plus `overflow: hidden`, damit farbige
  Schleier innerhalb der Karte bleiben.

### Navigation

- **Style:** Fixiert am oberen Rand, im Ausgangszustand vollständig
  transparent. Ab dem Scrollen (`.stuck`) legt sich Weiß mit 72 % Deckkraft
  darunter, mit `backdrop-filter: blur(14px) saturate(150%)` und einer
  Unterkante in 9 % Tinte.
- **Typography:** 0.92rem, Gewicht 500, zweite Textstufe.
- **Hover:** Eine 1.5px-Unterstreichung in Druckfarbe wächst über 0.35s von
  Breite 0 auf volle Breite — von links, nicht aus der Mitte.
- **Mobile:** Unter 760px bleiben Logo, „Erstgespräch" und ein runder
  Menüschalter in der Kopfzeile. Die Links klappen darunter auf, jede Zeile
  mindestens 48px hoch. Läuft das Skript nicht, stehen sie als zweite Zeile
  dauerhaft da.
- **Sprunglink:** „Zum Inhalt springen" als erste Station der Tabulatortaste,
  sichtbar nur mit Fokus.

### Signature Component: die Scroll-Animation „Ablauf"

Das prägendste Element der Seite, direkt unter dem Hero. Drei Akte, an den
Scrollfortschritt gekoppelt: verstreute Einzelteile eines manuellen Montags
(Zettel, Excel-Versionen, Freigabe-Mails), dann vier Stationen eines Ablaufs,
dann die Übergabe an das Team des Kunden. Keine Bilder, keine Bibliothek; die
Einzelteile sind HTML-Elemente, die per `transform` bewegt werden.

Die Animation macht die Farbregel zum Effekt. Der erste Akt ist vollständig
neutral. Farbe erscheint erst in dem Moment, in dem ein Produkt die Arbeit
übernimmt, als Punkt, Etikett und Farbschleier der jeweiligen Station. Die
fünfte Station, die der Kunde selbst baut, bleibt farblos, weil sie kein
Produkt meint.

- **Einzelteile:** Reinweiß oder Papierton, 1px-Linie in 17 % Tinte, 10px
  Radius (Zettel 3px). Sie tragen die Antwort-Schattenstufe, solange sie
  unterwegs sind. Dateinamen stehen in der Mono, weil sie Etiketten sind.
- **Stationen:** Reinweiß, 16px Radius, Ruhe-Schattenstufe. Oben das Ergebnis
  in den Worten des Fachbereichs, unten in der Mono das Produkt. Das Ergebnis
  steht vor dem Werkzeug.
- **Namensschilder:** „resultech" in Druckfarbe, „Ihr Team" in Reinweiß mit
  Linie. 6px Radius, keine Pille, weil sie nicht anklickbar sind.

Der Grundzustand ist der fertige Ablauf. Ohne JavaScript und bei
`prefers-reduced-motion` steht er statisch da, mit allen drei Überschriftzeilen
untereinander.

### Beispiel-Szenen

Nach den Leistungen folgen drei Szenen in derselben Technik, je eine pro
Produkt: Berichtswesen (Power BI, Gold), Freigaben (Power Automate, Blau),
Erfassung (Power Apps, Violett). Jede erzählt denselben Dreischritt: Was heute
verstreut liegt, was das Produkt übernimmt, was am Ende dasteht. Farbe erscheint
nur an dem, was das Produkt tut (Leitungspunkte, aktiver Schritt, Haken,
Farbschleier). Alle Inhalte sind erfundene Beispieldaten und so beschriftet. Ein
schwebender Wechsler am unteren Rand zeigt auf dem Desktop, in welchem Beispiel
man ist.

## Do's and Don'ts

### Do:

- **Do** jede Farbe rechtfertigen. Zu jedem Buntwert muss sich in einem Satz
  sagen lassen, welches Produkt er meint.
- **Do** `--x` für Lesbares und `--x-pure` für Flächen und Diagramme verwenden.
- **Do** Textblöcke in `ch` begrenzen (44ch für Leadtexte, 62ch für Fließtext),
  nicht in Pixeln.
- **Do** Betonung in Überschriften als Unterstrich setzen, mit `font-style`
  zurück auf `normal`.
- **Do** neue Abstände per `clamp()` viewport-relativ setzen, passend zum
  bestehenden Rhythmus.
- **Do** `prefers-reduced-motion` bei jeder neuen Bewegung mitbedenken — das
  System tut es bereits an seiner aufwendigsten Stelle.
- **Do** Grafiken als Inline-SVG oder CSS bauen. Auf den Seiten selbst gibt es
  bewusst keine Bilddatei; einzige Ausnahme ist das Vorschaubild `og.png` für
  geteilte Links.

### Don't:

- **Don't** einen fünften Buntwert einführen. Vier Produkte, vier Farben.
- **Don't** Karten in Karten schachteln, Icon-Kächelchen über Überschriften
  setzen oder lila-blaue Verläufe einsetzen. Die SaaS-Startup-Landingpage ist
  die bestätigte Anti-Referenz.
- **Don't** Schatten benutzen, um Wichtigkeit zu behaupten. Tiefe ist eine
  Antwort auf Interaktion.
- **Don't** den Einzelteilen oder Namensschildern der Scroll-Animation Farbe
  geben. Farbe gehört dort nur den vier Stationen.
- **Don't** Fließtext in IBM Plex Mono setzen.
- **Don't** `margin` an `<p>` innerhalb von `.prose` setzen — die Absatzabstände
  regelt `.prose > * + *`, und ein eigenes Margin hebt die Regel auf.
- **Don't** `width`, `height`, `padding` oder `margin` animieren. Das System
  bewegt `transform` und `opacity`.
