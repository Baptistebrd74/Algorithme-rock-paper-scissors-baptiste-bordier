'use strict';

// Signes reconnus par l'API.

const SIGNS = ['rock', 'paper', 'scissors'];
const BEST = {
    paper: 'rock',
    scissors: 'paper',
    rock: 'scissors'
}

// lastSign : dernier signe accepté depuis le lancement du bot, ou null.
// Retourne le signe à jouer pour la manche en cours.
function chooseSign(lastSign, bossLastSign) {
    const reponse = BEST[bossLastSign];
    if (reponse && reponse !== lastSign) {
        return reponse;
    }
    const allowed = SIGNS.filter(sign => sign !== lastSign);
    const index = Math.floor(Math.random() * allowed.length);
    return allowed[index];
}

module.exports = {SIGNS, chooseSign};
