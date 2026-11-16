# Salitreeni

Kevyt treenipäiväkirja ja voimaohjelma puhelimeen. Pelkät staattiset tiedostot (HTML + JS + CSS), ei palvelinta eikä kirjautumista. Data tallentuu puhelimen selaimeen (localStorage), ja sovellus toimii ilman verkkoa.

## Ohjelma

| | A – Voima | B – Voima | C – Keskivartalo |
|---|---|---|---|
| Lantiosarana | Maastaveto 3×5–6 | Lantionnosto laitteessa 3×8–10 | Dead bug |
| Kyykky | Takakyykky 3×6–8 | Jalkaprässi 3×8–10 | Pallof-punnerrus |
| Työntö | Penkkipunnerrus 3×6–8 | Vinopenkki käsipainoilla 3×6–8 | Sivulankku |
| Veto | Ylätalja 3×8–10 | Kaapelisoutu 3×8–10 | Yhden käden kanto |
| Lisä | Kasvoveto 2×12–15 | Etureisilaite 2×10–12 | Lintukoira + liikkuvuus |

Rytmi A → C → B. Jokaisen liikkeen voi vaihtaa ⇄-napista vaihtoehtoon (esim. vinopenkki käsipainoilla, kulmasoutu tangolla), ja valinta jää muistiin.

Keskivartalo-, liikkuvuus- ja lämmittelyliikkeissä on liikekuva, ja jokaisessa liikkeessä on video-linkki YouTube-hakuun. Aikaliikkeissä (sivulankku, kööpenhamina-lankku) ▶-pitoajastin laskee valmistautumisen, molemmat puolet ja puolen vaihdon, kuittaa sarjan ja käynnistää levon.

**Progressio (tuplaprogressio):** kun kaikki sarjat yltävät toistohaarukan ylärajaan eikä yksikään jäänyt alle kahden varastotoiston → paino nousee. Kaksi kertaa vajaaksi → −10 %.
**Kuormanhallinta:** 4 ensimmäistä voimatreeniä 2 työsarjalla, tavoite RPE 6–7, "Väsynyt"-valinta = kevyt päivä (−1 sarja, −10 %). Askelkyykyt suositellaan 12 voimatreenin jälkeen.

Ohjelma muokataan `app.js`:n alussa olevista `EX`- ja `SESSIONS`-taulukoista.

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
