# Salitreeni

Kevyt treenipäiväkirja ja voimaohjelma puhelimeen. Pelkät staattiset tiedostot (HTML + JS + CSS), ei palvelinta eikä kirjautumista. Data tallentuu puhelimen selaimeen (localStorage), ja sovellus toimii ilman verkkoa.

## Ohjelma: 2-2-2

Perustuu Alain Gonzalezin kirjaan *The 2-2-2 Method* (2025): **2 koko kropan treeniä viikossa, 2 työsarjaa per liike, 2 toistoa varastoon.**

| | Päivä 1 | Päivä 2 |
|---|---|---|
| 1 | Jalkaprässi 2×6–8 | Rintatuettu soutu 2×6–10 |
| 2 | Rintaprässi laitteessa 2×6–10 | Vinopenkki käsipainoilla 2×6–10 |
| 3 | Ylätalja 2×6–10 | Lantionnosto tangolla 2×6–10 |
| 4 | Romanialainen maastaveto 2×6–10 | Bulgarialainen kyykky 2×6–10 |
| 5 | Vipunosto sivulle taljassa 2×10–12 | Vipunosto sivulle taljassa 2×10–12 |
| 6 | Hauiskääntö vinopenkillä 2×8–12 | Ranskalainen punnerrus tangolla 2×8–12 |
| 7 | Käänteinen peck deck 2×10–12 | Kohautukset jyrkällä vinopenkillä 2×8–12 |

Palautus: moninivelliikkeet 3–5 min, apuliikkeet noin 2 min. Jokaisella liikkeellä on kirjan mukaiset vaihtoehdot (⇄), ja valinta jää muistiin. Lisäksi lantionnoston voi vaihtaa laitteeseen (oma lisäys, ei kirjasta).

**Progressio (tuplaprogressio):** kun molemmat sarjat yltävät toistohaarukan ylärajaan, paino nousee pienimmällä lisäyksellä ja toistot palaavat alarajaan. Jos raskaimmissa sarjoissa jäi varastoon 4+, paino nousee heti noin 5 %. Jos varastoon jäi 0, paino pysyy. Kaksi kertaa vajaaksi → −10 %.
**Kevyt päivä:** "Väsynyt"-valinta = painot −10 %, 3–4 toistoa varastoon.
**Kävely treenin jälkeen:** 30 min juoksumatolla, 6 × 5 min jaksot (kulma 2–12 %, 4,0–5,1 km/h). Jaksoajastin piippaa vaihdon kohdalla ja ruksaa tehdyt jaksot.
**48 h:** etusivu kertoo, kauanko edellisestä treenistä on kulunut.

**Näkymät:** treenissä näkyy yksi liike kerrallaan. Sarjan jälkeen kysytään varastoon jääneet toistot, ja sitten lepoaika näkyy isona alareunassa. Treenin lopussa näkyvät ennätykset ja ensi kerran painot, Kehitys-sivulla viikkokalenteri ja käyrät. Värit Jääkiekkoliiton paletista: jää = tee tämä nyt, valkoinen/sininen = tehty, kulta = ennätys. Liikkeet valitaan ennen aloitusta, ja kävelyn voi tehdä myös omana harjoituksenaan (ei vaikuta voimapäivien vuorotteluun).

Ohjelma muokataan `app.js`:n alussa olevista `EX`- ja `SESSIONS`-taulukoista. Aiemman A/B/C-ohjelman treenit näkyvät edelleen historiassa.

## Julkaisu GitHub Pagesiin

1. Luo GitHubissa uusi repo, esim. `salitreeni` (Public; Pages vaatii ilmaistililla julkisen repon).
2. Lataa tämän kansion tiedostot repoon: **Add file → Upload files** ja raahaa kaikki tiedostot (ei kansiota).
3. **Settings → Pages → Source: Deploy from a branch → `main` / `(root)` → Save.**
4. Hetken päästä sovellus on osoitteessa `https://<käyttäjänimi>.github.io/salitreeni/`.
5. Avaa osoite iPhonen Safarissa → **Jaa → Lisää Koti-valikkoon**.

Tai komentoriviltä:

```bash
cd ~/"Oma kehitys/salitreeni"
git init -b main && git add . && git commit -m "Salitreeni v1"
git remote add origin https://github.com/<käyttäjänimi>/salitreeni.git
git push -u origin main
```

**Päivitykset:** muuta `sw.js`:n `CACHE`-versio (esim. `salitreeni-v2`) aina kun julkaiset muutoksia. Puhelin hakee uuden version taustalla, ja se näkyy viimeistään toisella avauskerralla.

**Data ei siirry GitHubiin.** Treenit ovat vain puhelimessa. Ota välillä varmuuskopio (Ohjelma → Vie tiedot).

## Paikallinen testaus

```bash
cd ~/"Oma kehitys/salitreeni" && python3 -m http.server 8765
```

**Muistutukset ja korjaukset:** etusivu muistuttaa varmuuskopiosta neljän treenin välein. Liikkeille voi kirjoittaa omia muistiinpanoja, ja vanhan treenin tuloksia voi korjata Historia-sivulla. Jos liike ei etene neljään kertaan, sovellus ehdottaa kevennystä tai liikkeen vaihtoa.
