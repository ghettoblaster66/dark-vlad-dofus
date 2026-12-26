# Dark Vlad : guide complet

Tout ce qu'il faut pour refaire le combat : règles, stratégie, carte, outil, pannes, historique. La procédure courte à suivre en direct est dans [SKILL.md](SKILL.md).

## 1. Le combat

- Dofus 3, Incarnam, Queue du Dragon (2,3), quête « Ultime réminiscence », combat final du Dofus Émeraude.
- Combat tactique : le joueur incarne le Reflet de Prysmaradoth, avec des sorts et des PV imposés.
- Joueur : **10 000 PV, 4 PA, 4 PM**. Dark Vlad : **15 000 PV, 3 PA, 3 PM**. Il joue en premier.

### Sorts du joueur

| Icône | Sort | PA | Portée | Relance | Effet |
|---|---|---|---|---|---|
| 1 | Ardeur | 3 | 1 à 10, en ligne | 5 | 1800 dégâts feu |
| 2 | Férocité | 3 | 1 à 3 | 5 | 1800 dégâts air |
| 3 | Vivacité | 3 | soi | 5 | +3 PM ce tour |
| 4 | Vigueur d'antan | 3 | soi | 5 | 1200 PV de soin |
| 5 | Courage | 3 | 1 à 4 | 5 | échange de place avec lui, et protection contre Flammes et Épée pendant 1 tour, où qu'on soit |
| 6 | Clairvoyance | 1 | soi | 1 fois par combat | remet toutes les relances à zéro |

**Un seul sort par tour**, sauf Clairvoyance + un autre. Le chiffre sur une icône est le nombre de tours avant qu'elle soit prête.

### Obtenir Clairvoyance (sort optionnel)

Mieux vaut l'avoir avant le combat. En simulation, sans erreur du joueur, l'outil gagne 96 % des combats sans elle, contre 99 % avec.

- **Qui** : la **Mystérieuse Inconnue**, à Incarnam en **[-2,-4]**, soit 2 cartes à gauche de la Milice [0,-4].
- **Quand** : pendant « Ultime réminiscence », après l'Orbalantyr de la Milice et le retour auprès du Capitaine des Kerubims, **avant** de parler à Strig en [4,-4], qui mène au combat.
- **Réponses, dans l'ordre** :
  1. Dire que vous êtes plutôt pressé
  2. Garder le silence
  3. Dire que vous aimeriez être plus clairvoyant
  4. Aerafal
  5. Accepter et ouvrir la boîte
  6. Placer la quatrième écaille sur le talisman

Source : deux guides Ganymède, « [GP19] DOFUS EMERAUDE » et « Vert Emeraude » (Supa). Ils concordent, sauf que le second ne cite pas la réponse 1. Nous n'avons pas refait ce dialogue en jeu, et nous ne savons pas si on peut recommencer après une mauvaise réponse : lis bien chaque choix avant de cliquer.

Si l'icône 6 manque quand même :

- avec lecture d'écran : `clair=0` à chaque tour, dès le tour 1 ;
- en mode manuel : bouton « Je n'ai pas Clairvoyance » sous les PV, retenu d'un combat à l'autre.

### Sorts de Dark Vlad

Source : DofusDB (monstre 3578, sorts 4308 à 4311, 4318, 4319, 4326), puis vérification en combat.

| Sort | Effet | Portée |
|---|---|---|
| Pression Montante | 300 feu, inévitable, à partir du tour 2 | toute la carte |
| Flammes Diagonales | 1800, vol de vie | en diagonale, 2 à 63, ligne de vue |
| Épée Kibrûl | 1800, vol de vie | 1 à 2 cases, ligne de vue |

- Un seul sort d'attaque par tour. Un tour où il touche avec Flammes ou Épée, il ne lance pas Pression Montante.
- **Chaque gros sort reçu retire 50 % de résistance feu, pour tout le combat et cumulable.** Pression passe à 450 puis 600, les gros sorts à 2700 puis 3600. Il récupère la moitié des dégâts.
- Éviter les gros coups compte donc plus qu'attaquer.

### Ses annonces

Le nom apparaît dans le chat pendant son tour.

