# Rapport de construction — verduurzaamkosten.nl (site n° 15) — 2026-11-26

## Domaines
Préféré **verduurzaamkosten.nl** ; alternatives verduurzaamprijs.nl, nettoverduurzamen.nl (LIBRES le 2026-11-26, rien acheté). Détail : `reports/DOMAINES.md`.

## État exact
- 56 pages construites (`npm run build`, 0 erreur) : 18 pages de contenu × 2 langues (accueil pilier + 17 rekenhulpen), 10 pages de service (over-ons/about, methode/method, redactiebeleid/editorial-policy, contact, widget), 6 légales (privacy, cookies, colofon/legal-notice, via gen-legal-pages.py), 2 embed (`/embed/netto-prijs/`, `/embed/net-price/`), 404, redirection racine.
- `npx vitest run` : 6 fichiers, 153 tests verts (dont 29 tests moteur : exemples RVO Meldcode, tableaux Milieu Centraal).
- `npm run check:statique` : code 0 (check-seo 40/0, check-unique 0 paire, check-trame 55/0, check-liens 0, check-sources 24 sources 0 morte, check-hreflang 40/0, check-portefeuille 0, check-regles 0, check-motcle 0/36).
- `git init` + commit local (aucun remote).
- Contraste accent #AE4A00 sur blanc : 5,56:1 (AA). Charte §10.5 : en-tête et bandeau bleu drapeau #21468B (texte blanc 9,08:1), filet/boutons/chiffres oranje #AE4A00, pied bleu nuit #14284F, « kosten » en #FFC58F sur bleu (5,89:1). **Non vérifié au navigateur** (check:navigateur, captures et check-contraste interdits dans cette vague).
- Favicon : celui de new-site.py (bandes NL + « VK »), conforme au registre `_trame/icones-drapeau.txt` (`verduurzaamkosten.nl nl VK`, contrôlé sans écart). Icônes générées (gen-icons.mjs). Le dessin « propre » du §19.1 (refonte du 2026-11-25) n'est **pas** fait : il demande une planche regardée à l'œil et la ligne `propre` du registre, que je ne peux pas écrire à la main.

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
1. Favicon/logo « propre » §19.1 + planche 16/32/48/96 px, validation éditeur, puis ligne `propre` au registre.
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
