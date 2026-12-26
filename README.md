# Battre Dark Vlad avec Claude (Dofus 3)

Un skill pour Claude Code qui guide le combat final du **Dofus Émeraude** en direct :

1. Claude lit ton écran à chaque tour.
2. Un petit programme calcule le meilleur coup.
3. Une page locale t'affiche quoi faire. **C'est toi qui joues.**

Résultat : combat gagné au tour 25, dès la première tentative avec cette méthode, après trois échecs sans elle. C'est un seul combat réel, donc pas une garantie. Le calcul a été amélioré depuis : 99 % de victoires en simulation si tu suis chaque consigne, 83 % si tu rates un tour sur 20. Cette version n'a pas encore été jouée en vrai.

## Deux façons de l'utiliser

| | Guidé par Claude | Page seule |
|---|---|---|
| Prix | abonnement Claude payant (Pro ou plus) : le plan gratuit n'inclut pas Claude Code | gratuit, sans compte Claude |
| À installer | application Claude, Node.js | rien |
| Qui remplit les positions et les annonces | Claude, en lisant l'écran | toi, à chaque tour |
| Calcul du coup | le même | le même |
| Vrai combat gagné | oui, un | pas encore |

Aucun compte GitHub n'est nécessaire.

## Page seule, sans Claude

1. En haut de cette page GitHub : bouton **Code**, puis **Download ZIP**. Décompresse le fichier.
2. Ouvre `skills/dark-vlad/outil/index.html` dans ton navigateur.
3. À chaque tour, clique la case de Dark Vlad (clic droit pour la tienne), ce qu'il annonce dans le chat, et le gros sort s'il t'a touché. La page dit quoi jouer. Entrée passe au tour suivant.

Un tour dure environ 45 secondes : entraîne-toi un peu avant, car une case mal cliquée peut fausser le conseil.

## Guidé par Claude : ce qu'il faut

- Un abonnement Claude qui inclut Claude Code
- L'application Claude pour ordinateur, onglet Code, avec **Computer use** activé dans les réglages
- [Node.js](https://nodejs.org) : s'il manque, Claude te propose de l'installer. Python n'est pas nécessaire.
- Dofus 3 ouvert, au combat contre Dark Vlad
- Conseillé : le sort optionnel **Clairvoyance**, à prendre avant le combat ([où et quelles réponses donner](skills/dark-vlad/GUIDE.md#obtenir-clairvoyance-sort-optionnel))

Testé sous Windows 11 uniquement.

## Installation

Copie l'adresse de cette page GitHub, puis demande à Claude Code, en la mettant à la place de `ADRESSE` :

> Clone ADRESSE et copie `skills/dark-vlad` dans mon dossier `~/.claude/skills/`.

Sans Git : télécharge le ZIP comme ci-dessus, puis copie le dossier `skills/dark-vlad` dans `.claude/skills/`, dans ton dossier utilisateur.

Ou en plugin, dans Claude Code (demande Git) :

```
/plugin marketplace add ADRESSE
/plugin install dark-vlad@dark-vlad-dofus
```

Ouvre ensuite une nouvelle session.

## Utilisation

Va jusqu'au placement du combat, **ne clique pas encore sur PRÊT**, puis écris :

> Je suis au placement contre Dark Vlad. Lis mon écran et guide-moi à chaque tour.

Claude teste l'outil, calibre ton écran, ouvre la page, puis te dit quand démarrer. Garde la page visible à côté du jeu.

## Contenu

- [SKILL.md](skills/dark-vlad/SKILL.md) : ce que Claude suit pendant le combat
- [GUIDE.md](skills/dark-vlad/GUIDE.md) : le guide complet (règles, stratégie, carte, outil, pannes)
- [outil/](skills/dark-vlad/outil) : le programme
- [journal-victoire.txt](skills/dark-vlad/journal-victoire.txt) : le combat gagné, tour par tour

Projet de fan, sans lien avec Ankama. Dofus est une marque d'Ankama. L'outil ne clique pas dans le jeu et ne joue pas à ta place. Données du monstre : [DofusDB](https://dofusdb.fr).