| Annonce | Effet |
|---|---|
| Diagonale | au tour suivant, Flammes prêtes ; Épée coupée |
| Courte Portée | au tour suivant, Épée prête ; Flammes coupées |
| Vitesse | coupe tout de suite Flammes et Épée ; +3 PM à son tour suivant (6 PM) |

- Un sort prêt **le reste** jusqu'à ce qu'il parte ou soit coupé. « Rien annoncé » ne veut donc pas dire « sans danger ».
- Vitesse + Diagonale dans le même tour : Flammes prêtes au tour suivant, avec 6 PM. Pareil pour Vitesse + Courte Portée avec l'Épée.

### Son cycle de 3 tours

Il commence aux tours 1, 4, 7, 10, 13... Un tirage au hasard à chaque cycle :

| Chance | 1er tour | 2e tour | 3e tour | 1er tour du cycle suivant |
|---|---|---|---|---|
| 1/6 | Diagonale | Courte Portée | rien | + Vitesse |
| 1/6 | Diagonale | rien | Vitesse + Courte Portée | |
| 2/6 | rien | Vitesse + Diagonale | Courte Portée | |
| 1/6 | Courte Portée | Diagonale | rien | + Vitesse |
| 1/6 | Courte Portée | rien | Vitesse + Diagonale | |

« + Vitesse » s'ajoute à l'annonce du nouveau cycle. L'outil élimine les tirages impossibles et affiche les probabilités du tour suivant. Les annonces du combat gagné ont toutes suivi ce tableau.

### Ses déplacements

Relevés sur les 25 tours du combat gagné :

- Il finit toujours à la **distance à pied la plus courte** du joueur, dans la limite de ses PM (24 tours sur 24).
- Si plusieurs cases se valent, il prend une case d'où il voit le joueur, puis la plus proche à vol d'oiseau (12 choix sur 12).

La deuxième règle vient d'un seul combat. L'outil garde donc une part de doute et prévoit aussi les autres cases possibles.

## 2. Stratégie

1. **Finir chaque tour hors de portée** de ce qui est prêt :
   - **Flammes** : si vous êtes écartés de *a* cases sur un axe et *b* sur l'autre, il lui faut |a - b| PM pour se mettre en diagonale. Il faut donc un écart d'au moins 4 s'il a 3 PM, d'au moins 7 s'il en a 6. Être loin et aligné est le plus simple.
   - **Épée** : finir à plus de (ses PM + 2) cases à pied, soit au moins 6 cases, ou 9 avec Vitesse. Sinon, hors de sa vue.
2. **Attaquer dès que c'est sûr** : aller à portée, lancer Ardeur ou Férocité, repartir avec les PM restants. Il faut 9 attaques s'il ne se soigne pas.
3. **Vigueur d'antan** dès qu'il manque 1200 PV et qu'aucune attaque sûre n'est possible.
4. **Vivacité** pour s'échapper, **Courage** quand la fuite est impossible.
5. **Clairvoyance** se garde pour un tour sans issue, avec Courage le plus souvent.
6. L'autel coupe la vue : vérifié en combat. Les trous bloquent le passage, pas la vue. Ne pas compter sur les blocs d'herbe : à l'essai 1, celui de droite n'a pas suffi à protéger des Flammes. L'outil ne les considère pas comme un abri.

Si l'outil n'est pas disponible, repères rapides :

| Annonce | Jouer |
|---|---|
| Rien ou Diagonale (3 PM) | attaquer, puis repartir tout droit, aligné à 4 cases ou plus |
| Courte Portée (3 PM) | Vivacité et fuir à environ 8 cases, ou attaquer si on peut finir assez loin |
| Vitesse + gros sort | Courage ; sinon Clairvoyance + Courage ; sinon Vivacité et l'autel |
| Attaques en relance, pas de danger | Vigueur d'antan |

Au contact, préférer Férocité et garder Ardeur pour la distance. « Rien » ne vaut que si aucun sort n'est resté prêt.

## 3. La carte

Identique aux quatre essais. Départ du joueur : (0,0). `x` augmente vers le bas à droite, `y` vers le bas à gauche.

- Départ de Dark Vlad : (9,1)
- Autel : (4,0) (4,1) (5,0) (5,1)
- Blocs d'herbe : (4,-4) (3,5)
- Trous : (1,2) (3,2) (8,0) (5,-4)
- Contour complet : `ROWS` au début de `outil/engine.js`

