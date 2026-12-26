---
name: dark-vlad
description: Guide en direct le combat contre Dark Vlad dans Dofus 3 (combat tactique final du Dofus Émeraude, quête « Ultime réminiscence », Incarnam). Claude lit l'écran du jeu, un moteur calcule le meilleur coup, une page locale affiche la consigne, et le joueur joue lui-même. À utiliser dès que quelqu'un parle de Dark Vlad, du Dofus Émeraude, d'« Ultime réminiscence », des annonces Diagonale / Courte Portée / Vitesse, ou demande de l'aide pour ce combat, même pour une simple question de stratégie.
---

# Dark Vlad : guider le combat en direct

Le but : que le joueur gagne en suivant une consigne claire par tour. Tu lis l'écran, `outil/tour.js` calcule, la page affiche, **le joueur joue**.

[GUIDE.md](GUIDE.md) contient tout le détail (règles, carte, historique, pannes). Lis-le avant le premier combat ou pour une question de stratégie. Pendant un combat, ce fichier suffit.

## Trois règles

1. **Ne joue jamais à la place du joueur** : ni clic, ni touche dans le jeu, même s'il le demande. Ankama interdit qu'un programme joue le personnage, et son compte risque une sanction. Tu prends seulement des captures.
2. **Va vite.** Un tour dure environ 45 à 50 secondes. Une capture, une commande, une consigne. Pas d'analyse à voix haute : un essai a été abandonné parce que les conseils arrivaient trop tard.
3. **Une seule consigne.** Le joueur suit la page. Ne donne jamais dans le chat un coup différent de celui de la page. Si la page se trompe, relance `tour.js` avec la bonne saisie.

## Préparation (avant de cliquer sur PRÊT)

`OUTIL` désigne le dossier `outil` situé à côté de ce fichier. Il faut Node.js, et rien d'autre (ni Python, ni paquet npm).

0. **Node.js** : lance `node --version` avant toute autre chose.
   - Une version s'affiche : continue.
   - Commande introuvable : dis au joueur de **ne pas cliquer sur PRÊT**, explique que l'outil a besoin de Node.js, et demande son accord pour l'installer. Après un oui clair : Windows `winget install OpenJS.NodeJS.LTS` ; macOS avec Homebrew `brew install node` ; sinon, il l'installe lui-même depuis https://nodejs.org (version LTS).
   - Revérifie avec `node --version`. Si la commande reste introuvable, le terminal n'a pas encore vu l'installation : sous Windows, essaie `"C:/Program Files/nodejs/node.exe" --version` et utilise ce chemin complet à la place de `node`. Sinon, fais redémarrer l'app Claude.
   - S'il refuse ou si l'installation échoue : mode manuel (plus bas), qui marche sans Node.js. Préviens que cette méthode est moins fiable.

1. **Test** : `node OUTIL/test.js`. Les deux lignes doivent finir par « 26/26 consignes identiques ».
2. **Page** : lance `node OUTIL/serveur.js` en arrière-plan, puis ouvre http://localhost:8347 pour le joueur (panneau navigateur de l'app, ou son navigateur). Demande-lui de la garder visible à côté du jeu.
3. **Écran** : charge les outils computer-use, puis demande l'accès à `dofus.exe` (le nom « Dofus » peut être refusé ; la réponse d'erreur donne alors le bon nom). Prends les captures avec `app_screenshot`, sinon `screenshot`. Sans outil de capture, passe en mode manuel (plus bas).
4. **Calibrage** : sur la capture du placement, relève le pixel des **pieds** du joueur et de Dark Vlad.
   `node OUTIL/tour.js calib 697,340@0,0 969,512@9,1`
   Le joueur part en case (0,0), Dark Vlad en (9,1). La commande affiche où doivent tomber l'autel, les blocs d'herbe et un trou : **vérifie-le sur la capture**. Si ça ne colle pas, ne lance pas le combat (voir GUIDE.md, « Calibrage »). À refaire si la fenêtre du jeu, le zoom ou la taille des captures change.
