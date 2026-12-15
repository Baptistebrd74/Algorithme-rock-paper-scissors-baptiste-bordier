'use strict';

// Stratégie du bot : c'est le seul fichier à modifier pour un TP d'algorithmique.

const SIGNS = ['rock', 'paper', 'scissors'];

function allowedSigns(lastSign) {
    return SIGNS.filter((sign) => sign !== lastSign);
}

// Point d'entrée de la stratégie : renvoyer un signe différent de lastSign.
function chooseSign(lastSign) {
    const choices = allowedSigns(lastSign);
    return choices[Math.floor(Math.random() * choices.length)];
}

module.exports = {SIGNS, allowedSigns, chooseSign};
