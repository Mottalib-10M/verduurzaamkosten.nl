# Test naïf — testeur 2 — Daan

Persona : Daan, 24 ans, Zwolle, vient d'acheter une tussenwoning de 1968. Devis : 1 100 € pour 45 m² de spouwmuur. Question : « C'est combien après la subvention, et en combien de temps c'est remboursé ? »
Arrivée depuis Google : « Spouwmuurisolatie 2026: netto kosten na ISDE per m² ».

---

## 1. Concept

**Après 5 s** (`05-…-1.png`) : « Un calculateur qui me dit ce que mon isolation de mur creux me coûte vraiment après la subvention. » Le titre « Spouwmuurisolatie: wat kost uw spouw netto? » reprend mot pour mot la promesse du résultat Google (« netto », « spouw »). La carte « Wat kost uw spouwmuur netto? » avec « Te isoleren muur » et « Prijs in uw offerte, inclusief btw » lui dit exactement quoi taper : les deux chiffres qui sont sur son devis. Il n'a aucun doute.

**Après 2 min** : c'est un site d'outils de calcul (« rekenhulpen ») pour tous les travaux de verduurzaming (pompe à chaleur, isolation, vitrage, dakkapel, laadpaal), qui part du prix de *son* devis, soustrait l'ISDE et donne le temps de retour. Indépendant : « geen installateur, geen overheid, geen provisie ». Il comprend aussi qu'une deuxième mesure dans les 24 mois double la subvention.

- Clair ? Oui, très vite.
- Pour qui ? Un propriétaire qui a un devis en main.
- Bénéfice concret : il sait qu'il paiera **864 €** au final, qu'il touchera **236 €** de RVO après coup, que c'est remboursé en **3,5 ans**, et qu'il pourrait avoir **473 €** de subvention s'il fait une deuxième mesure dans les 24 mois.

## 2. « Tout le monde peut-il comprendre ? »

**Verdict : oui pour la réponse principale.** Les trois chiffres qui l'intéressent sont en langage simple : « U betaalt netto, na ISDE € 864 », « U betaalt de aannemer € 1.100 », « Daarna terug van RVO (ISDE) € 236 », « Terugverdientijd 3,5 jaar ».

Où ça décroche :
- **Jargon technique sous le résultat** : « Eis: isolatiewaarde (Rd) minstens 1,1. UF-schuim krijgt geen ISDE meer. » Daan ne sait pas ce qu'est une Rd ni l'UF-schuim, et surtout ne sait pas si son devis remplit la condition. C'est la seule phrase qui l'inquiète : « Est-ce que je risque de ne rien toucher ? »
- **« (voorbeeldwaarden) »** collé à « Overige gegevens van de berekening wijzigen », juste sous ses propres chiffres : une seconde il se demande si le résultat est le sien ou un exemple.
- **« Biobased materiaal? »** : il ne sait pas quoi répondre ; il laisse « Nee » par défaut.
- Le texte sous l'outil (`…-replis-suite3`) cite « Milieu Centraal noemt voor een hoekwoning gemiddeld € 1.800 … en 400 m³ gas » alors qu'il a choisi Tussenwoning et que son résultat dit 180 m³ : il ne comprend pas pourquoi on lui parle d'une hoekwoning.

## 3. Parcours écran par écran

