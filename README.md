# Chifoumi Challenge

Développe un bot capable d'affronter le boss dans une partie de pierre-feuille-ciseaux. Le client JavaScript communique avec le serveur du challenge.

## Règles du jeu

- Les trois signes sont `rock` (pierre), `paper` (feuille) et `scissors` (ciseaux).
- Une manche dure 60 secondes.
- Tu ne peux jouer qu'une fois par manche et ton choix est définitif.
- Tu ne peux pas rejouer le dernier signe que tu as joué.
- Une victoire rapporte 1 point, une égalité 0 point, une défaite ou une absence retire 1 point.
- Le signe du boss reste secret jusqu'à la fin de la manche.

## 1. Installation

Installe Node.js (version 18 minimum, version 24 LTS recommandée). Vérifie la version installée :

```bash
node --version
```

Clone le dépôt, puis installe les dépendances :

```bash
git clone https://github.com/SixCamille/chifoumapi-client.git
cd chifoumapi-client
npm install
```

## 2. Configuration

Crée un fichier `.env` à partir de `.env.example`.

Sous Linux, macOS ou Git Bash :

```bash
cp .env.example .env
```

Sous Windows (PowerShell) :

```powershell
Copy-Item .env.example .env
```

Renseigne ton jeton d'authentification (token) dans le fichier `.env` :

```dotenv
CHIFOUMI_TOKEN=ton-token-prive
```

Ne partage pas ce jeton.

## 3. Lancement du bot

```bash
npm start
```

Toutes les deux secondes, après le traitement de la requête précédente, le bot consulte la manche en cours. Si elle est ouverte et qu'il ne l'a pas encore jouée depuis son lancement, il choisit un signe et l'envoie au serveur.

Lorsque le serveur accepte le signe, le bot mémorise le numéro de la manche et le signe joué.

```text
Serveur : https://chifoumi.formatrice-ia.fr
[manche 30451234] signe joué : rock
```

Les erreurs renvoyées par l'API s'affichent dans le terminal.

Pour arrêter le bot, utilise **Ctrl+C**. Les informations mémorisées localement sont perdues au redémarrage.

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
- En vrai, contre le boss du serveur : SCORE À COMPLÉTER.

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