## 4. L'outil

Node.js suffit, aucune dépendance.

| Fichier de `outil/` | Rôle |
|---|---|
| `index.html` | la page, générée ; utilisable seule en mode manuel |
| `page.src.html`, `engine.js` | sources de la page, et moteur (carte, dangers, cycle, choix du coup) |
| `build.js` | `node build.js` régénère `index.html` après une modification des sources |
| `serveur.js` | sert la page sur http://localhost:8347, sur cette machine seulement (autre port : variable `PORT`) |
| `tour.js` | reçoit la lecture de l'écran, calcule le coup, met la page à jour |
| `donnees.js` | choisit le dossier des données |
| `test.js`, `test/` | redonne à l'outil les lectures d'écran du combat gagné et vérifie chaque consigne ; après un changement voulu du calcul, `node test.js maj` |
| `simulation.js` | `node simulation.js 60 reel` : 60 combats simulés ; les autres situations sont décrites en tête du fichier |

Les données vont dans `~/.dark-vlad/` (autre dossier : variable `DARK_VLAD_DATA`, identique pour `serveur.js` et `tour.js`) : `etat.json`, `ecran.json` (calibrage) et `journal.txt` (tous les tours, combat après combat).

### Comment il choisit

1. Il liste tous les coups possibles et leur donne une première note : attaque, soin, danger, relances.
2. Pour les 16 meilleurs au plus, il joue vraiment le tour suivant : chaque annonce possible, chaque case où Dark Vlad peut arriver, puis la meilleure réponse du joueur.
3. Il garde le coup qui donne la meilleure suite en moyenne.

Il est prudent sur deux points non prouvés en combat : il fait comme si Vitesse coupait les gros sorts trop tard, et comme si les blocs d'herbe ne cachaient pas.

### Commandes

```
node tour.js calib 697,340@0,0 969,512@9,1
node tour.js new
node tour.js t=2 moi=697,342 vlad=901,409 dit=vd pv=9700 max=9970 vpv=15000 cd=0,0,0,0,0 clair=1
node tour.js t=23 moi=799,494 vlad=833,511 dit=- touche=e pv=5500 max=9190 vpv=1500 cd=2,4,0,1,3 clair=0
```

Une position peut aussi être donnée en case : `moi=c3,-1`. La sortie donne la consigne, le pixel de la case 1 et de la case finale, le risque (0 sûr, 2 il peut toucher) et ce qui est attendu au tour suivant.

### Calibrage

Sans calibrage, l'outil suppose une capture de 1500 x 812 : `pixel = (697 + 34 (x - y), 340 + 17,15 (x + y))`. Tout autre écran doit être calibré.

- Vise les pieds, c'est-à-dire le centre de la case.
- Deux points éloignés suffisent. On peut en donner plus : `calib p1@case1 p2@case2 p3@case3`. L'autel, les blocs et les trous sont de bons repères.
- Vérifie toujours les pixels annoncés sur la capture. S'ils tombent à côté, un pixel est mal lu, ou le joueur n'est pas sur la case de départ (0,0) : utilise alors des éléments fixes de la carte.
- Si la carte elle-même est différente, l'outil n'est pas valable tel quel. Dis-le et corrige `ROWS`, `WALL` et `HOLE` dans `engine.js`, puis lance `node build.js`.

### Valeurs illisibles

- **PV max** : baissent de 10 % des dégâts reçus (30 par Pression de base, 180 pour un gros coup de 1800).
- **PV de Dark Vlad** : -1800 par attaque, + la moitié des dégâts de ses gros sorts, sans dépasser 15 000.
- **Relances** : un sort lancé au tour N affiche 4 au tour N+1, puis 3, 2, 1, et il est prêt au tour N+5. Clairvoyance remet tout à zéro ; le sort lancé juste après repart à 4.

## 5. Pannes

