# Test naïf — testeur 1 — Karin

*Karin, 45 ans, Amersfoort, tussenwoning de 1988. Elle a un devis de 7 400 € pour une pompe à chaleur hybride de 5 kW. Sa question : « Combien me reste-t-il à payer, et est-ce que j'y perds en attendant 2027 ? »*

**Réponse courte : oui, le site répond à sa question.** Il affiche **€ 5.250** net si elle signe en 2026. Si elle attend 2027, elle perd **€ 525**. Deux points la gênent. La règle « je signe avant le 31 décembre » est présentée comme certaine sur la page de calcul, mais comme un simple projet sur l'accueil. Et le réglage par défaut « A+++ : Nee » peut lui faire rater 200 € sans qu'elle s'en rende compte.

---

## 1. Concept

**Après 5 secondes (01-…-1.png)**
- Le titre « Warmtepomp kosten: netto na ISDE, in 2026 of in 2027 » reprend presque mot pour mot le résultat Google. Elle se sent au bon endroit.
- La phrase « Vul de prijs uit uw offerte en het vermogen in » lui dit quoi faire, et ses deux chiffres sont déjà là (7.400 €, 5 kW).
- Elle comprend : « je mets mon devis et on me dit ce que je paie vraiment, cette année ou l'an prochain ».
- Seul mot inconnu : « ISDE ». Elle le prend pour « la subvention », car la phrase dit « wat er overblijft van de subsidie ».

**Après 2 minutes**
- C'est un calculateur indépendant : « geen installateur, geen overheid, geen provisie ». Il retire la subvention publique de son devis et compare 2026 à 2027.
- Il est fait pour les propriétaires qui ont un devis en main.
- Bénéfice concret : un chiffre net (€ 5.250), le montant perdu si elle attend (€ 525) et la marche à suivre (« Aanvragen bij RVO », dans les 24 mois, avec facture et preuve de paiement).
- Clair ? Oui.

## 2. « Tout le monde peut-il comprendre ? »

**Verdict : oui pour le chiffre principal. Ça décroche dans le repli « Overige gegevens ».**

Les endroits où elle décroche :
- **Jargon technique :** « Slimme aansturing (EEBus, S2 of Matter)? », « Meldcodelijst », « lucht-water », « water-water en bodem », « Startbedrag », « Bedrag voor het vermogen ». Elle ne sait pas répondre et laisse les valeurs par défaut.
- **« Heeft de warmtepomp zelf label A+++? »** Elle ne connaît pas la réponse. Le défaut est « Nee » (« Voorbeeld: Nee »). Elle ne voit nulle part que ce choix vaut 200 €. Elle ne l'apprend que dans le texte sous le calculateur (« € 200 extra bij energielabel A+++ »), qu'elle ne lira probablement pas.
- **« Uw eerste warmtepomp? Ja »** : elle ne voit pas à quoi sert cette question.

## 3. Parcours écran par écran

- **01-nl-warmtepomp-kosten-7400-5-1.png** : compris.
  - Le titre, la consigne et ses deux chiffres sont visibles.
  - Elle bute sur le cadre orange « Overige gegevens van de berekening wijzigen (voorbeeldwaarden) » : doit-elle l'ouvrir ? Le mot « voorbeeldwaarden » lui fait craindre que son résultat soit un simple exemple.
  - Le résultat n'est pas visible sans faire défiler.
- **01-…-replis-1 / replis-suite1** : coince.
  - Trois questions oui/non qu'elle ne sait pas trancher (A+++, EEBus, eerste warmtepomp).
  - Pas de bouton « je ne sais pas », pas d'indication de l'enjeu en euros.
  - Elle laisse tout par défaut.
- **01-…-suite1** : compris, c'est le moment fort.
  - « U betaalt netto, na ISDE **€ 5.250** » donne la première moitié de sa réponse.
  - « Tekent u de offerte uiterlijk 31 december 2026, dan houdt u het bedrag van 2026, ook als het werk in 2027 gebeurt. Later kopen kost u € 525 subsidie. » donne la seconde.
  - Le détail est limpide : « U betaalt de installateur € 7.400 / Daarna terug van RVO (ISDE 2026) € 2.150 / Netto als u pas in 2027 koopt (voorlopig) € 5.775 ».
  - « Daarna terug » lui fait comprendre qu'elle avance les 7 400 €. C'est utile.
  - Petite gêne : « kost u € 525 subsidie » est une tournure bancale.
- **01-…-suite2** : compris.
  - L'encadré « Volgende stap » est rassurant et concret.
  - « Alleen lucht-water en hybride » la rassure (son devis dit « hybride »), mais la mention est noyée dans un paragraphe gris.
  - Elle lit « pagina gecontroleerd op 12 november 2026 », puis plus bas « Bijgewerkt op 26 november 2026 ». Deux dates différentes, ce qui fait flou.
