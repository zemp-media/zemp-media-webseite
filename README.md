# zemp-media.ch – statische Webseite für GitHub Pages

Nachbau der Wix-Seite als reines HTML/CSS. Kein Build-Schritt und keine Abhängigkeiten.

## Inhalt

| Datei / Ordner | Zweck |
|---|---|
| `index.html` | Startseite (Hero, Über mich, Mein Angebot, Kontakt) |
| `impressum.html`, `datenschutz.html` | Rechtliche Seiten (erreichbar auch unter `/impressum` und `/datenschutz`, wie bei Wix) |
| `404.html` | Fehlerseite |
| `assets/css/style.css` | Gesamtes Design. Farben oben unter `:root` |
| `assets/js/main.js` | Mobile-Menü, aktiver Menüpunkt, Kontaktformular |
| `assets/img/` | Bilder (komprimiert) |
| `assets/fonts/` | Schrift «Nunito Sans», lokal eingebunden (keine Google-Fonts-Abfrage) |
| `CNAME` | Eigene Domain für GitHub Pages: `www.zemp-media.ch` |
| `.nojekyll` | Sagt GitHub, dass die Dateien unverändert ausgeliefert werden |
| `robots.txt`, `sitemap.xml` | Für Suchmaschinen |

## Bevor die Seite live geht

### 1. Kontaktformular aktivieren (Web3Forms, gratis)
1. Auf https://web3forms.com die E-Mail `info@zemp-media.ch` eingeben und so den Access Key anfordern.
2. In `index.html` den Platzhalter `DEIN_WEB3FORMS_KEY` durch den Key ersetzen.
3. Eine Testanfrage senden.

### 2. Auf GitHub veröffentlichen
1. Neues **öffentliches** Repository anlegen, z. B. `zemp-media-website`.
2. Den **Inhalt** dieses Ordners hochladen, nicht den Ordner selbst. `index.html` muss auf oberster Ebene liegen. Die Datei `.nojekyll` ist versteckt, also im Explorer ausgeblendete Dateien einblenden oder GitHub Desktop verwenden.
3. *Settings → Pages* → Source: «Deploy from a branch», Branch `main`, Ordner `/ (root)`.
4. *Custom domain* = `www.zemp-media.ch` (steht bereits in der Datei `CNAME`).
5. Empfohlen: Domain zuerst unter *Profil → Settings → Pages → Verified domains* verifizieren.

### 3. DNS bei Hostpoint umstellen
1. Im Hostpoint Control Panel die Nameserver der Domain von Wix (`ns14/ns15.wixdns.net`) zurück auf Hostpoint stellen.
2. Folgende Einträge setzen:
   - `A` für `zemp-media.ch` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` für `www` → `<dein-github-name>.github.io`
   - **MX-Einträge für die E-Mails unverändert lassen** (mx1/mx2.mail.hostpoint.ch)
3. Sobald die Seite läuft, in GitHub «Enforce HTTPS» aktivieren (das kann bis zu 24 h dauern).
4. Erst danach das Wix-Abo kündigen.

## Bitte prüfen
- **Datenschutzerklärung:** Sie wurde für das neue Setup neu geschrieben (GitHub Pages, Web3Forms, Calendly-Link, keine Cookies, kein Tracking). Die alte Wix-Version erwähnte Google Analytics, Facebook-Pixel, Mailchimp und Hostpoint als Webhoster. Diese Dienste laufen auf der neuen Seite nicht. Falls du später Analytics o. Ä. einbaust, muss die Erklärung ergänzt werden. Bitte gegenlesen, dies ist keine Rechtsberatung.
- **Schrift:** Wix nutzte «Avenir» (lizenzpflichtig). Auf Macs/iPhones wird Avenir weiterhin angezeigt, sonst die freie, sehr ähnliche «Nunito Sans».

## Änderungen machen
Texte direkt in den HTML-Dateien anpassen, speichern und auf GitHub hochladen (bzw. in GitHub Desktop «Commit» und «Push»). Nach ca. einer Minute ist die Änderung live.
Lokale Vorschau: `index.html` per Doppelklick im Browser öffnen.
