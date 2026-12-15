# Chifoumi Challenge — client étudiant

Client minimal pour jouer contre le boss du Chifoumi Challenge API.
Écrit en JavaScript pour Node.js, avec une seule dépendance : `dotenv`
(pour lire le fichier `.env`).

## Prérequis

- Node.js 18 ou plus récent (vérifier avec `node --version`).

## Installation

```bash
git clone https://github.com/SixCamille/chifoumapi-client.git
cd chifoumapi-client
npm install
```

`npm install` installe uniquement `dotenv`, la bibliothèque qui charge le
fichier `.env`.

## Configuration

Copier le fichier d’exemple, puis y mettre votre token privé :

```bash
cp .env.example .env
```

Contenu de `.env` :

```
CHIFOUMI_TOKEN=votre-token-prive
```

- `CHIFOUMI_TOKEN` : token remis par l’enseignante. Ne jamais le partager ni
  le mettre dans Git (le fichier `.env` est ignoré par Git).

Les variables d’environnement fonctionnent aussi sans fichier `.env`.

L’adresse de l’API est fixée dans `bot.js` par la constante `API_URL`.

## Lancer le bot

```bash
node bot.js
```

ou

```bash
npm start
```

Le bot interroge le serveur toutes les 2 secondes. À chaque nouvelle manche
(60 secondes), il envoie un signe, puis attend la manche suivante.

Exemple de sortie :

```
Serveur : https://chifoumi.formatrice-ia.fr
[manche 30451234] signe joué : paper
[manche 30451235] signe joué : rock
```

## Fichiers du projet

- `strategy.js` : stratégie à modifier (`chooseSign`).
- `bot.js` : boucle de jeu et mémorisation des manches.
- `api.js` : appels au serveur (`apiRequest`, `getCurrentRound`, `submitSign`).
- `bot.test.js` : tests de la stratégie.
- `.env.example` : modèle de configuration.

## Règles du jeu

- Signes acceptés : `rock`, `paper`, `scissors`.
- Une seule soumission par manche, et elle est définitive.
- Interdit de rejouer son dernier signe.
- Résultat contre le boss : victoire `+1`, égalité `0`, défaite ou absence `-1`.
- Le signe du boss reste secret jusqu’à la fin de la manche.

## Modifier la stratégie

Toute la stratégie est dans `chooseSign` dans `strategy.js` :

```js
function chooseSign(lastSign, random = Math.random) {
    const choices = allowedSigns(lastSign);
    return choices[Math.floor(random() * choices.length)];
}
```

- `lastSign` : votre dernier signe joué (`null` pour la première manche).
- La fonction doit renvoyer `rock`, `paper` ou `scissors`, différent de `lastSign`.

Remplacer le corps de cette fonction par votre propre stratégie.
Le reste de `strategy.js` et les autres fichiers gèrent la boucle et les appels
à l’API et peuvent rester tels quels.

## API utilisée

- `GET /health` : vérifier que le serveur répond.
- `GET /rules` : règles et barème.
- `GET /rounds/current` : état de la manche en cours.
- `POST /rounds/current/actions` : envoyer `{"sign":"rock"}` avec le token.
- `GET /bots`, `GET /matches`, `GET /leaderboard` : données publiques.

Le signe du boss et les choix des autres participants ne sont jamais exposés
avant la résolution de la manche.

## Tests

```bash
npm test
```

ou

```bash
node --test
```