- **01-…-replis-suite2/3 (Details, Bronnen)** : partiellement compris.
  - « Startbedrag 2026 € 1.025 + Bedrag voor het vermogen 2026 € 1.125 » : elle voit que l'addition donne 2.150. Elle ne cherche pas plus loin.
  - « Bonus A+++ / slim in 2027 (voorlopig) € 0 / € 0 » la perturbe : pourquoi 2027 seulement, et pourquoi 0 ?
- **01-…-suite3/4/5** : survolé.
  - La FAQ « Moet ik mijn warmtepomp nog dit jaar laten plaatsen? » correspond exactement à son doute.
  - Elle l'a déjà résolu plus haut. Elle n'ouvre rien.
- **02-menu-1 / suite1** : compris.
  - Les rubriques sont claires : Warmtepomp, Isoleren, Verbouwen, ISDE-subsidie.
  - « Hybride warmtepomp » l'interroge : sa pompe est hybride, était-elle sur la mauvaise page ?
- **03-nl-1 / suite1** : compris mais troublant.
  - Ses chiffres sont repris (5 kW, 7.400 €) et le résultat est le même, € 5.250.
  - Mais l'encadré au-dessus dit « Voorbeeld: hybride warmtepomp van 4 kW tegen de gemiddelde prijs van Milieu Centraal ».
  - Elle se demande : « Est-ce mon calcul ou un exemple ? » C'est une contradiction visible.
- **03-nl-replis-1** : compris. La liste des « maatregel » montre que le site couvre aussi l'isolation et le vitrage.
- **03-nl-replis-suite2/3, 03-nl-suite2/3** : coince sur un point de fond.
  - Le texte dit « Wie uiterlijk 31 december 2026 koopt en in 2027 laat installeren, houdt **volgens het voornemen** het bedrag van 2026 ».
  - Sur la page précédente, la même règle était affirmée sans réserve (« Tekent u de offerte … dan houdt u het bedrag van 2026 »).
  - Elle se demande : « Donc ce n'est pas sûr ? »
- **03-nl-suite4/5/6** : compris. La FAQ « Zijn de bedragen voor 2027 al zeker? » est pertinente, mais elle est fermée.
- **04-nl-dakisolatie-1 / suite1** : compris, mais ce n'est pas son sujet.
  - Les surfaces 55 m² et 45 m² sont pré-remplies alors qu'elle n'a rien tapé.
  - Le résultat est bloqué tant qu'elle n'a pas choisi : « Kies het gebruik — Maak een keuze om het resultaat te te zien ».
- **04-…-replis-suite1/2/3** : compris.
  - Le tableau par type de maison est lisible, et elle repère « Tussenwoning … Netto € 5.150 ».
  - Le texte prend l'exemple d'une « hoekwoning ».

## 4. Fonctions

| Fonction | Trouvée | Comprise | Utile | Évidence |
|---|---|---|---|---|
| Calculateur pompe à chaleur (prix + kW) | Oui, dès le premier écran | Oui | Oui, c'est sa réponse | 5/5 |
| Comparaison 2026 / 2027 (« Later kopen kost u € 525 ») | Oui, sous le résultat | Oui | Très utile | 4/5 |
| Repli « Overige gegevens » (A+++, EEBus, première PAC) | Oui | Non, jargon | Potentiellement 200 €, mais elle ne le sait pas | 2/5 |
| « Details » (startbedrag, bedrag per kW, bonus) | Oui | À moitié | Faible pour elle | 3/5 |
| « Volgende stap » + « Aanvragen bij RVO » | Oui | Oui | Oui | 5/5 |
| Mémoire des valeurs entre pages (« We onthouden uw keuze ») | Oui (03) | Oui | Oui, mais contredite par « Voorbeeld » | 3/5 |
| Calculateur général de l'accueil (choix de maatregel) | Oui | Oui | Doublon pour elle | 4/5 |
| FAQ dépliables | Oui | Oui | Moyenne, elle a déjà sa réponse | 4/5 |
| Lien « Bespaart een hybride genoeg? » | Oui | Oui | Hors de sa question | 4/5 |

## 5. Enchaînement et navigation

- Venue de Google, elle tombe directement sur le bon calculateur. Le chemin est parfait : saisie, résultat, étape suivante.
- Le menu est clair et court.
- **Accueil :** les valeurs reprises d'une page à l'autre rendent la navigation fluide. Mais le libellé « Voorbeeld… 4 kW » casse la confiance.
- **Le vocabulaire varie d'un écran à l'autre pour la même chose :**
  - « U betaalt de installateur » (01) contre « U betaalt het bedrijf » (03).
  - « Later kopen kost u € 525 subsidie » (01) contre « Later kopen: € 525 minder subsidie » (03).
  - « Tekent u de offerte » contre « koopt ».
