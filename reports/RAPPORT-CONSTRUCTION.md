# Rapport de construction — verduurzaamkosten.nl (site n° 15) — 2026-11-26

## Domaines
Préféré **verduurzaamkosten.nl** ; alternatives verduurzaamprijs.nl, nettoverduurzamen.nl (LIBRES le 2026-11-26, rien acheté). Détail : `reports/DOMAINES.md`.

## État exact
- 56 pages construites (`npm run build`, 0 erreur) : 18 pages de contenu × 2 langues (accueil pilier + 17 rekenhulpen), 10 pages de service (over-ons/about, methode/method, redactiebeleid/editorial-policy, contact, widget), 6 légales (privacy, cookies, colofon/legal-notice, via gen-legal-pages.py), 2 embed (`/embed/netto-prijs/`, `/embed/net-price/`), 404, redirection racine.
- `npx vitest run` : 6 fichiers, 153 tests verts (dont 29 tests moteur : exemples RVO Meldcode, tableaux Milieu Centraal).
- `npm run check:statique` : code 0 (check-seo 40/0, check-unique 0 paire, check-trame 55/0, check-liens 0, check-sources 24 sources 0 morte, check-hreflang 40/0, check-portefeuille 0, check-regles 0, check-motcle 0/36).
- `git init` + commit local (aucun remote).
- Contraste accent #AE4A00 sur blanc : 5,56:1 (AA). Charte §10.5 : en-tête et bandeau bleu drapeau #21468B (texte blanc 9,08:1), filet/boutons/chiffres oranje #AE4A00, pied bleu nuit #14284F, « kosten » en #FFC58F sur bleu (5,89:1). **Non vérifié au navigateur** (check:navigateur, captures et check-contraste interdits dans cette vague).
- Favicon et logo : redessinés le 2026-11-26 à la relecture (§19.1, plein cadre : toit rouge #AE1C28, chevron blanc, maison bleue #21468B, € blanc), `public/favicon.svg` = `public/logo.svg`, icônes régénérées (gen-icons.mjs), planche 16/32/48/96 px dans `reports/planche-favicon.png` (relue à l'image, lisible à 16 px). Le registre `_trame/icones-drapeau.txt` et `_trame/icones-propres/` ne sont PAS touchés : la ligne y dit encore `nl VK` ; copie et ligne `propre` à faire par l'éditeur après validation.

## Sources lues (2026-11-26, date de contrôle de la page entre parenthèses)
- RVO ISDE warmtepomp (17-11-2026), isolatie (19-11), ISDE 2026 (15-10), **ISDE 2027 = voornemen (12-11)** : affiché « voorlopig » + date partout ; Meldcodelijst (2 fiches : hybride Itho Daalderop, boiler DeWarmte T 200 L) ; energielabel woningen (28-10).
- Belastingdienst : 9 % arbeid isolatie (vloeren, muren, daken, woning > 2 jaar), 21 % algemeen.
- IPLO dakkapel (Bbl 2.29/2.30, bruidsschat 22.27/22.28).
- Milieu Centraal : spouw, dak, vloer, bodem, gevel buitenkant, voorzetwand, glas (triple/HR++/vacuüm), hybride (tabel per type/niveau, gas 1,37 €/m³, stroom 0,21 €/kWh), volledig elektrisch, warm water (240 m³), opladen (1x25A 3,7 kW, 3x25A 7,4/11 kW, 1 300-2 200 €, 0,24/0,49/0,70 €/kWh).

## Non lus / non affichés (rien n'est affirmé à leur place)
- Texte Bbl sur wetten.overheid.nl (bloqué par contrôle de sécurité) : lu seulement via IPLO.
- Regeling ISDE 2027 définitive : pas publiée. À relire dès publication (montants wp, glas, bonus, overgang).
- Montant de l'amende energielabel (ILT) : non lu, non affiché.
- Mesure exacte de « renovatie ≥ 25 % » (Besluit/Regeling energieprestatie) : non lue ; la page le dit.
- Leges dakkapel, verzwaring netbeheerder : saisis par le lecteur, aucun montant affiché.
- Prix warmtepompboiler et dakkapel : aucune moyenne officielle ; champ vide jusqu'à saisie (`vide`).
- Montants water-water / bodem par kW : renvoi à la Meldcodelijst, pas de formule.
- Doublement ISDE pour le glas : non confirmé par RVO, non appliqué.
- Volumes par page : non mesurés (pas de Keyword Planner dans cette vague).

## Frontière thuisbatterijsom.nl
Aucune page, question ou lien sur batterie, panneaux solaires ou saldering (grep vide dans `src/`, hors un commentaire de la trame dans BaseLayout.astro).

## Reste à faire
1. Favicon/logo §19.1 : dessiné (voir plus haut) ; reste la validation de l'éditeur, la copie dans `_trame/icones-propres/` et la ligne `propre` au registre.
2. `check:navigateur` (layout 1 024 px / 390 px, contraste, premier écran, saisie) quand le verrou Playwright est autorisé.
3. Relire RVO ISDE 2027 à la publication de la regeling ; relire l'ILT pour l'amende si on veut l'afficher.
4. Achat du domaine (lot de 15), DNS, déploiement, GA4/Clarity, Search Console : hors périmètre.

## Défauts de factory rencontrés
1. `_trame/_template/src/components/calc/MiniSim.tsx` : ne lit pas les paramètres d'URL (`?kw=…`) ; corrigé dans le site (useEffect, ligne 66).
2. `_trame/_template/src/` : livré sans `i18n/routes.ts`, `i18n/nav.ts`, `i18n/ui.ts`, `ContentPage`, `MethodPage` ni pages de service (seulement `routes-core.ts`, `404`, `index`) ; repris de steuernselbststaendige.de.
3. `_trame/_template/scripts/sources-officielles.txt` : contient rijksoverheid.nl et belastingdienst.nl mais pas rvo.nl ni iplo.nl (agences de l'État) ; contourné par `scripts/sources-primaires.txt` du site.
4. `_trame/_template/src/layouts/BaseLayout.astro:130` : commentaire de la trame qui nomme un autre site (thuisbatterijsom.nl) ; non rendu, mais copié dans chaque nouveau site.
5. `_trame/_template/src/layouts/BaseLayout.astro` : en-tête et pied blancs, la charte §10.5 n'est pas dans la trame ; chaque site la refait à la main.
6. `check-trame.py` (DISCLAIMER) : « Results are estimates, not advice » n'est pas reconnu (seul « estimates only » l'est) ; texte ajusté.
7. Milieu Centraal n'a pas de page warmtepompboiler (URL du plan en 404).

## Relecture avant tests — 2026-11-26

Méthode : pages RVO, IPLO, Belastingdienst, ILT, Rijksoverheid relues par URL directe ; pages Milieu Centraal téléchargées et comparées valeur par valeur aux paramètres (script jetable, copies supprimées). La regeling ISDE 2027 n'est toujours pas publiée : la page RVO dit encore « voorgenomen wijzigingen » et « We vullen deze pagina aan zodra de wijzigingen definitief zijn » (contrôlée le 12-11-2026).

### Confirmé (URL, date de la page, phrase lue)
- https://www.rvo.nl/subsidies-financiering/isde/isde-wat-wijzigt-er-2027 (12-11-2026) : 225 → 120 €/kW pour lucht-water ; « De subsidiebedragen per kW voor de andere soorten warmtepompen blijven hetzelfde » ; bonus A+++ 200 → 250 ; bonus slimme aansturing 200 (EEBus, S2, Matter), « U ontvangt de bonus één keer » ; exemple « € 1.025 + 4 x € 120 + € 250 + € 200 = € 1.955 » ; HR++ 25 → 30 €/m² ; triple ou vacuümglas « in nieuwe kozijnen » 111 → 55 €/m² ; transition à l'achat au plus tard le 31-12-2026 (pompe à chaleur ; triple/vacuüm avec nouveaux châssis) ; ouverture le 5 janvier 2027, 12 h ; fin de la subvention « elektrische kookvoorziening » ; rien sur l'isolation.
- https://www.rvo.nl/subsidies-financiering/isde/isde-wat-wijzigt-er-2026 (15-10-2026) : startbedrag 1 025 (1 250 en 2025), 225 €/kW dès le premier kW, « De energielabelbonus blijft € 200 », 2e pompe « alleen het subsidiebedrag van € 225 per kW », ventilation « maar één keer € 400 », split < 3 kg et GWP > 750 exclus, « Voor warmtepompboilers, grond-waterwarmtepompen en water-waterwarmtepompen blijft alles hetzelfde als in 2025 ».
- https://www.rvo.nl/subsidies-financiering/isde/woningeigenaren/warmtepomp (17-11-2026) : minimum 500 ; bouwjaar avant le 1-1-2019 ou permis demandé avant le 1-7-2018 ; demande dans les 24 mois ; « De volledige installatie doet een bouwinstallatiebedrijf. De installatie mag u niet zelf doen. » ; « De warmtepomp is nieuw » ; facture et preuve de paiement.
- https://www.rvo.nl/subsidies-financiering/isde/woningeigenaren/isolatiemaatregelen (19-11-2026) : les 6 montants par m², minimum, maximum, Rd et bonus biobased du tableau « uitvoering in 2025 of later » ; verre 25 et 111 €/m², 3 à 45 m² ; doublement (« verdubbelt als u meer dan één isolatiemaatregel uitvoert », aussi avec pompe à chaleur, zonneboiler, warmtenet ; pas avec la ventilation seule ; bonus biobased non doublé) ; 24 mois ; UF-schuim exclu depuis le 1-4-2026 ; extension, dakkapel, garage, parties démolies exclues ; Groningen et Aa en Hunze, Noordenveld, Tynaarlo exclus ; « U mag niet zelf isoleren » ; portes et panneaux « alleen mogelijk samen met HR++ glas, Triple glas of vacuümglas ».
- https://www.rvo.nl/subsidies-financiering/isde/woningeigenaren (15-10-2026) : « De ISDE is er voor eigenaar-bewoners. Dit betekent dat u eigenaar bent van de woning én dat u zelf in de woning woont. » (source ajoutée : `isde_woning`).
- Meldcodelijst KA20994 (hybride 4 kW : 2 550 / 1 925 / 1 925, 2e pompe 900) et KA29293 (boiler 200 L : 950 en 2024, 2025, 2026).
- https://www.rvo.nl/onderwerpen/wetten-regels/energielabel-woningen (28-10-2026) : 10 ans, A++++ à G, EP-online, obligations au 29-05-2026 (monument, grande rénovation « 25% of meer », prolongation ou renouvellement de bail).
- https://iplo.nl/thema/bouw/bouwen-vergunning-melding/dakkapel/ : art. 2.29 onder b Bbl, les 5 mesures (plat dak, 1,75 m, 0,5 à 1 m, 0,5 m sous la nok, 0,5 m des côtés), art. 22.27 c bruidsschat (voordakvlak, zone sans welstand, d'abord les règles de la commune), monument (2.30 / 22.28), partie technique toujours vergunningvrij (2.27 lid 2 a).
- Belastingdienst (isoleren van woningen) : « de arbeidskosten voor het aanbrengen van het isolatiemateriaal aan vloeren, muren en daken », woningen ouder dan 2 jaar, matériaux à 21 %.
- Rijksoverheid (energielabel woning) : « Uiteindelijk bepaalt uw energieadviseur de prijs van het energielabel. »
- Milieu Centraal, 11 pages (dates « Laatst gewijzigd » identiques à celles des paramètres) : toutes les valeurs de `params.mc` (tableaux spouw, dak, vloer, glas, triple, gevel, bodem, voorzetwand, hybride, volledig ; 1,37 €/m³ ; 0,21 €/kWh ; 2026-2040 ; 360 € vastrecht ; 35 cm ; 20 à 35 cm ; 240 m³ ; laadpaal 1 300 à 2 200 €, 3,7 / 7,4 / 11 kW, 20 à 60 km par heure, 24 / 49 / 70 cent, NEN 1010) retrouvées ; « 60 tot 70 procent », tableau par bouwjaar, « 13 cm of meer », 8 mm / 37 mm, 14 / 12 / 9 m³ par m² de verre aussi.

### Corrigé selon la source
1. Dakkapel en rijksbeschermd stads- of dorpsgezicht : IPLO dit vergunningplichtig « in het zijdakvlak of in het naar openbaar toegankelijk gekeerd achterdakvlak ». Le site disait « vrij op het achterdakvlak » sans la réserve : texte (résumé, FAQ, NL et EN) corrigé, et alerte ajoutée dans le mini quand « beschermd gezicht = ja » et verdict vrij (`src/lib/minis/dakkapel.ts`). Le moteur ne sait pas si l'arrière donne sur la voie publique : il prévient au lieu de trancher.
2. Energielabel, annonces : l'obligation d'afficher la lettre et l'indicateur n'est pas datée du 29-05-2026 (seule l'extension aux monuments l'est) : phrase corrigée.
3. Amende energielabel : page ILT lue (https://www.ilent.nl/onderwerpen/producten/labels-keurmerken-en-markeringen/energielabels/handhaving-op-energielabel-bij-verkoop-of-verhuur-van-gebouw) : « U krijgt een boete als u een utiliteitsgebouw of woning zonder energielabel verkoopt », « last onder dwangsom bij verhuur », « De hoogte van de boete hangt ervan af of u een particuliere eigenaar bent of dat u verkoopt als rechtspersoon », montants renvoyés à wetten.overheid.nl (illisible). Le site le dit maintenant ainsi, sans montant (source `ilt_label`, domaine `ilent.nl` ajouté à `scripts/sources-primaires.txt`).
4. Transition 2026 → 2027 : preuve = « een kopie van de opdracht of opdrachtbevestiging uit 2026 » ou « een (digitaal) getekende offerte » ; « koopovereenkomst » retiré (accueil, glas). Pour le verre, la transition ne vaut que pour triple/vacuüm avec nouveaux châssis : précisé (le moteur le faisait déjà).
5. Startbedrag 2027 : RVO ne dit pas qu'il « reste » 1 025 €, il l'utilise dans son exemple : formulation ajustée sur l'accueil.
6. Bonus slimme aansturing : « eenmalig per aanvrager » remplacé par « u ontvangt hem één keer » (mots de RVO).
7. « Een warmtepomp moet in de Meldcodelijst staan » : faux (RVO : « Staat uw warmtepomp niet op de lijst? U kunt dan toch subsidie aanvragen ») ; corrigé. « woont of gaat wonen » → « zelf in de woning woont ».
8. Numéros d'articles : `typo-nbsp.mjs` écrivait « artikel 2,30 » et « 22,28 » (page méthode, libellé de la source IPLO) ; chaque numéro est maintenant précédé de « art. » / « artikel ».

### Retiré (non retrouvé sur la source citée)
1. « elektrische boiler van meer dan twintig liter, bijna 1.700 kWh per jaar » : absent des pages Milieu Centraal lues ; phrase et paramètre `mc.elektrische_boiler_kwh` supprimés.
2. « douchebeurt van ruim zeven minuten, ongeveer vijfenvijftig liter, een bad bijna het dubbele » : les 55 litres sont introuvables (Milieu Centraal donne 7,4 minutes et un bain de 140 litres sur une autre page) ; phrase remplacée.
3. « Raakt het budget op, dan kan RVO aanvragen afwijzen of later behandelen » : non lu ; la FAQ dit maintenant que RVO publie l'état du budget et que nous n'affirmons rien sur l'épuisement.
4. « De pomp moet … voor ruimteverwarming of warm water dienen » : non lu, retiré.

### Toujours non lu
- wetten.overheid.nl (Bbl, montants d'amende) : contrôle de sécurité, non contourné. Le Bbl reste lu via IPLO ; aucun montant d'amende à l'écran.
- Base des « 25 % » d'une grande rénovation : deux lectures automatiques de la page RVO rendent « als de renovatie 25% of meer van de woninginhoud betreft », non vérifié à l'œil ; le site dit seulement « een kwart of meer van de woning » et renvoie à RVO.
- Doublement ISDE pour le verre : la page RVO traite le verre à part (« Subsidiebedragen isolatie (behalve glas) », « Voor glasisolatie mag u een 2e keer subsidie aanvragen ») et ne le nomme pas dans la règle du doublement : toujours non appliqué, et dit sur la page.
- « Op het Europese energielabel van een boiler staat het jaarlijkse stroomverbruik in kWh, bij een tapprofiel (M, L, XL) » : aucune source lue (règlement européen), gardé car il guide la saisie ; à relire par un humain.
- Beschermd gezicht + voordakvlak : le moteur répond « vergunning nodig » (prudent) ; IPLO renvoie aux mêmes articles sans le dire mot pour mot.
- Nombres écrits en lettres dans le texte (« acht millimeter », « dertien centimeter », « 60 tot 70 procent », années du tableau par bouwjaar) : confirmés sur Milieu Centraal mais pas dans `params` (ils sont aussi en dur dans `engine/regels.ts` pour 1993 et 2001).

### Lecture du HTML (accueil + 9 pages NL, 6 pages EN) : corrigé
- « 1 400 m³ » (espace à la française) → « 1.400 m³ » dans l'exemple néerlandais.
- Guillemets français « » dans deux lignes de sources néerlandaises → “ ”.
- « 2027: voorlopig: voornemen … » (deux deux-points) → « 2027 is voorlopig, want het is nog een voornemen van RVO; pagina gecontroleerd op … ».
- Sigles : « ISDE » dit « ISDE-subsidie » / « subsidie (ISDE) » dans les introductions et le titre de l'outil d'accueil ; « RVO » dit « de overheidsdienst RVO » à l'accueil ; « Rd » dit « isolatiewaarde (Rd) » dans les notes ; champ « Vermogen volgens de Meldcodelijst » → « Vermogen van de warmtepomp » avec une aide.
- ISDE combinatie : deux champs « Oppervlakte » identiques → « eerste maatregel » / « tweede maatregel ».
- Warmtepomp kosten, détails : « Per kW 2026 € 900 » (c'était le total) → « Bedrag voor het vermogen 2026 ».
- Energielabel : « (0 = geen) » → « (0 als u er geen heeft) ».
- Page méthode et redactiebeleid : phrase sur l'amende et liste des sources mises à jour (ILT).
- Aucun reste d'un autre site (nom, pays, monnaie, mentions légales) ; aucune page ni lien batterie / solaire / saldering (frontière thuisbatterijsom.nl tenue).

### Vu, non corrigé
- Pages à verdict (warmtepomp, dakkapel, energielabel, laadpaal thuis, glas) : sans choix, « Maak een keuze om het resultaat te zien » ; sur `/nl/warmtepomp/` l'en-tête du résultat attend une saisie alors que les lignes d'exemple sont affichées dessous. Comportement de la trame, à juger sur capture.
- Page méthode : noms de fichiers (`src/data/params-2026.json`, `engine.test.ts`) à l'écran, peu parlants pour un lecteur ordinaire.
- « Bijgewerkt: 2026-11-26 » (date ISO) au bas du redactiebeleid et de contact.

### Défauts de factory nouveaux
8. `scripts/typo-nbsp.mjs:147` (DOT_DECIMAL) : la liste des conjonctions qui protègent un second numéro d'article n'a pas le néerlandais « en » ni les énumérations à virgule (« art. 2.27, 2.29, 2.30 ») : « artikel 2.29 en 2.30 » devient « 2.29 en 2,30 ».
9. `scripts/check-sources.mjs` lit tous les fichiers du dossier du site, `reports/` compris : des copies de pages sources posées dans `reports/` font échouer le contrôle (403 sur les images de la source).
10. `src/content/content.test.ts` impose 40 mots par réponse de FAQ : retirer une phrase non sourcée oblige à en écrire une autre.

Plan de test : `reports/PLAN-TEST.md`.

### État après relecture (2026-11-26)
`npm run build` : 56 pages, 0 erreur. `npx vitest run` : 6 fichiers, 153 tests verts. `npm run check:statique` : code 0 (check-sources 26 sources, 0 morte ; check-seo 40/0 ; check-trame 55/0 ; check-liens 0 ; check-regles 0 ; check-motcle 0/36). Commit local, aucun remote. Navigateur : toujours jamais vu (interdit dans cette vague).

## Phase de test, tour 01 (repris le 2026-11-27 après coupure) : VALIDÉ
- Reprise : passage navigateur + captures du 27/11 00:09 déjà sorti à 0 (après le correctif `captures.mjs` a9fa674, sur le code de 917bfe9, `src/` inchangé depuis) : rien refait. build, vitest, tsc verts ; rapports commités (1376f8f). 6 captures relues (hauts de page avec les valeurs tapées, montants conformes au plan : 2 150 / 5 250 / 5 775 ; 1 092 €/an, 1 252 m³, 2 963 kWh).
- 3 testeurs neufs (opus), lancés un par un. Notes C/F/U : Karin 8/7/7, Daan 7/8/8, Henk 7/6/7. Moyennes 7,3 / 7,0 / 7,3. `check-test-naif.py` : 0 défaut.
- Principaux reproches (non corrigés, consigne d'un seul tour) : échéance 2026/2027 floue (signer le devis suffit-il ?) et absente de la page hybride ; page hybride figée à 4 kW ; sigles et hypothèses non expliqués (ISDE, RVO, A+++, EEBus). Détail : `reports/test-naif-2026-11-26-tour01/synthese.md`.
- Défaut de factory vu : aucun nouveau dans le correctif C au navigateur (0 erreur JS, contrôles à 0). L'exemple commun « hoekwoning uit 1975 in Utrecht » s'affiche sur des calculs qui n'en dépendent pas (testeur 1).

## Portage des correctifs D, D3, D4 de la factory + tour 02 (2026-11-27) : VALIDÉ
- Fusion trois voies (base `banc-D/_trame` 6bc88c2, trame `_trame` d85355f) des 30 fichiers de la trame ; conflits : MiniSim (`groupe` du site → `groupeDe` de la trame), mini-specs (registre du site + cache `DEJA`). `check:statique` complété (check-charte, check-reste-autre-site, relever-statique). Test 27 l. 84 assoupli comme schuldnerrechner (étape donnée par la réponse). Test 27d absent de la factory au moment des contrôles. **D6 (libellé du repli) non porté** : captures déjà dans la file du verrou.
- Specs : l'argent d'abord (« U betaalt netto, na ISDE » en gros ; installateur, « Daarna terug van RVO (ISDE) », 2027 ou terugverdientijd ; barème dans Details) ; étape suivante partout (demande ISDE soi-même à RVO, 24 mois, facture et preuve de paiement ; liens internes) ; `reponse` + étape par issue (warmtepomp, dakkapel, label, kruip, dak) ; `decisif` (dakkapel plat/monument/gezicht/welstand, warmtepomp dak/spouw/vloer) ; clés `remember` communes (vk-kw, vk-type, vk-gasprijs, vk-stroomprijs).
- Reproches du tour 01 traités : échéance « Tekent u de offerte uiterlijk 31 december 2026 … » sous les résultats wpkosten, hybride, accueil (wp, triple) et glas triple, et dans le bloc citable hybride (source : RVO 2027, offerte signée = preuve, déjà lue) ; champ kW sur la page hybride + lien vers warmtepomp-kosten ; sigles (RVO en clair dans l'étape, Meldcodelijst glosée, A+++ « van het apparaat, niet van uw huis ») ; « Netto » → « U betaalt de installateur / Daarna terug van RVO » ; accueil : champ kW et champ m² séparés ; spouw : « Soort woning » hors du repli, ISDE doublée dans Details ; label : « (verlopen) » ; exemples chiffrés des pages en ligne (exempleEnLigne). 2027 toujours « voorlopig ». Aucun lien vers thuisbatterijsom.nl.
- Contrôles : build 56 pages, tsc 0, vitest 210/210, check:statique 0 ; check-puis-captures EXIT 0, 0 erreur JS (commit cb01d1c, captures 8ebf6de).
- Tour 02 (opus, un par un) : Karin 8/7/8, Daan 8/8/9, Henk 7/6/7 → 7,7 / 7,0 / 8,0 (tour 01 : 7,3 / 7,0 / 7,3). check-test-naif 0 défaut. Aucune correction après le tour.
- Défauts de factory : (1) `tests/trame-2026-11-27.test.ts` l. 84 (déjà connu) ; (2) `captures.mjs` (D4) : la « page voisine » des trois cas est toujours `/nl/dakisolatie/`, hors du sujet de deux testeurs ; (3) `check-test-naif.py` compte un `.pyc` régénéré par les contrôles comme « fichier modifié depuis la version testée » (`scripts/__pycache__/` suivi par git dans les sites) ; (4) règle D4 « tout ou exemple » : sur l'accueil, prix et kW repris de la mémoire s'affichent sous « Voorbeeld: … 4 kW » (choix de maatregel non retenu), lu comme une contradiction par 2 testeurs.

## Tour 03 : erreur de fond ISDE 2027 + portage D6 à D9 (2026-11-27 soir) : VALIDÉ

### Erreur de fond
- Avant : sous les résultats, « Tekent u de offerte uiterlijk 31 december 2026, dan houdt u het bedrag van 2026 » (certain) ;
  dans les textes, « volgens het voornemen » et 2027 « voorlopig ».
- Source relue le 2026-11-27 :
  - https://www.rvo.nl/subsidies-financiering/isde/isde-wat-wijzigt-er-2027 , « De inhoud van deze pagina is gecontroleerd op
    27 november 2026 » ; « De Investeringssubsidie duurzame energie en energiebesparing (ISDE) wijzigt vanaf 1 januari 2027. » ;
    « Koopt u vóór of op 31 december 2026 een warmtepomp die u in 2027 laat installeren? Dan geldt een overgangsregeling. » ;
    « Bijvoorbeeld een kopie van de opdracht of opdrachtbevestiging uit 2026, een (digitaal) getekende offerte of (digitale)
    schriftelijke bevestiging van het installatiebedrijf. » ; « U ontvangt voor warmtepompen die zijn gekocht in 2026 niet de bonus
    voor warmtepompen met een slimme aansturing of de hogere energielabelbonus. » ; même transition pour « Triple glas of vacuümglas
    inclusief nieuwe kozijnen » ; NOUVEAU : « In 2027 gaat het subsidiebedrag voor spouwmuurisolatie omhoog naar € 6 per m2. In 2026
    is dat € 5,25 per m2. Het hogere subsidiebedrag geldt voor spouwmuurisolatie die u laat aanbrengen op of na 1 januari 2027. »
    (nestkastjes). Lien « Publicatie Staatscourant - 27 november 2026 ».
  - https://www.officielebekendmakingen.nl/stcrt-2026-40906.html (Staatscourant 2026, 40906, publié le 27-11-2026 09:00, regeling
    du 18-11-2026, nr. WJZ/106205062) : art. 4.5.3 lid 1 c « € 1.025 vermeerderd met € 120 voor elke kW » (geïnstalleerd op of na
    1-1-2027) ; lid 1 g : « geïnstalleerd in 2027 … en waarvoor aangetoond kan worden dat deze is aangeschaft voor 1 januari 2027,
    de in onderdeel b genoemde bedragen » ; lid 3 b « verhoogd met € 250 » ; lid 8 bonus 200 € (communicatieprotocol), « slechts
    éénmaal » ; art. 4.5.4 lid 1 d « € 6 per vierkante meter … indien de maatregel is aangebracht op of na 1 januari 2027 » (seule
    modification de montant d'isolation de l'article 4.5.4, relu sous-point par sous-point) ; glas 30 € (HR++) et 55 € (triple/vacuüm +
    nieuw kozijn), transition si « de opdracht is verstrekt uiterlijk op 31 december 2026 » ; « Deze regeling treedt in werking met
    ingang van 1 januari 2027. »
- Maintenant : la règle est une règle (regeling publiée), écrite partout de la même façon : « Koopt u uiterlijk 31 december 2026 en
  gebeurt het werk in 2027, dan krijgt u het bedrag van 2026. Een getekende offerte uit 2026 telt als bewijs. » (`koopVoor` dans
  `_kit.ts`, `overgang(H)` dans `_gemeen.ts`). Les montants 2027 ne sont plus « voorlopig » : « vastgesteld in de Staatscourant van
  27 november 2026 ». Spouwmuur 2027 = 6 €/m² (moteur `isdeIsolatie(…, { jaar: 2027 })`, accueil, page spouwmuur, isde-subsidie,
  méthode, tableau). Montant 2027 d'une 2e pompe : non donné par RVO → « zie RVO » (au lieu de « niet gepubliceerd »).
- Tests : `tests/site-2026-11-27-fond.test.ts` (aucun « voornemen/voorlopig/Tekent u de offerte » ; même phrase résultat et texte ;
  source Staatscourant) ; `engine.test.ts` (spouw 2027 = 420 € pour 70 m², 840 € doublé ; dak 2027 = 2026).

### Portage factory D5 à D9 (base banc-D 3072a6b, trame = _trame HEAD = banc-D 3da5044)
- 18 fichiers en fusion trois voies, 0 conflit sauf `tests/trame-2026-11-27.test.ts` (assouplissement l. 84 du site) → version de la
  trame prise telle quelle (D7 le remplace) ; 27d, 27e, 27f, 27g copiés. `scripts/__pycache__` retiré de git (`git rm --cached`,
  `.gitignore` de la trame). `ContentPage.astro` : appel conditionnel de `exempleEnLigne` retiré (aucun résumé n'a de balise).
- `ton` : dakkapel (« Geen vergunning nodig » favorable / « Vergunning nodig » defavorable, titre oui/non) ; label (« nog geldig »
  favorable, « vraag een nieuw label aan » attention, « Nee, niet nu » sans ton). Pas de ton sur warmtepomp, kruip, dak (choix, pas
  jugement). Aucune carte à verdict n'a de bouton d'exemple enfoncé hors repli (dakvlak, sit, glas = `choisir`).
- Contrastes calculés (texte du ton sur son fond de pastille / sur blanc / sur navy-50) : favorable 6,49 / 7,13 / 6,81 ;
  attention 6,37 / 7,09 / 6,78 ; defavorable 6,80 / 8,31 / 7,94.
- Reproches tour 02 traités en allégeant : prix hors repli (hybride) ; aide A+++ « Ja: € 200 meer subsidie (€ 250 als u in 2027
  koopt) », slim « € 200 meer, alleen als u in 2027 koopt », eerste « Nee: geen startbedrag, alleen € 225 per kW » ; « terug van RVO »
  → « terug van de overheid » dans les lignes ; EP-online et Rd glosés ; accroche « als u hem pas in 2027 koopt ».
- Contrôles : build 56 pages, tsc 0, vitest 246/246, check:statique 0. Commit d6f6702.
- Navigateur + captures (check-puis-captures, port auto, sous verrou) : EXIT 0, 0 erreur JS (console.error compté). Vu à l'écran :
  règle de transition identique sous les résultats (wpkosten, hybride, accueil) ; « vastgesteld in de Staatscourant van 27 november 2026 » ;
  note spouw « € 6 per m² » ; accueil après le cas de Karin : « Uw antwoorden: Vermogen 5 kW · Prijs 7.400 €. Nog een voorbeeldwaarde:
  Welke maatregel? » (D8, plus de « Voorbeeld … 4 kW » au-dessus de valeurs reprises) ; label : pastille « LET OP » lisible + « Ja, vraag
  een nieuw label aan » ; dakkapel : boutons d'exemple enfoncés (Plat Ja, Monument Nee), verdict tu tant que le dakvlak n'est pas choisi ;
  hybride : 6.900 € tapé hors repli.
- Tour 03 (opus, 3 testeurs neufs) : Karin 8/8/8, Daan 8/8/8, Henk 7/8/7 → 7,7 / 8,0 / 7,7 (tour 02 : 7,7 / 7,0 / 8,0).
  check-test-naif : 0 défaut. Aucune correction après le tour.
- Défauts de factory vus : (1) libellé D6 « Nauwkeuriger berekenen: nog N gegevens » placé avant le résultat, lu comme « calcul pas fini »
  (2 testeurs ; `src/components/calc/MiniSim.tsx`, repli rendu avant `[aria-live]`) ; (2) ligne D8 « Nog een voorbeeldwaarde: Welke
  maatregel? » lue comme « mon calcul est un exemple » (`mini-etat.ts`, originesValeurs : un choix sans `remember` reste exemple).
