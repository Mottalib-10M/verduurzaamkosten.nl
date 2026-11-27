# Synthèse — verduurzaamkosten.nl, tour 02 (2026-11-27, portage des correctifs D, D3, D4 de la factory)

Version testée : voir `version.txt` (cb01d1c ; le commit suivant ne touche que `reports/`). D6 (libellé du repli) non porté :
captures déjà dans la file du verrou à son arrivée.
Consigne : un seul tour, aucune correction après le tour. Chaque ligne est donc « non retenu pour ce tour » ; « à corriger »
dans la raison marque ce qui mérite un correctif au prochain passage.

| Testeur | Clarté | Facilité | Utilité |
|---|---|---|---|
| 1 Karin, 45 ans (warmtepomp-kosten, 7 400 €, 5 kW) | 8 | 7 | 8 |
| 2 Daan, 24 ans (spouwmuur, 45 m², 1 100 €) | 8 | 8 | 9 |
| 3 Henk, 61 ans (hybride vrijstaand + label 2014) | 7 | 6 | 7 |
| Moyenne | 7,7 | 7,0 | 8,0 |
| Tour 01 (rappel) | 7,3 | 7,0 | 7,3 |

## Difficultés

| Difficulté | Testeurs | Décision |
|---|---|---|
| Échéance : certaine sous le résultat (« Tekent u … dan houdt u het bedrag van 2026 »), « volgens het voornemen » dans le texte de l'accueil | 1 | non retenu pour ce tour (consigne : un seul tour) ; à corriger : ajouter « volgens het voornemen van RVO » dans `tekenVoor` (_kit.ts) |
| Mention « Voorbeeld: hybride … 4 kW » sur l'accueil alors que ses 5 kW et 7 400 € sont repris de la mémoire | 1, 3 | non retenu pour ce tour ; à corriger : règle D4 « tout ou exemple » (wat, tweede restent exemple) : donner `remember` au choix de maatregel ou dire la phrase selon les valeurs |
| Prix du devis dans le repli de la page hybride (Henk risque un retour calculé sur un prix moyen) | 3 | non retenu pour ce tour ; à corriger : sortir `prijs` du repli sur `hybride` |
| Sigles encore non expliqués là où on les lit : RVO dans les lignes, EP-online, A++++, EEBus/S2/Matter, « Eis: Rd 1,1 », UF-schuim | 1, 2, 3 | non retenu pour ce tour ; à corriger : glose courte dans les libellés (RVO = overheid, Rd = isolatiewaarde du devis) |
| « A+++ : Nee » par défaut sans enjeu en euros (+200 €) ; « Uw eerste warmtepomp? » sans raison visible | 1 | non retenu pour ce tour ; à corriger : aide « + € 200 » (montant lu RVO 2026) |
| Économie par an cachée dans « Details » sur la spouwmuur, payback sans sa base | 2 | non retenu pour ce tour : règle « l'argent d'abord » (3 lignes) ; à revoir en remplaçant la ligne de payback par « besparing € 247/jaar · 3,5 jaar » |
| Rien sur 2027 sur la page spouwmuur alors que l'accueil insiste sur le 31 décembre | 2 | non retenu pour ce tour : RVO ne dit rien de l'isolation en 2027 (source lue) ; à corriger : une phrase « geen wijziging aangekondigd » sous le résultat |
| Lien hybride ↔ label ↔ vente absent (« si je vends bientôt ? ») | 3 | non retenu pour ce tour : fonction nouvelle |
| 54 % de gaz en moins à l'écran contre « 60 tot 70 procent » dans le texte | 3 | non retenu pour ce tour ; à corriger : écart expliqué (tableau par type et niveau de Milieu Centraal) |
| Accroche warmtepomp-kosten « als hij pas in 2027 hangt » (c'est la signature qui compte) ; deux dates (12 et 26 novembre) ; « Bonus … € 0 / € 0 » | 1 | non retenu pour ce tour ; à corriger : libellés |
