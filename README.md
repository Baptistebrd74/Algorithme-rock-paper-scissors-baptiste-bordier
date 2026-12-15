# Chifoumi Challenge : client étudiant

Développe ton propre algorithme de pierre-feuille-ciseaux pour affronter le boss du challenge.

Le client JavaScript gère les échanges avec le serveur. Concentre-toi sur ta stratégie dans `strategy.js`.

## 1. Installation

Installe Node.js (version 24 LTS recommandée, 18 minimum pour ce client), puis vérifie ton installation :

```bash
node --version
```

Clone le dépôt et installe sa seule dépendance, `dotenv` :

```bash
git clone https://github.com/SixCamille/chifoumapi-client.git
cd chifoumapi-client
npm install
```

## 2. Configuration

Copie le fichier `.env.example` vers `.env`.

Linux, macOS ou Git Bash :

```bash
cp .env.example .env
```

Windows (PowerShell) :

```powershell
Copy-Item .env.example .env
```

Dans `.env`, renseigne le token privé que je t'ai fourni par message :

```dotenv
CHIFOUMI_TOKEN=votre-token-prive
```

Ne partage pas ton token. Le fichier `.env` est ignoré par Git.

## 3. Règles du challenge

- Trois signes possibles : `rock` (pierre), `paper` (feuille), `scissors` (ciseaux).
- Une seule soumission par manche, définitive.
- Tu ne peux pas rejouer ton dernier signe.
- Une manche dure 60 secondes.
- Victoire : +1 point ; égalité : 0 ; défaite ou absence : -1.
- Le signe du boss reste secret jusqu'à la fin de la manche.

## 4. Développe ta stratégie

Ouvre `strategy.js` et modifie la fonction suivante :

```js
function chooseSign(lastSign, random = Math.random) {
    const choices = allowedSigns(lastSign);
    return choices[Math.floor(random() * choices.length)];
}
```

- `lastSign` : ton dernier signe joué depuis le lancement du bot (`null` au démarrage).
- `allowedSigns(lastSign)` : liste des signes autorisés.
- `random` : fonction aléatoire, égale à `Math.random` par défaut. Ce paramètre permet aussi de tester le comportement aléatoire.

La stratégie fournie choisit un signe autorisé au hasard. Remplace son algorithme par le tien. Ta fonction doit toujours retourner un signe valide, différent du précédent.

## 5. Lance ton bot

```bash
npm start
```

Le bot répète les étapes suivantes :

1. Récupérer la manche en cours.
2. Vérifier qu'elle est ouverte et qu'il n'a pas déjà joué.
3. Choisir un signe avec ta stratégie.
4. Envoyer le signe et mémoriser la manche et le signe joué.
5. Attendre deux secondes avant de vérifier à nouveau.

Exemple de sortie :

```text
Serveur : https://chifoumi.formatrice-ia.fr
[manche 30451234] signe joué : paper
[manche 30451235] signe joué : rock
```

Si le challenge n'a pas commencé ou si tu as déjà joué la manche, le bot continue à interroger le serveur sans afficher de nouveau message.

Pour arrêter le bot, utilise **Ctrl+C**. Attention : au redémarrage, sa mémoire locale est réinitialisée.

## 6. Tester

```bash
npm test
```

Les tests fournis vérifient la stratégie aléatoire initiale. Si tu modifies son comportement, certains tests peuvent devoir être adaptés. Le respect des règles du jeu reste obligatoire.

## Organisation du projet

| Fichier | Rôle |
| --- | --- |
| `strategy.js` | Ton algorithme : fichier à modifier en priorité |
| `bot.js` | Boucle de jeu et mémorisation |
| `api.js` | Communication avec le serveur |
| `bot.test.js` | Tests de la stratégie |
| `.env.example` | Modèle de configuration |
| `package.json` | Dépendances et commandes npm |

## API

L'adresse du serveur est définie dans `bot.js` : https://chifoumi.formatrice-ia.fr.

| Méthode et route | Utilité |
| --- | --- |
| `GET /health` | Vérifier que le serveur répond |
| `GET /rules` | Consulter les règles et le barème |
| `GET /rounds/current` | Récupérer la manche en cours |
| `POST /rounds/current/actions` | Envoyer un signe, par exemple `{"sign":"rock"}` |
| `GET /bots` | Consulter les bots |
| `GET /matches` | Consulter les matchs |
| `GET /leaderboard` | Consulter le classement |

Le client utilise le token pour authentifier ses appels. Le signe du boss et les choix des autres participants ne sont pas exposés avant la résolution de la manche.

Les données historiques ne sont pas automatiquement transmises à `chooseSign` dans cette version du client.