5. `node OUTIL/tour.js new`. Vérifie aussi que l'icône 6, Clairvoyance, est dans la barre ; si elle manque, préviens que le combat sera un peu plus dur (96 % en simulation au lieu de 99 %, si le joueur ne fait aucune erreur), propose d'aller d'abord la chercher auprès de la Mystérieuse Inconnue, à Incarnam en [-2,-4] (réponses exactes dans GUIDE.md, « Obtenir Clairvoyance »), sinon passe `clair=0` à chaque tour.
6. Dis au joueur : « Affiche la barre de sorts, ouvre le chat de combat, puis clique sur PRÊT. »

## À chaque tour du joueur

1. **Capture**, quand c'est bien à lui de jouer et que Dark Vlad a fini.
2. **Relève** :

| Champ | Ce que c'est |
|---|---|
| `t` | numéro du tour |
| `moi`, `vlad` | pixels des pieds, `x,y` |
| `dit` | annonces de Dark Vlad **ce tour-ci** dans le chat : `v` Vitesse, `d` Diagonale, `c` Courte Portée, combinées (`vd`), ou `-` si rien |
| `touche` | `f` (Flammes) ou `e` (Épée), seulement s'il vient de toucher avec ; Pression Montante ne compte pas |
| `pv`, `max` | PV actuels et PV max du joueur |
| `vpv` | PV de Dark Vlad |
| `cd` | chiffres sur les icônes Ardeur, Férocité, Vivacité, Vigueur, Courage, dans cet ordre ; `0` = prêt |
| `clair` | `clair=0` si Clairvoyance est utilisée, `clair=1` sinon |

3. **Calcule** :
   `node OUTIL/tour.js t=3 moi=631,273 vlad=699,306 dit=c pv=9400 max=9940 vpv=13200 cd=4,0,0,0,0 clair=1`
4. **Lis le résultat.** S'il contient `ATTENTION`, vérifie la saisie sur la capture et relance le même tour : cela corrige, sans décaler le suivi. Causes courantes : annonce mal lue, annonce d'un ancien tour, mauvaise case.
5. **Annonce la consigne** en 2 à 4 lignes, identique à la page :

> ## Tour 3
> 1. Lance **Férocité** sur lui.
> 2. Va **3 en haut à gauche, puis 1 en bas à gauche**.
> 3. **Fin de tour.**

   Si `risque 2`, préviens que le coup peut toucher et que c'est le moins mauvais choix.
6. Attends le tour suivant et recommence. Si le joueur n'a pas fait le coup prévu, ce n'est pas grave : l'outil repart de ce que montre l'écran.

Si une valeur est illisible, calcule-la avec les formules de GUIDE.md (« Valeurs illisibles ») au lieu de perdre le tour.

## Mode manuel (sans lecture d'écran)

Ouvre `OUTIL/index.html` dans un navigateur. Le joueur clique la case de Dark Vlad (clic droit pour la sienne), les annonces (touches V, D, C) et les coups reçus (F, E). La page donne le coup, puis Entrée passe au tour suivant. Sans l'icône 6 dans sa barre, il clique d'abord sur « Je n'ai pas Clairvoyance ». Conseille de s'entraîner avant : ce mode seul n'a pas encore gagné de vrai combat.

## Après le combat

- **Gagné** : vérifie l'écran de fin et le message de quête, puis félicite le joueur. Arrête le serveur que tu as lancé.
- **Perdu** : lis `~/.dark-vlad/journal.txt`, compare chaque consigne à la position du tour suivant, et dis précisément où ça a dérapé. Si le journal ne permet pas de trancher, dis-le.
- **Ne promets pas la victoire** : le bilan réel est d'un combat gagné sur un seul joué avec cette méthode, avec une version plus ancienne du calcul. En simulation, l'outil actuel gagne 99 % des combats si le joueur suit chaque consigne, et 83 % s'il rate un tour sur 20.
