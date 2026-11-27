# Synthèse — verduurzaamkosten.nl, tour 03 (2026-11-27 soir : erreur de fond ISDE 2027 corrigée, factory D6 à D9 portée)

Version testée : voir `version.txt` (d6f6702 ; le commit suivant ne touche que `reports/`).
Consigne : un seul tour, aucune correction après le tour. Chaque ligne est donc « non retenu pour ce tour » ; « à corriger »
dans la raison marque ce qui mérite un correctif au prochain passage.

| Testeur | Clarté | Facilité | Utilité |
|---|---|---|---|
| 1 Karin, 45 ans (warmtepomp-kosten, 7 400 €, 5 kW) | 8 | 8 | 8 |
| 2 Daan, 24 ans (spouwmuur, 45 m², 1 100 €) | 8 | 8 | 8 |
| 3 Henk, 61 ans (hybride vrijstaand + label 2014) | 7 | 8 | 7 |
| Moyenne | 7,7 | 8,0 | 7,7 |
| Tour 02 (rappel) | 7,7 | 7,0 | 8,0 |

L'erreur de fond (échéance certaine sous le résultat, « voornemen » dans le texte) n'est plus relevée : les trois testeurs lisent
la même règle (« Koopt u uiterlijk 31 december 2026 … Een getekende offerte uit 2026 telt als bewijs ») partout.

## Difficultés

| Difficulté | Testeurs | Décision |
|---|---|---|
| Le repli « Nauwkeuriger berekenen: nog N gegevens » passe avant le résultat et fait croire que le calcul n'est pas fini | 1, 2 | non retenu pour ce tour (consigne : un seul tour) ; libellé de la factory validé par l'éditeur (D6) : à remonter à la factory, pas à changer dans le site |
| « A+++ » : Karin ne sait pas où trouver le label de l'appareil (l'aide en euros est dans le repli) | 1 | non retenu pour ce tour ; à corriger : « staat op het energielabel van het apparaat of in de offerte » |
| Dakisolatie : « Prijs dakisolatie in uw offerte: 6.500 € » pré-rempli lu comme sa propre valeur ; « Nog een voorbeeldwaarde » sur l'accueil lu comme si son calcul était un exemple | 1 | non retenu pour ce tour ; à corriger : libellé « Prijs van de dakisolatie » ; la ligne D8 (maatregel encore exemple) est le comportement voulu de la factory |
| Économie de gaz par an cachée dans « Details », payback sans base | 2 | non retenu pour ce tour (déjà relevé au tour 02 ; règle « l'argent d'abord », 3 lignes) ; à revoir : « Terugverdientijd (besparing € 247/jaar) » |
| 2027 : la page spouw dit « ISDE hoger », l'accueil (exemple warmtepomp) dit « Later kopen: € 420 minder » ; net 2027 de son cas non chiffré | 2 | non retenu pour ce tour ; à corriger : chiffrer le net 2027 dans la note spouw (moteur prêt : `isdeIsolatie(…, { jaar: 2027 })`) |
| « Biobased », « Rd 1,1 » encore jugés obscurs | 2 | non retenu pour ce tour ; « isolatiewaarde (Rd) » déjà glosé ; à corriger : aide courte sur biobased (« van plantaardig materiaal, zoals vlas of hout ») |
| Pas de lien hybride ↔ label ↔ vente | 3 | non retenu pour ce tour : fonction nouvelle (pas de nouvelle page dans ce brief) |
| 4 kW pré-rempli dans le repli de la page hybride | 3 | non retenu pour ce tour ; à corriger : sortir « Vermogen » du repli comme le prix |
| « 54% » à l'écran contre « 60 tot 70 procent » ; « gecontroleerd op 26 november » à côté de la Staatscourant du 27 ; « Radif Partners » non présenté | 3 | non retenu pour ce tour ; à corriger : expliquer l'écart (tableau Milieu Centraal par type et niveau) ; date de relecture globale passée au 27 à la prochaine relecture complète |
