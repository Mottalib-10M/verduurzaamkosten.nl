# Plan de test — verduurzaamkosten.nl (site n° 15) — préparé le 2026-11-26

Rien n'a été lancé (ni Playwright, ni captures, ni `check:navigateur`) : ce fichier dit quoi lancer à la phase de test.

## Réglages

- Dossier du site : `~/Documents/GitHub/a-publier/Mottalib-10M/verduurzaamkosten.nl`
- Port : **6451** (`npm run preview` sert `dist/` sur `127.0.0.1:6451`)
- `--langue=nl-NL` (fuseau Europe/Amsterdam) ; second passage facultatif en `--langue=en-GB` sur `/en/`
- `--site=verduurzaamkosten` (présent dans l’adresse canonique `verduurzaamkosten.nl` ; le titre ne porte pas le nom du site)
- Dossier de sortie : `reports/test-naif-AAAA-MM-JJ/captures` (neuf)

## Gestes

- Champ nombre : `taper=#<id>=<valeur>` (ids ci-dessous, forme `outil-<mini>-<champ>`, `home-netto-<champ>` sur l'accueil).
- Choix en boutons (≤ 5 options, sans valeur par défaut) : `cliquer=[data-boutons] button:nth-of-type(N)` ; s'il y a plusieurs groupes sur la page, viser le bon `fieldset[data-boutons]`.
- Liste déroulante (`<select>`) : `choisir=#<id>=<valeur>` (les valeurs sont des indices : 0, 1, 2…).
- Réglages avancés repliés : `ouvrir=[data-repli]` avant de taper dedans. Détails du calcul : `ouvrir=[data-details]` ; sources : `ouvrir=[data-sources]`.
- Tant qu'aucune valeur n'est tapée, l'écran montre l'exemple annoncé (« Voorbeeld: hoekwoning uit 1975 in Utrecht, 1.400 m³ gas per jaar, energielabel D »). Après la première saisie, la mention d'exemple disparaît : le vérifier sur la capture.

## Commande (un seul passage, sous le verrou)

```sh
cd ~/Documents/GitHub
bash _trame/test-naif/check-puis-captures.sh \
  a-publier/Mottalib-10M/verduurzaamkosten.nl 6451 \
  a-publier/Mottalib-10M/verduurzaamkosten.nl/reports/test-naif-AAAA-MM-JJ/captures \
  --langue=nl-NL --site=verduurzaamkosten \
  / /nl/warmtepomp-kosten/ /nl/isde-subsidie/ /nl/isolatie/ /nl/warmtepomp/ /nl/dakkapel/ /nl/energielabel-aanvragen/ \
  --neuf '/nl/warmtepomp-kosten/|taper=#outil-wpkosten-prijs=7400|taper=#outil-wpkosten-kw=5' \
  --neuf '/nl/spouwmuurisolatie/|taper=#outil-spouw-m2=45|taper=#outil-spouw-prijs=1100|ouvrir=[data-repli]|choisir=#outil-spouw-type=0' \
  --neuf '/nl/hybride-warmtepomp/|taper=#outil-hybride-gas=2300|choisir=#outil-hybride-type=3|choisir=#outil-hybride-niveau=0|ouvrir=[data-repli]|taper=#outil-hybride-prijs=6900' \
        '/nl/energielabel-aanvragen/|cliquer=[data-boutons] button:nth-of-type(1)|taper=#outil-label-jaar=2014'
```

Avant de confier les captures : relire soi-même celles des trois cas (résultat visible, mention d'exemple absente) et vérifier les montants attendus ci-dessous.

## Un cas par persona

### 1. Cœur de cible, 45 ans — Karin, Amersfoort
Salariée, tussenwoning de 1988, à l'aise avec son téléphone, ne connaît pas la subvention. Elle a un devis de **7 400 €** pour une pompe à chaleur hybride de **5 kW** et se demande s'il faut signer avant la fin de l'année.
- Page : `/nl/warmtepomp-kosten/` ; tapé : prix 7400, puissance 5.
- Attendu (formule RVO 2026 : 1 025 + 5 × 225) : ISDE 2026 **2 150 €**, net **5 250 €** ; en 2027 (voorlopig, 1 025 + 5 × 120 = 1 625) net **5 775 €** ; phrase « Wachten tot 2027 kost u € 525 subsidie… ».
- Sa question : « Combien me reste-t-il à payer, et est-ce que j'y perds en attendant 2027 ? »

### 2. Jeune pressé, 24 ans — Daan, Zwolle
Vient d'acheter une tussenwoning de 1968, très à l'aise avec les apps, zappe en quelques secondes. Devis de **1 100 €** pour remplir **45 m²** de mur creux.
- Page : `/nl/spouwmuurisolatie/` ; tapé : 45 m², prix 1100 ; repli ouvert, type de logement « Tussenwoning » (valeur 0).
- Attendu : ISDE 45 × 5,25 = **236 €** (236,25), net **864 €** ; l'économie de gaz et le délai de retour sont ceux de la tussenwoning de Milieu Centraal ramenés à 45 m² (à relire sur la capture, non calculés ici).
- Sa question : « C'est combien après la subvention, et en combien de temps c'est remboursé ? »

### 3. Senior méfiant, 61 ans — Henk, Apeldoorn
Lit couramment le néerlandais, lentement ; téléphone pour WhatsApp et la météo ; se méfie des sites qui vendent ; ne comprend pas les sigles. Maison individuelle (vrijstaand) de 1979, mal isolée, **2 300 m³** de gaz par an, devis de **6 900 €** pour une hybride. Il vendra peut-être la maison : son label date de 2014.
- Page : `/nl/hybride-warmtepomp/` ; tapé : gaz 2300, « Vrijstaand » (valeur 3), isolation « Matig » (valeur 0), repli ouvert, prix 6900.
- Attendu (ordre de grandeur, proportions de la ligne « vrijstaand, matig » de Milieu Centraal) : environ 1 250 m³ de gaz en moins, environ 2 960 kWh en plus, économie d'environ **1 090 € par an**, net après ISDE (4 kW, 2026) **4 975 €**, retour en 4 à 5 ans. Si l'écran s'écarte nettement de ces ordres de grandeur, c'est une anomalie à remonter avant les testeurs.
- Second écran du même contexte : `/nl/energielabel-aanvragen/`, bouton « Verkopen », année du label 2014 → label obligatoire, valable jusqu'en 2024 (donc expiré).
- Sa question : « Est-ce que ça vaut le coup à mon âge, qui parle derrière ce site, et dois-je refaire mon label pour vendre ? »

## Points à surveiller à la lecture des captures

- Les montants 2027 portent « voorlopig » et la date du 12 novembre 2026 sur chaque écran où ils apparaissent.
- Pages à verdict (`/nl/warmtepomp/`, `/nl/dakkapel/`, `/nl/energielabel-aanvragen/`, `/nl/laadpaal-thuis/`, `/nl/kozijnen-vervangen/`) : sans choix, l'écran dit « Maak een keuze om het resultaat te zien » ; c'est voulu, mais un testeur peut le lire comme une page vide.
- En-tête à 1 024 px et à 390 px, contraste du bleu #21468B et de l'orange #AE4A00, favicon redessiné (toit rouge, maison bleue, € blanc) à 16 px : jamais vus dans un navigateur.

## Tour 02 (portage des correctifs D, D3, D4 de la factory, 2026-11-27) — gestes et attendus à jour

Les choix à 5 options au plus sont des boutons `[data-boutons] [data-choix=…]` (plus de `<select>`) : on les vise par
leur texte, dans l'outil du haut (`#outil`). « Soort woning » de la spouwmuur n'est plus dans le repli. La page hybride
a un champ « Vermogen » (repli). L'accueil a deux champs séparés (kW pour une warmtepomp, m² sinon).

```sh
cd ~/Documents/GitHub
bash _trame/test-naif/check-puis-captures.sh a-publier/Mottalib-10M/verduurzaamkosten.nl auto \
  a-publier/Mottalib-10M/verduurzaamkosten.nl/reports/test-naif-2026-11-27-tour02/captures \
  --langue=nl-NL --site=verduurzaamkosten \
  --neuf '/nl/warmtepomp-kosten/|taper=#outil-wpkosten-prijs=7400|taper=#outil-wpkosten-kw=5' \
  --neuf '/nl/spouwmuurisolatie/|taper=#outil-spouw-m2=45|taper=#outil-spouw-prijs=1100|cliquer=#outil [data-boutons] button:has-text("Tussenwoning")' \
  --neuf '/nl/hybride-warmtepomp/|taper=#outil-hybride-gas=2300|cliquer=#outil [data-boutons] button:has-text("Vrijstaand")|cliquer=#outil [data-boutons] button:has-text("Matig")|taper=#outil-hybride-prijs=6900' \
        '/nl/energielabel-aanvragen/|cliquer=#outil [data-boutons] button:has-text("Verkopen")|taper=#outil-label-jaar=2014'
```

Attendus (à relire sur l'écran du haut de chaque cas) :
1. Karin : gros chiffre « U betaalt netto, na ISDE » **5.250 €** ; lignes installateur 7.400 €, terug van RVO 2.150 €,
   netto 2027 (voorlopig) 5.775 € ; alerte « Tekent u de offerte uiterlijk 31 december 2026 … Later kopen kost u 525 € » ;
   étape suivante « vraagt u de subsidie (ISDE) zelf aan bij RVO … » ; plus de mention d'exemple.
2. Daan : **864 €** ; ISDE 236 € ; Details : ISDE avec une 2e maatregel 472 € ; « Tussenwoning » enfoncé.
3. Henk : besparing ≈ 1.090 €/an ; lignes installateur 6.900 €, ISDE (4 kW) 1.925 € ; alerte d'échéance (≈ 420 € de moins
   en 2027, voorlopig) ; puis label : « Ja, vraag een nieuw label aan », « Geldig tot 2024 (verlopen) ».

## Tour 03 (erreur de fond ISDE 2027 + portage D6 à D9, 2026-11-27 soir) — gestes et attendus

Mêmes cas qu'au tour 02. Le prix du devis de la page hybride n'est plus dans le repli (tapé directement).

```sh
cd ~/Documents/GitHub
bash _trame/test-naif/check-puis-captures.sh a-publier/Mottalib-10M/verduurzaamkosten.nl auto \
  a-publier/Mottalib-10M/verduurzaamkosten.nl/reports/test-naif-2026-11-27-tour03/captures \
  --langue=nl-NL --site=verduurzaamkosten \
  --neuf '/nl/warmtepomp-kosten/|taper=#outil-wpkosten-prijs=7400|taper=#outil-wpkosten-kw=5' \
  --neuf '/nl/spouwmuurisolatie/|taper=#outil-spouw-m2=45|taper=#outil-spouw-prijs=1100|cliquer=#outil [data-boutons] button:has-text("Tussenwoning")' \
  --neuf '/nl/hybride-warmtepomp/|taper=#outil-hybride-gas=2300|cliquer=#outil [data-boutons] button:has-text("Vrijstaand")|cliquer=#outil [data-boutons] button:has-text("Matig")|taper=#outil-hybride-prijs=6900' \
        '/nl/energielabel-aanvragen/|cliquer=#outil [data-boutons] button:has-text("Verkopen")|taper=#outil-label-jaar=2014'
```

Attendus :
1. Karin : **5.250 €** ; 7.400 € / 2.150 € / netto 2027 5.775 € (plus de « voorlopig ») ; alerte « Koopt u uiterlijk 31 december 2026
   en gebeurt het werk in 2027, dan krijgt u het bedrag van 2026. Een getekende offerte uit 2026 telt als bewijs. Later kopen kost u 525 € » ;
   note « De bedragen voor 2027 zijn vastgesteld in de Staatscourant van 27 november 2026 ». Accueil après ce cas : la ligne d'origine
   des valeurs (D8) dit « Uw antwoorden … » pour prix et kW, et la maatregel reste un exemple.
2. Daan : **864 €** ; ISDE 236 € ; note « Gebeurt het werk in 2027, dan is de ISDE hoger: 6 € per m² ».
3. Henk : besparing ≈ 1.090 €/an ; 6.900 € tapé hors repli ; ISDE (4 kW) 1.925 € ; alerte d'échéance (420 € de moins) ;
   label : pastille « Let op » + « Ja, vraag een nieuw label aan », « Geldig tot 2024 (verlopen) ».
