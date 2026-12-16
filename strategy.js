'use strict';

// Signes reconnus par l'API.

const SIGNS = ['rock', 'paper', 'scissors'];

// lastSign : dernier signe accepté depuis le lancement du bot, ou null.
// Retourne le signe à jouer pour la manche en cours.
function chooseSign(lastSign) {
    return 'rock';
}

module.exports = {SIGNS, chooseSign};