| Fichier | Ce qu'il voit / pense | Compris / coince |
|---|---|---|
| `05-…-Tussenwonin-1.png` | Titre qui répond à sa recherche, deux champs remplis (45 m², 1.100 €), « Tussenwoning » sélectionné en orange. | **Compris.** « Soort woning (voor de besparing) » : il comprend pourquoi on lui demande le type de maison. Petite hésitation sur « (voorbeeldwaarden) ». |
| `05-…-replis-1.png` | Idem, repli « Overige gegevens » ouvert. | Rien de nouveau à l'écran. |
| `05-…-replis-suite1.png` | « Nog een maatregel binnen 24 maanden? Nee / Ja », « Biobased materiaal? Nee / Ja », puis le bloc résultat : **€ 864**, € 1.100, € 236, 3,5 jaar. | **Compris — c'est sa réponse, en un coup d'œil.** « Biobased » incompris. « Waar we van uitgingen: … Nee » puis les mêmes questions en boutons juste en dessous : doublon, il se demande pourquoi c'est écrit deux fois. |
| `05-…-replis-suite2.png` | « Eis: isolatiewaarde (Rd) minstens 1,1… », encadré « Volgende stap » (demander l'ISDE soi‑même à RVO, dans les 24 mois, avec facture et preuve de paiement, lien « Aanvragen bij RVO »), Details ouvert : « Gasbesparing per jaar 180 m³ · € 247 », « ISDE met nog een maatregel binnen 24 maanden € 473 ». | **Compris et rassurant** : il sait quoi faire après les travaux. Le € 473 l'intrigue (« quelle autre mesure ? ») → lien « ISDE voor twee maatregelen → ». **Coince** sur Rd/UF-schuim. « We onthouden uw keuze voor de andere pagina's » : OK, il note. |
| `05-…-replis-suite3.png` | Paragraphe : 5,25 €/m², min 10 et max 170 m², 10,50 € avec une deuxième mesure, +1,50 € biobased, TVA 9 % main‑d'œuvre / 21 % matériau, UF-schuim plus subventionné depuis 1 avril 2026 ; tableau « Gemiddelden per woningtype ». | Compris pour le calcul (45 × 5,25 = 236, il peut vérifier). La phrase sur la hoekwoning à 1 800 € le déroute. Il aimerait plutôt lire « votre devis de 1 100 € est en dessous de la moyenne pour une tussenwoning ». |
| `05-…-suite1.png` | Même bloc résultat, repli fermé : « Waar we van uitgingen: … Nee / Nee ». | Compris. |
| `05-…-suite2.png` | « Details » fermé, texte coupé avec « De rest van dit antwoord lezen ▾ », signature Radif Partners, « Alles uitgelegd: Spouwmuurisolatie › ». | Compris. Replié, il ne voit plus l'économie annuelle (180 m³ / 247 €) ni le € 473 : ils sont cachés derrière « Details ». |
| `05-…-suite3.png` | FAQ : biobased, muur kleiner dan minimum, « Loont het ook voor een tussenwoning? », dubbele ISDE voor vloer. | « Loont het ook voor een tussenwoning? » c'est exactement lui : il appuierait. Bonne FAQ. |
| `05-…-suite4.png` | « Verwante rekenhulpen » : Welke isolatie eerst?, Gevelisolatie, ISDE-subsidie, Is mijn huis klaar? | Compris ; « Welke isolatie eerst? » lui parle (maison de 1968). |
| `05-…-suite5.png` | Auteur, « Bijgewerkt op 26 november 2026 », pied de page. | Rassurant : c'est à jour. |
| `06-nl-1.png` | Accueil : « Verduurzamen: wat kost uw maatregel netto, in 2026 en in 2027? », outil avec « Warmtepomp lucht-water of hybride », 4 kW, 6.200 €. | Compris. **Mais** : on lui a promis « We onthouden uw keuze », et l'accueil lui montre une pompe à chaleur, pas son mur creux. Petite déception / incohérence. |
| `06-nl-replis-1.png` | Liste déroulante des mesures (Spouwmuurisolatie en 2ᵉ). | Compris : il pourrait refaire son calcul d'ici. |
| `06-nl-replis-suite1/2.png`, `06-nl-suite1/2.png` | « Voorbeeld: hybride warmtepomp van 4 kW… Wijzig de antwoorden om uw eigen resultaat te zien », € 4.275, encadré orange « Tekent u de offerte uiterlijk 31 december 2026, dan houdt u het bedrag van 2026… Later kopen: € 420 minder subsidie », « Netto als u pas in 2027 koopt € 4.695 (voorlopig) ». | Compris (l'étiquette « Voorbeeld » est claire). **Inquiétude** : « Et pour mon mur ? Si je signe en janvier, je perds quelque chose ? » La page spouw ne disait rien sur 2027. |
| `06-nl-replis-suite3.png`, `06-nl-suite3.png` | Texte ISDE, changements 2027 (pompes à chaleur, triple vitrage), liste des pages par rubrique. | Il déduit que l'isolation n'est pas touchée en 2027, mais il doit le déduire : ce n'est pas dit pour le spouw. |
| `06-nl-suite4/5/6.png` | « Alles uitgelegd: ISDE 2026 en 2027… », FAQ (« Krijg ik de ISDE als ik mijn huis net heb gekocht? » — très pertinent pour lui), Bronnen, auteur. | « Krijg ik de ISDE als ik mijn huis net heb gekocht? » : il appuierait tout de suite. Dommage que cette question soit sur l'accueil et pas sur la page spouw. |
| `07-nl-dakisolatie-1.png` | « Dakisolatie: het dak of de zoldervloer? », boutons « Verwarmd, om te wonen » / « Koud, voor opslag », 55 m² / 45 m² préremplis. | Compris. Il voit que les 45 m² de zoldervloer ne sont pas « ses » 45 m² (c'est une valeur d'exemple), mais une seconde de doute. |
| `07-…-replis-suite1.png`, `07-…-suite1.png` | Prix 6.500 € d'exemple, bloc « Kies het gebruik — Maak een keuze om het resultaat te zien. » | Compris : il faut choisir un bouton. Pas de woningtype demandé ici : sa « tussenwoning » mémorisée ne se voit nulle part. |
| `07-…-replis-suite2/3.png` | Texte dak/zoldervloer, Rd 3,5, tableau par woningtype (Tussenwoning : Kosten € 6.000, Subsidie € 850, Netto € 5.150, 320 m³, € 460/jaar). | Compris, ligne « Tussenwoning » en premier : il trouve vite la sienne. Il pense : « 6 000 € pour le toit, c'est un autre budget. » |
| `07-…-suite2/3/4.png` | FAQ (« Hoeveel bespaart dakisolatie in een tussenwoning? »), Verwante rekenhulpen, auteur. | Compris. Même structure que la page spouw : il se repère sans effort. |

## 4. Chaque fonction

| Fonction | Trouvée ? | Comprise ? | Utile pour lui ? | Évidence /5 |
|---|---|---|---|---|
| Calculateur spouw (m² + prix devis + type de maison) | Oui, premier écran | Oui | **Oui, c'est sa question** | 5 |
| Résultat net / ISDE / terugverdientijd | Oui, juste sous les champs | Oui | Oui | 5 |
| « Overige gegevens … (voorbeeldwaarden) » (2ᵉ mesure, biobased) | Oui | À moitié (« voorbeeldwaarden » ambigu, « biobased » obscur) | Moyennement | 3 |
| « Eis: Rd minstens 1,1 / UF-schuim » | Oui | Non | Oui en principe (condition d'éligibilité), mais il ne sait pas vérifier | 2 |
| « Volgende stap » + lien « Aanvragen bij RVO » | Oui | Oui | Oui, très | 5 |
| « Details » (gasbesparing 180 m³ · € 247, ISDE avec 2ᵉ mesure € 473) | Oui, si ouvert | Oui | Oui (le 247 €/an explique le 3,5 ans) | 3 (caché derrière un bouton) |
| « ISDE voor twee maatregelen → » | Oui | Oui | Oui (maison de 1968, il fera sûrement autre chose) | 4 |
| Tableau « Gemiddelden per woningtype » | Oui | Oui | Moyennement (lui sert à juger son devis, mais ce n'est pas dit) | 3 |
| Mémorisation « We onthouden uw keuze » | Lue | Oui | Pas visible ensuite (accueil = pompe à chaleur, dak = pas de woningtype) | 2 |
| FAQ (repliées) | Oui | Oui (« Tik op een vraag… ») | Oui (« Loont het ook voor een tussenwoning? ») | 4 |
| Menu ☰ (rubriques Warmtepomp / Isoleren / Verbouwen / ISDE-subsidie) | Oui | Oui | Oui pour explorer | 5 |
| Accueil (sélecteur de mesure) | Oui | Oui (« Voorbeeld… Wijzig de antwoorden ») | Secondaire pour lui | 4 |
| Encadré 2026/2027 (accueil) | Oui | Oui | Crée une question non résolue pour le spouw | 3 |

## 5. Enchaînement et navigation

- Entrée Google → page spouw : enchaînement parfait, la promesse du snippet (netto, ISDE, per m², dubbele bedrag, btw, gasbesparing) se retrouve à l'écran.
- Ordre de la page spouw logique : champs → résultat → condition → étape suivante → détails → explication → FAQ → outils voisins. Le résultat arrive au 2ᵉ écran de défilement, sans bouton « calculer » à chercher.
- Menu clair, sous-titres de rubriques utiles (« Spouw, gevel, vloer, dak, glas »). Fil d'Ariane « Home / Spouwmuurisolatie » visible.
- Pages construites sur le même moule (outil dans un cadre bleu, puis texte, FAQ, Verwante rekenhulpen) : il se repère tout de suite d'une page à l'autre.
- Incohérence : la page spouw annonce « We onthouden uw keuze voor de andere pagina's », mais ni l'accueil ni la page dak ne montrent visiblement sa maison ou son spouw. Il se demande ce qui a été retenu.
- Incohérence : l'accueil insiste sur la date limite du 31 décembre 2026 ; la page spouw n'en parle pas. Il ne sait pas si c'est « pas concerné » ou « oublié ».

## 6. Difficultés classées

1. **« Eis: isolatiewaarde (Rd) minstens 1,1. UF-schuim krijgt geen ISDE meer. »** (`05-…-replis-suite2`) — Vécu : seule phrase qui fait peur, juste sous son chiffre ; il ne sait pas si son devis est éligible ni quoi vérifier. Recommandation : dire quoi regarder dans le devis.
   Texte : « Voorwaarde: op uw offerte staat een Rd-waarde van minstens 1,1 (isolatiewaarde, vraag het de aannemer als die ontbreekt). Isoleert hij met UF-schuim, dan krijgt u geen ISDE. »
2. **Économie annuelle cachée** (`05-…-suite2`) — Vécu : il voit « 3,5 jaar » mais pas d'où ça vient ; le 247 €/an n'apparaît qu'en ouvrant « Details ». Recommandation : sortir « Gasbesparing per jaar 180 m³ · € 247 » dans le bloc principal, juste au-dessus de « Terugverdientijd ».
3. **Pas de date limite 2027 sur la page spouw** (`05` vs `06-nl-suite1`) — Vécu : l'accueil crie « Tekent u de offerte uiterlijk 31 december 2026 », il se demande si ça vaut pour lui. Recommandation : une ligne sur la page spouw.
   Texte : « Voor spouwmuurisolatie verandert de ISDE in 2027 volgens het voornemen van RVO niet. »
   (ou l'inverse si c'est le cas — à formuler selon la règle réelle).
4. **« (voorbeeldwaarden) »** sous ses propres chiffres (`05-…-1`) — Vécu : doute d'une seconde, « mon résultat est-il un exemple ? ». Recommandation : texte de repli plus court.
   Texte : « Meer opties (tweede maatregel, biobased) ».
5. **Hoekwoning cité alors qu'il a choisi Tussenwoning** (`05-…-replis-suite3`) — Vécu : « pourquoi 1 800 € et 400 m³ alors qu'on m'a dit 180 m³ ? ». Recommandation : citer la tussenwoning, ou situer son devis.
   Texte : « Milieu Centraal noemt voor een tussenwoning gemiddeld € … ; uw offerte van € 1.100 ligt daaronder/daarboven. »
6. **« Biobased materiaal? »** (`05-…-replis-suite1`) — Vécu : il ne sait pas quoi répondre. Recommandation : une précision sous la question.
   Texte : « Biobased materiaal? (bijv. houtvezel, vlas, hennep; staat in de offerte) ».
7. **Mémorisation promise mais invisible** (`05-…-replis-suite2` → `06-nl-1`, `07-…-1`) — Vécu : l'accueil montre une pompe à chaleur de 4 kW, la page dak ne mentionne pas sa tussenwoning. Recommandation : soit montrer ce qui est repris (« Uw woning: tussenwoning »), soit ne pas l'annoncer sur la page spouw.
8. **Doublon « Waar we van uitgingen: … Nee » + boutons Nee/Ja juste en dessous** (`05-…-replis-suite1`) — Vécu : la même info deux fois quand le repli est ouvert. Recommandation : masquer le résumé « Waar we van uitgingen » quand le repli est ouvert.

## 7. À garder

- Le titre « Spouwmuurisolatie: wat kost uw spouw netto? », aligné sur le résultat Google.
- Les deux champs nommés comme sur un devis : « Te isoleren muur » / « Prijs in uw offerte, inclusief btw ».
- Les boutons de type de maison avec la raison entre parenthèses : « (voor de besparing) ».
- Le bloc résultat : « U betaalt netto, na ISDE € 864 » en gros, puis « U betaalt de aannemer » / « Daarna terug van RVO » — le « Daarna » explique sans un mot de plus qu'il avance l'argent.
- « Terugverdientijd 3,5 jaar » : la réponse directe à sa 2ᵉ question.
- L'encadré « Volgende stap » avec le lien RVO, le délai de 24 mois et les pièces à fournir.
- « ISDE met nog een maatregel binnen 24 maanden € 473 » : une vraie idée pour lui.
- « Uitgegeven door … onafhankelijk: geen installateur, geen overheid, geen provisie » et « Bijgewerkt op 26 november 2026 ».
- La FAQ « Loont het ook voor een tussenwoning? » et, sur l'accueil, « Krijg ik de ISDE als ik mijn huis net heb gekocht? ».

## 8. Notes

Clarté : 8/10
Facilité : 8/10
Utilité : 9/10