| Problème | Solution |
|---|---|
| `node` introuvable | Node.js manque, ou vient d'être installé : voir l'étape 0 de SKILL.md ; sans Node.js, seul le mode manuel marche |
| Accès refusé pour « Dofus » | demander `dofus.exe`, jeu ouvert |
| Le défilement du chat est refusé | normal quand le jeu est au premier plan ; les captures marchent |
| `annonce inattendue` | relire le chat du tour en cours ; ne pas compter l'annonce du tour précédent |
| `position peu nette` | relire le pixel des pieds, ou refaire le calibrage |
| `tu es en…, le coup précédent devait finir en…` | le joueur a joué autre chose, ou la case est mal lue ; si la lecture est bonne, continuer |
| `saut du tour` | un tour n'a pas été saisi ; l'outil continue, avec un cycle moins précis, et ne sait pas ce qui a été annoncé entre-temps |
| Mauvaise saisie | relancer le même numéro de tour avec les bonnes valeurs |
| Port déjà pris | le serveur tourne sans doute déjà ; sinon changer `PORT` |
| La page ne bouge pas | vérifier que `serveur.js` tourne et que la page est ouverte par http://localhost:8347, pas comme fichier |

## 6. Ce qu'on a appris

| Essai | Méthode | Résultat |
|---|---|---|
| 1 | captures envoyées à la main, conseils de tête | perdu au tour 12, 4 attaques, 3 gros coups reçus |
| 2 | Claude regarde l'écran, sans outil | abandonné au tour 2, conseils trop lents |
| 3 | page remplie à la main par le joueur | perdu au tour 15, 3 gros coups reçus, cause exacte inconnue |
| 4 | Claude lit l'écran, `tour.js` calcule, le joueur suit la page | **gagné au tour 25 en 10 min 54**, 5800 PV restants |

- Essai 1 : première attaque seulement au tour 5, et un tour passé sans sort. Il a été touché aux tours 3, 7 et 12.
- Essai 4 : 9 attaques, un seul gros coup reçu (l'Épée, après le tour 22), que l'outil avait annoncé comme inévitable.
- Au tour 19 de l'essai 4, le chat et la page ont donné deux consignes différentes. Le joueur a suivi la page. D'où la règle : une seule consigne.
- Le calcul a été amélioré après cette victoire : l'outil actuel donnerait d'autres consignes à une partie des tours. Le nouveau calcul n'a pas encore été joué en vrai.
- Détail tour par tour : [journal-victoire.txt](journal-victoire.txt). Le tour 25 y figure deux fois, car la position de Dark Vlad a été corrigée.

### Fiabilité

Combats simulés avec l'outil actuel. Entre parenthèses, la marge d'erreur en points.

| Situation | Victoires | Combats |
|---|---|---|
| Joueur sans erreur | **99 %** (±1) | 700 |
| Cas défavorable : Vitesse coupe trop tard, l'herbe ne cache pas | 99 % (±1) | 500 |
| Sans Clairvoyance | 96 % (±2) | 300 |
| 1 tour raté sur 50 (ni sort ni déplacement) | 95 % (±3) | 300 |
| 1 tour raté sur 20 | 83 % (±4) | 300 |
| 1 tour raté sur 10 | 58 % (±6) | 300 |
| 1 coup au hasard sur 20 | 85 % (±4) | 300 |
| 1 coup au hasard sur 10 | 59 % (±6) | 300 |

- **Suivre chaque consigne compte plus que tout.** Sans erreur du joueur, 72 % des combats se terminent sans un seul gros coup reçu. Avec un tour raté sur 20, c'est 34 %. Aucun gros coup n'a été reçu juste après une consigne « sûr » bien suivie.
- Le combat simulé dure 21 tours en moyenne.
- Une version précédente de ce guide annonçait 93 %. C'était trop optimiste : le simulateur savait d'avance quelle case Dark Vlad choisirait. Dans la situation réaliste, ce calcul-là gagnait environ 70 % des combats.
- La simulation suppose que Dark Vlad fonce toujours sur le joueur, comme observé en combat. S'il restait immobile, l'outil gagnerait quand même (100 combats sur 100).
- En vrai, la méthode complète n'a été jouée **qu'une fois**, avec l'ancien calcul.
- Une mise à jour du jeu peut changer les règles. Si une annonce ou un dégât ne colle pas, fais confiance à l'écran.

## 7. Règles d'Ankama

L'outil ne clique pas, n'envoie rien au jeu et ne lit ni sa mémoire ni son trafic : il travaille à partir de captures. Faire jouer le personnage par un programme est interdit et peut mener à une sanction. Nous n'avons pas vérifié si Ankama accepte une aide qui lit l'écran : chacun l'utilise sous sa responsabilité.
