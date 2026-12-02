# Tilen Jäger — Portfolio

Osebni portfolio Tilna Jägerja, študenta informatike in tehnologij komuniciranja
na FERI ter tehnika mehatronike.

## Vsebina

- predstavitev, znanja in izobrazba,
- galerije projektov z lightbox prikazom slik,
- dvojezični slovenski in angleški vmesnik,
- odzivna postavitev za računalnike in mobilne naprave,
- povezava do CV-ja in kontaktnih kanalov.

## Izbrani projekti

- **ComfortFriends** — aplikacija za dnevne izzive, napredek in povezovanje prijateljev,
- **Avtomatski hranilnik za domače živali** — ESP8266, Arduino, Flutter in 3D tisk,
- **VineLife** — prvoosebna simulacija vinogradništva v razvoju, Unity 6 in C#.

## Tehnologije

Projekt je izdelan z uporabo HTML5, CSS3 in JavaScripta brez zunanjega
JavaScript ogrodja.

## Struktura projekta

```text
.
├── Files/       # Urejevalni HTML, izvoženi CV in dokumentacija projektov
├── Images/      # Fotografije, ikona in slike projektov
├── index.html   # Vsebina strani
├── script.js    # Interakcije in prevodi
└── style.css    # Postavitev in oblikovanje
```

## Ogled strani

[Odpri portfolio](https://jegixd.github.io/Portfolio/)

## Lokalni zagon

V mapi projekta zaženi:

```bash
python3 -m http.server 8000
```

Nato odpri [http://localhost:8000](http://localhost:8000).

## Urejanje in izvoz CV-ja

Uredi [Files/Tilen_Jager_CV.html](Files/Tilen_Jager_CV.html). Datoteka vsebuje angleško besedilo, ločena razdelka za tehnična znanja in način dela ter slog za tisk na A4. Iz korena projekta jo z nameščenim Chromom na macOS izvozi v začasno mapo.

```bash
cv_export_dir=$(mktemp -d /tmp/portfolio-cv.XXXXXX)
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless --disable-background-networking \
  --user-data-dir="$cv_export_dir/chrome" --no-pdf-header-footer \
  --print-to-pdf="$cv_export_dir/Tilen_Jager_CV.pdf" \
  "file://$PWD/Files/Tilen_Jager_CV.html"
```

V predogledu preveri vse strani, berljivost, robove, označevanje besedila in povezave. Nato z ukazom `cp "$cv_export_dir/Tilen_Jager_CV.pdf" Files/Tilen_Jager_CV.pdf` posodobi datoteko, do katere vodi portfelj. Lokalno še enkrat odpri povezavo do CV-ja z uvodne strani.

## Odprte naloge in preverjanje

[TODO.md](TODO.md) vsebuje dogovorjene izboljšave in ugotovitve pregleda kode.

- V korenu repozitorija zaženi `node --check script.js` in `git diff --check`.
- Odpri lokalno stran v brskalniku in v orodjih za razvijalce preveri konzolo in zavihke z omrežnimi zahtevami. Preklopi SL/EN, osveži stran ter preveri opise projektov, oznako spletnega predogleda ComfortFriends, tri kompetence v razdelku O meni, izobrazbo in dostopna imena kontrolnikov.
- Na mobilni in namizni širini uporabi Tab, Enter in Escape za navigacijo in galerije. V vsaki galeriji izberi sliko s puščicama ali gumbi pod sliko, odpri predogled ter po zaprtju preveri povratek fokusa. Odpri lokalna PDF-ja in preskusi notranje povezave.
