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

La fonction `chooseSign`, située dans `strategy.js`, détermine le signe à jouer :

```js
function chooseSign(lastSign) {
    return 'rock';
}
```

Le paramètre `lastSign` contient le dernier signe accepté par le serveur depuis le lancement du bot. Sa valeur initiale est `null`.

Le bot joue systématiquement pierre. Modifie son algorithme pour respecter les règles du jeu et augmenter ses chances de victoire.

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
