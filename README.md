## 4. Stratégie

### Mon idée

Le boss ne peut pas faire deux fois de suite le même coup. Je regarde donc son dernier coup, et je joue le signe qui perd contre ce coup-là. Comme il ne peut pas le rejouer, soit je gagne, soit il y a égalité.

Exemple : le boss vient de faire pierre. Au coup suivant, il fera feuille ou ciseaux, donc je fais ciseaux :

- s'il fait feuille, je gagne ;
- s'il fait ciseaux, il y a égalité.

| Dernier coup du boss | Mon bot joue |
| --- | --- |
| Pierre (`rock`) | Ciseaux (`scissors`) |
| Feuille (`paper`) | Pierre (`rock`) |
| Ciseaux (`scissors`) | Feuille (`paper`) |

Dans `strategy.js`, ce tableau est l'objet `BEST`.

### Le signe interdit

Moi non plus, je ne peux pas rejouer mon dernier signe. Avant de jouer, le bot vérifie donc que sa réponse est différente de son dernier coup. Si elle est interdite, il choisit au hasard parmi les signes autorisés.

Ça arrive rarement : le boss change de coup à chaque manche, donc ma réponse change aussi.

### Les informations exploitées

- `boss_last_sign` : le dernier coup du boss, donné par le serveur avec `GET /rounds/current`. `bot.js` le transmet à `chooseSign`.
- `lastSign` : mon dernier coup accepté, gardé en mémoire par le bot.

### Mes tests

- J'ai testé toutes les combinaisons possibles entre mon dernier coup et celui du boss : le bot ne joue jamais un signe interdit.
- J'ai demandé à une ia de simuler les futures echange et je ne perds jamais. soit je gagne soit j'ai égalité.

### Les limites

- **La toute première manche :** le boss n'a encore rien joué, donc mon bot joue au hasard et il peut perdre.
- **La manche après une défaite :** ma réponse est justement le signe que je viens de jouer. Le bot joue alors au hasard, et il peut encore perdre.
- **Après un redémarrage :** le bot oublie son dernier coup. Il peut proposer un signe interdit, que le serveur refuse, et rater la manche.
- **Si le bot s'arrête** (Mac en veille, coupure internet) : chaque manche ratée coûte 1 point.

### Ce que je pourrais améliorer

- Quand ma réponse est interdite, copier le dernier coup du boss au lieu de jouer au hasard : ça laisse une chance sur deux de gagner.
- Retrouver mon dernier coup au démarrage grâce à `GET /matches`.

### Origine du code

Le client de départ (`bot.js`, `api.js`) vient du dépôt du cours. J'ai modifié `strategy.js` et l'appel à `chooseSign` dans `bot.js`. Je me suis fait aider par une IA (Claude) pour programmer, tester et rédiger.

## Organisation du projet

| Fichier | Rôle |
| --- | --- |
| `bot.js` | Boucle de jeu, mémorisation et gestion des erreurs |
| `api.js` | Requêtes HTTP et traitement des réponses |
| `strategy.js` | Choix du signe |
| `.env.example` | Modèle de configuration |
| `package.json` | Dépendances et commandes npm |

## API

Adresse du serveur : https://chifoumi.formatrice-ia.fr

| Méthode et route | Utilité |
| --- | --- |
| `GET /health` | Vérifier que le serveur répond |
| `GET /rules` | Consulter les règles du jeu |
| `GET /rounds/current` | Récupérer la manche en cours |
| `POST /rounds/current/actions` | Envoyer un signe, par exemple `{"sign":"rock"}` |
| `GET /bots` | Consulter les bots |
| `GET /matches` | Consulter les matchs |
| `GET /leaderboard` | Consulter le classement |

Le client transmet le jeton d'authentification dans l'en-tête HTTP `Authorization`. Le serveur ne révèle le signe du boss ni les choix des autres participants avant la résolution de la manche.

Les données historiques ne sont pas transmises à la fonction `chooseSign`.