- **La phrase d'accroche (01) contredit le résultat.** Elle dit « wat er overblijft van de subsidie als hij pas in 2027 **hangt** ». Le résultat dit au contraire que l'installation en 2027 ne compte pas si elle signe en 2026.

## 6. Difficultés classées

1. **01-…-suite1 vs 03-nl-replis-suite3 : la règle de transition est certaine ici, conditionnelle là.**
   - Vécu : elle se fie à « Tekent u … dan houdt u het bedrag van 2026 » pour signer en décembre, puis lit ailleurs « volgens het voornemen ». Elle doute du site, ou signe sans savoir que c'est un projet.
   - Recommandation : utiliser la même formulation partout, avec la réserve affichée dans l'encadré du résultat.
   - Texte : « Tekent u de offerte uiterlijk 31 december 2026, dan houdt u volgens het plan van RVO het bedrag van 2026, ook als het werk in 2027 gebeurt. Wacht u met tekenen tot 2027, dan krijgt u (voorlopig) € 525 minder subsidie. »
2. **01-…-replis-suite1 : « A+++ » par défaut à « Nee », sans enjeu affiché.**
   - Vécu : elle ne sait pas, laisse « Nee », et risque de sous-estimer sa subvention de 200 €.
   - Recommandation : afficher l'enjeu et où trouver l'information.
   - Texte : « Heeft de warmtepomp zelf label A+++? (+ € 200) — staat op het energielabel van het apparaat of vraag het uw installateur. »
3. **03-nl-suite1 : l'encadré « Voorbeeld » s'affiche au-dessus de ses propres chiffres.**
   - Vécu : elle ne sait plus si le résultat est le sien.
   - Recommandation : masquer la mention « Voorbeeld » dès que des valeurs ont été saisies.
   - Texte : « Uw gegevens: hybride warmtepomp van 5 kW, offerte € 7.400. »
4. **01-1 : la phrase d'accroche dit « als hij pas in 2027 hangt ».**
   - Vécu : elle croit que c'est la date d'installation qui compte, alors que c'est la date de signature.
   - Texte : « …en hoeveel subsidie u misloopt als u de offerte pas in 2027 tekent. »
5. **01-1 : le résultat est sous le pli, derrière un repli orange intitulé « (voorbeeldwaarden) ».**
   - Vécu : elle hésite à ouvrir le repli et ne voit pas tout de suite le chiffre.
   - Recommandation : placer le net (€ 5.250) juste sous les deux champs, et renommer le repli.
   - Texte : « Meer opties (A+++, slimme sturing) — niet verplicht ».
6. **01-…-replis-suite1 : jargon « Slimme aansturing (EEBus, S2 of Matter) », « Uw eerste warmtepomp? ».**
   - Recommandation : une ligne d'aide claire pour chaque question.
   - Texte : « Kan de warmtepomp slim meesturen met uw stroomtarief? Staat in de productinformatie; telt pas vanaf 2027. » et « Uw eerste warmtepomp? (Had u al ISDE voor een warmtepomp, dan krijgt u minder.) »
   - La conséquence d'un « Nee » sur la première PAC n'est pas visible sur les écrans. Le texte proposé doit être validé sur le fond avant publication.
7. **01-…-suite2 / suite5 : deux dates de contrôle (« 12 november 2026 » et « 26 november 2026 »).**
   - Vécu : la page paraît moins fiable.
   - Recommandation : une seule date, ou bien préciser « RVO-pagina gecontroleerd op … ».
8. **01-…-replis-suite3 : « Bonus A+++ / slim in 2027 (voorlopig) € 0 / € 0 ».**
   - Vécu : ligne incompréhensible.
   - Texte : « Bonus in 2027 (voorlopig): A+++ € 0, slimme sturing € 0 — met uw keuzes hierboven ».

## 7. À garder

- Le titre de page aligné sur le résultat Google.
- Les deux champs pré-remplis avec unité (€, kW).
- La phrase en gras « Tekent u de offerte uiterlijk 31 december 2026… » : c'est exactement sa question.
- La décomposition « U betaalt de installateur / Daarna terug van RVO / Netto als u pas in 2027 koopt ». Elle comprend qu'elle avance la somme.
- L'encadré « Volgende stap » avec le lien « Aanvragen bij RVO » et le délai de 24 mois.
- « geen installateur, geen overheid, geen provisie », qui la rassure.
- La mémoire des valeurs entre pages, avec « Mijn keuze wissen ».
- Le menu court et bien regroupé.

## 8. Notes

Clarté : 8/10
Facilité : 7/10
Utilité : 8/10

---
*Limites : je me suis limité au lot des 32 images. Aucune image de référence facultative n'a été ouverte. Les réponses de la FAQ n'étaient pas capturées dépliées, donc je ne les ai pas lues.*
