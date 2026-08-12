# Website für ein Waisenhaus-Projekt — Grundgerüst

Eine statische Website mit Redaktionsoberfläche. Gebaut mit **Astro**,
Inhalte pflegbar über **Sveltia CMS**, Hosting kostenlos bei Cloudflare Pages
oder Netlify.

Laufende Kosten: **nur die Domain, ca. 15 €/Jahr.**

---

## Inhalt

1. [Was du auf dem Mac installieren musst](#1-was-du-auf-dem-mac-installieren-musst)
2. [Projekt starten](#2-projekt-starten)
3. [Wie das Projekt aufgebaut ist](#3-wie-das-projekt-aufgebaut-ist)
4. [Die wichtigsten Handgriffe](#4-die-wichtigsten-handgriffe)
5. [Online stellen](#5-online-stellen)
6. [CMS einrichten](#6-cms-einrichten)
7. [Vor dem echten Start](#7-vor-dem-echten-start)
8. [Wenn etwas nicht geht](#8-wenn-etwas-nicht-geht)

---

## 1. Was du auf dem Mac installieren musst

### Node.js

Auf [nodejs.org](https://nodejs.org) den **LTS**-Button klicken (aktuell
Version 24) und den `.pkg`-Installer ausführen. Nicht "Current" nehmen —
Astro unterstützt keine ungeraden Versionsnummern.

Prüfen im Terminal (Programme → Dienstprogramme → Terminal):

```bash
node --version
```

Es muss `v22.12` oder höher erscheinen.

### Git

Meist schon da. Prüfen:

```bash
git --version
```

Kommt eine Fehlermeldung, schlägt macOS von selbst die Installation der
Entwicklerwerkzeuge vor — einfach bestätigen.

Einmalig deinen Namen hinterlegen:

```bash
git config --global user.name "Dein Name"
git config --global user.email "deine@email.de"
```

### VS Code

Von [code.visualstudio.com](https://code.visualstudio.com) laden und in den
Programme-Ordner ziehen. Dann in VS Code links auf das Extensions-Symbol
(die vier Quadrate) und diese beiden installieren:

- **Astro** (von astro-build) — Syntax-Highlighting für `.astro`-Dateien
- **Astro Snippets** — optional, spart Tipparbeit

> **Warum nicht PyCharm?** PyCharm versteht `.astro`-Dateien nicht. Du hättest
> kein Highlighting und keine Fehlerprüfung. Für Python bleibt PyCharm super,
> für dieses Projekt ist VS Code das richtige Werkzeug.

---

## 2. Projekt starten

Ordner entpacken, Terminal öffnen, in den Ordner wechseln:

```bash
cd ~/Downloads/waisenhaus-site
```

> Tipp: Statt den Pfad zu tippen, kannst du `cd ` schreiben (mit Leerzeichen)
> und dann den Ordner aus dem Finder ins Terminal ziehen.

Dann einmalig die Abhängigkeiten installieren:

```bash
npm install
```

Und die Vorschau starten:

```bash
npm run dev
```

Im Terminal erscheint eine Adresse wie `http://localhost:4321`. Die im Browser
öffnen — die Seite läuft. **Lass das Terminal offen**, solange du arbeitest.
Jede Änderung an einer Datei erscheint sofort im Browser, ohne Neuladen.

Beenden mit `Ctrl + C` im Terminal.

---

## 3. Wie das Projekt aufgebaut ist

```
waisenhaus-site/
├── src/
│   ├── data/
│   │   └── site.json          ← Spendenlink, Name, Kontaktdaten
│   ├── content/
│   │   ├── aktuelles/         ← ein .md pro Beitrag = eine Unterseite
│   │   └── projekte/          ← die drei Arbeitsbereiche
│   ├── pages/                 ← eine Datei = eine Seite der Website
│   ├── layouts/
│   │   └── BaseLayout.astro   ← Kopf/Fuß, gilt für alle Seiten
│   ├── components/            ← wiederverwendbare Bausteine
│   └── styles/
│       └── global.css         ← ALLE Farben und Schriften
├── public/
│   ├── admin/                 ← die CMS-Oberfläche
│   ├── media/                 ← Bilder
│   └── favicon.svg
└── astro.config.mjs           ← hier die echte Domain eintragen
```

**Die eine Idee, die du verstehen musst:** Der Ordner `src/pages/` bildet die
Adressen der Website ab. `src/pages/kontakt.astro` wird zu `/kontakt/`. Neue
Datei anlegen = neue Seite. Mehr Routing gibt es nicht.

**Die zweite Idee:** Eine `.astro`-Datei hat zwei Teile. Oben zwischen den
`---` steht JavaScript, das beim *Bauen* einmal läuft (Daten holen, sortieren).
Darunter steht HTML. Beim Besucher kommt nur fertiges HTML an — kein
JavaScript, keine Datenbank. Deshalb ist die Seite schnell und praktisch nicht
angreifbar.

---

## 4. Die wichtigsten Handgriffe

### Spendenlink ändern

`src/data/site.json`, Feld `spendenlink`. Der Link steht **nur an dieser einen
Stelle** und wirkt automatisch auf allen Buttons der Seite.

### Neuen Beitrag schreiben

Neue Datei in `src/content/aktuelles/`, z. B. `2026-09-weihnachten.md`:

```markdown
---
titel: Überschrift des Beitrags
datum: 2026-09-14
kurzfassung: Ein bis zwei Sätze für die Übersicht.
entwurf: false
---

Hier der Text. **Fett** mit Sternchen, ## für Zwischenüberschriften.
```

Die Unterseite entsteht automatisch. Setzt du `entwurf: true`, ist der Beitrag
noch unsichtbar.

### Farben ändern

`src/styles/global.css`, ganz oben im `:root`-Block. Ändere z. B.
`--primary` und die ganze Seite wechselt die Hauptfarbe.

### Bilder einsetzen

Datei nach `public/media/` legen und im Beitrag als `/media/dateiname.jpg`
verlinken. Vorher verkleinern — Fotos direkt aus der Kamera sind viel zu
groß und machen die Seite langsam.

---

## 5. Online stellen

**a) Auf GitHub hochladen**

Auf [github.com](https://github.com) ein neues, leeres Repository anlegen
(z. B. `waisenhaus-site`). Dann im Projektordner:

```bash
git init
git add .
git commit -m "Erste Version"
git branch -M main
git remote add origin https://github.com/DEIN-NAME/waisenhaus-site.git
git push -u origin main
```

**b) Bei Cloudflare Pages verbinden**

Auf [dash.cloudflare.com](https://dash.cloudflare.com) → Workers & Pages →
Create → Pages → Connect to Git → dein Repository wählen. Einstellungen:

| Feld | Wert |
|---|---|
| Framework preset | Astro |
| Build command | `npm run build` |
| Output directory | `dist` |

Fertig. Ab jetzt gilt: **jeder `git push` veröffentlicht die neue Version
automatisch.** Du musst nie wieder Dateien hochladen.

**c) Domain verbinden**

Domain bei INWX oder Netcup registrieren — als **Inhaber die Organisation
eintragen**, bezahlen kannst du. Nimm eine `.org`, keine `.de` (siehe unten).
Dann in Cloudflare unter "Custom domains" hinzufügen.

---

## 6. CMS einrichten

Damit die Organisation selbst Inhalte pflegen kann:

1. In `public/admin/config.yml` bei `repo:` deinen GitHub-Namen und den
   Repository-Namen eintragen.
2. Eine GitHub OAuth App anlegen (GitHub → Settings → Developer settings →
   OAuth Apps) und den dazugehörigen Auth-Dienst einrichten. Cloudflare bietet
   dafür einen fertigen Worker; die aktuelle Anleitung steht in der
   [Sveltia-Dokumentation](https://sveltiacms.app/).
3. Die Redakteure als Mitarbeiter zum GitHub-Repository einladen.

Danach erreichbar unter `https://eure-domain.org/admin/`.

**Zwei ehrliche Einschränkungen:**

- Jede Person, die bearbeiten soll, braucht einen **GitHub-Account**. Für
  nicht-technische Leute ist das eine echte Hürde.
- Sveltia unterstützt **mehrere gleichzeitige Bearbeiter noch nicht offiziell**.
  Für ein kleines Team, in dem selten zwei Leute gleichzeitig schreiben, ist
  das kein Problem — bei mehr Betrieb solltest du auf Sanity oder Storyblok
  ausweichen, wo Redakteure sich einfach mit E-Mail und Passwort anmelden.

---

## 7. Vor dem echten Start

- [ ] Alle Platzhalter-Texte durch echte Inhalte ersetzt
- [ ] `src/data/site.json` vollständig ausgefüllt, echter Spendenlink drin
- [ ] Echte Domain in `astro.config.mjs` bei `site:` eingetragen
- [ ] Impressum von der Organisation geliefert und freigegeben
- [ ] Datenschutzerklärung geprüft
- [ ] Platzhalterbilder durch echte Fotos ersetzt — **nur mit dokumentierter
      Einwilligung**, besonders bei Kindern
- [ ] Auf dem Handy angeschaut
- [ ] Spenden-Button getestet: landet er wirklich auf der richtigen Seite?
- [ ] Domain auf die Organisation registriert, nicht auf dich
- [ ] Schriftlich festgehalten, wer den Auth-Code bekommt und wie lange du
      die Domain zahlst

### Warum keine .de-Domain

Nach den DENIC-Bedingungen muss ein Domaininhaber ohne Sitz in Deutschland
eine zustellungsbevollmächtigte Person in Deutschland benennen. Gerichte haben
bestätigt, dass Klagen wirksam an diese Person zugestellt werden können — das
wärst dann du. Bei `.org` gibt es diese Anforderung nicht.

### Warum kein Cookie-Banner nötig ist

Die Seite lädt nichts von fremden Servern: keine Google Fonts, kein Analytics,
keine eingebetteten Videos, keine Karten. Es werden keine Cookies gesetzt.
**Sobald du eines davon einbaust, ändert sich das** — dann brauchst du ein
Banner und die Datenschutzerklärung muss ergänzt werden.

---

## 8. Wenn etwas nicht geht

**`command not found: npm`** → Node.js ist nicht installiert oder das Terminal
war beim Installieren schon offen. Terminal schließen und neu öffnen.

**`Cannot find module`** → `npm install` im Projektordner ausführen.

**Build bricht mit einem Schema-Fehler ab** → In einer Markdown-Datei fehlt
ein Pflichtfeld oder das Datum hat das falsche Format (`YYYY-MM-DD`). Die
Fehlermeldung nennt die Datei. Das ist Absicht: lieber ein abgebrochener
Build als eine kaputte Seite online.

**Änderung erscheint nicht** → Läuft `npm run dev` noch? Bei Änderungen an
`astro.config.mjs` musst du neu starten.

**Port 4321 belegt** → `npm run dev -- --port 4322`

---

## Befehle im Überblick

| Befehl | Wirkung |
|---|---|
| `npm install` | Abhängigkeiten installieren (einmalig) |
| `npm run dev` | Vorschau auf localhost:4321 starten |
| `npm run build` | Fertige Seite nach `dist/` bauen |
| `npm run preview` | Gebaute Seite testen |
