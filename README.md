# JC4042 Marathon

Vor dem 40er die vollen 42 km. Kostenloser Lauf am **20. März 2027** im Raum München.

🌐 Website: https://jc4042.github.io/jc4042/
📸 Instagram: [@jc40.42](https://www.instagram.com/jc40.42/)
✉️ jc4042@outlook.com

## Website pflegen
- Texte der Startseite stehen in `index.html`, das Design in `style.css`. Auf GitHub die Datei öffnen, Stift-Symbol, Text ändern, „Commit changes“. Nach ca. 1 Minute ist die Änderung online.
- Anmeldeformular und Countdown: `main.js` (`TALLY_ID`, `RENNTAG`).
- Ergebnisse nach dem Lauf: in `ergebnisse.js` bei `ERGEBNISSE` eintragen (eine Zeile pro Person).
- Bilder liegen in `img/`, Logo `logo.jpg`, Schriften lokal in `fonts/`.

## Sicherheit
- Content Security Policy im `<head>` beider Seiten: erlaubt nur eigene Dateien und Tally. Neue externe Dienste müssen dort ergänzt werden, sonst blockiert der Browser sie.
- Kein Inline-JavaScript und keine `style="..."`-Attribute verwenden (werden blockiert).

## Distanz vorauswählen (Tally)
Die Distanz-Karten öffnen das Formular mit vorausgewählter Distanz (`?distanz=...` im Embed-Link).
Dafür im Tally-Formular ein Hidden Field `distanz` anlegen und es beim Dropdown „Distanz“ unter
„Default answer“ auswählen. Die Optionen müssen exakt heißen: `Kinderlauf`, `10 km`, `21 km`, `42 km Marathon`.
