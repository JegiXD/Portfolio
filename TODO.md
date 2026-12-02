# Izboljšave portfelja in življenjepisa

## Dogovor po kariernem svetovanju

- [x] Obdržan in dopolnjen je en kratek **Profile** na začetku angleškega CV-ja. Izhodiščni CV je že imel en **Profile**. Primeri v profilu temeljijo na razvoju igralnih mehanik v C#/Unityju in povezavi mobilne aplikacije Flutter s krmilnikom ESP8266.
- [x] Izpisana sta uradno ime programa in opis prve stopnje visokošolskega strokovnega študija, fakulteta pa je navedena s polnim imenom. Poimenovanje je usklajeno v CV-ju in na strani. [FERI v slovenščini](https://feri.um.si/studij/programi/prva-stopnja/vs/itk/) · [FERI v angleščini](https://feri.um.si/en/study/programmes/first-cycle/vs/itk/)
- [x] Hranilnik ima opisan namen, osebni prispevek in tehnologije. Dokumentacija potrjuje izdelavo naprave ter ročno in časovno nastavljeno hranjenje prek lokalnega omrežja.
- [x] Pri VineLife sta v obeh jezikih ločeni razvojna različica brez spletne povezave in načrtovani funkciji, sodelovalno igranje in napredovanje z razširjanjem posestva. Opis se opira na obstoječa poročila Main o pridelavi vina, trgovanju in shranjevanju ter na README projekta. CV povezuje na javno galerijo zaslonskih slik.
- [x] Za ComfortFriends sta na strani in v CV-ju opisana potrjeno samostojno avtorstvo in prispevek od koncepta do API-ja in baze SQLite, zajem fotografij ter skupinski vir objav. Povezava je označena kot spletni predogled.
- [x] Tri kompetence izhajajo iz uporabnikovega opisa dela. Zanimanje vodi v raziskovanje in učenje, pri problemu vztraja do delujoče rešitve, obetavne ideje pa preveri z zgodnjim prototipom.
- [ ] Neobvezno dodaj javni VineLife demo, če bo na voljo. Javna galerija že predstavlja projekt.
- [x] CV in uvod portfelja izpostavita študentsko delo v razvoju programske opreme pred začetnimi (junior) vlogami.

Oglasi za delo so zasebni namigi za raziskovanje delodajalcev in zahtev. Aktualnost preveri pred prijavo.

## Preverjanje

- [x] `node --check script.js`, `git diff --check` in neodvisen statični pregled so potrdili 99 ključev v HTML-ju in 2 dinamična ključa v vsakem jeziku, 17 sklicev na lokalne datoteke, 9 fragmentov in 11 ciljev ARIA. Vir CV-ja ima še 6 veljavnih ciljev ARIA.
- [x] V Orci sta bili preverjeni širini 390 in 1280 px, preklop SL/EN, besedilo ComfortFriends, tri kompetence, oba opisa stanja VineLife in ohranitev jezika po osvežitvi. Tipkovnica je uspešno upravljala meni in vse tri galerije, predogled pa je po Escape vrnil fokus na sliko. Konzola je bila prazna. Lokalni strežnik je oba povezana PDF-ja vrnil z 200 in vrsto `application/pdf`.
- [x] Končni CV je bil iz HTML-ja izvožen s Chromom in pregledan s PDFKit. Enostranski A4 ima izbirno besedilo, 8 klikljivih povezav, jezik `en` in strukturne oznake. Po prikazu so vsi znaki in odstavki vidni.
- [x] Poročilo hranilnika je bilo vizualno pregledano na vseh 35 straneh. Stran 2 vsebuje samo številko strani. PDFKit je potrdil vseh 46 veljavnih notranjih ciljev.
- [x] Časovno omejene zahteve s sledenjem preusmeritvam so vrnile HTTP 200 za javni portfelj, GitHub, javno dokumentacijo hranilnika in začetni URL ComfortFriends. Orca je sledila preusmeritvi JavaScript na `comfort-friends-api.onrender.com` in prikazala vstopno stran aplikacije. Objavljeni HTML portfelja vsebuje cilj `#vineyard`.
- [ ] LinkedIn ob neposredni zahtevi vrne 999, v brskalniku pa zahteva prijavo. Primernost cilja lahko potrdi uporabnik v prijavljeni seji. Obstoječi URL je ohranjen.
- [x] Dve oznaki povezave pri tabeli na 16. strani poročila hranilnika zdaj kažeta na isti preverjeni cilj z vezajem kot bibliografija (HTTP 200). Popravljeni sta samo dve polji URI. Dolžina PDF-ja, izluščeno besedilo in drugi cilji so enaki. PDFKit je vseh 35 strani izrisal slikovno identično izvirniku.

Prejšnji pregled kode je odpravil sprejem neveljavnega jezika iz shrambe, manjkajoče prevode atributov, zaklenjeno pomikanje ob spremembi širine in nedostopne predoglede galerij. Postopek za ponovitev preverjanja je v [README.md](README.md).

## ComfortFriends in obseg pregleda

Pregled kode je potrdil vgrajeni SQLite, parametrizirane poizvedbe, zgoščevanje gesel z naključno soljo, prijavne seje s potekom in preklicem, preverjanje članstva pri fotografijah, potek dokazil ter omejitve zahtevkov. Strežniško preverjanje slik temelji na vrsti, velikosti in osnovnih označevalnikih formata. Produkcijska konfiguracija in hramba zunaj aplikacije ostajata izven obsega.

`node --test tests/*.test.js` v ComfortFriends je z Node v22.15.0 uspešno izvedel vseh 42 obstoječih domenskih in integracijskih testov. Testi uporabljajo začasno ali pomnilniško bazo, začasne fotografije in lokalna vrata. Pregled je omejen na izvorno kodo in lokalne teste.
