'use strict';

// Client minimal pour le Chifoumi Challenge API.
// Node.js 18 ou plus récent. Une seule dépendance : dotenv.

const path = require('node:path');

require('dotenv').config({path: path.join(__dirname, '.env'), quiet: true});

const {getCurrentRound, submitSign} = require('./api');

const SIGNS = ['rock', 'paper', 'scissors'];
const POLL_INTERVAL_MS = 2000;

function allowedSigns(lastSign) {
    return SIGNS.filter((sign) => sign !== lastSign);
}

// Point d'entrée de la stratégie : remplacer cette fonction par la vôtre.
function chooseSign(lastSign, random = Math.random) {
    const choices = allowedSigns(lastSign);
    return choices[Math.floor(random() * choices.length)];
}

async function playRound(baseUrl, token, round, session = {lastPlayedSign: null}) {
    const sign = chooseSign(session.lastPlayedSign);
    const result = await submitSign(baseUrl, token, sign);
    session.lastPlayedSign = sign;
    return {roundId: result.action.round_id, status: 'submitted', sign};
}

async function run() {
    const baseUrl = (process.env.API_URL || '').trim().replace(/\/$/, '');
    const token = (process.env.CHIFOUMI_TOKEN || '').trim();

    if (!baseUrl) {
        throw new Error('API_URL est obligatoire (fichier .env ou variable d’environnement).');
    }

    if (!token) {
        throw new Error('CHIFOUMI_TOKEN est obligatoire (fichier .env ou variable d’environnement).');
    }

    // L'API ne révèle pas l'identité liée au token. Le client retient donc son
    // dernier signe joué dans cette session.
    const session = {lastPlayedSign: null};
    let handledRoundId = null;
    let stoppedMessageShown = false;

    console.log(`Serveur : ${baseUrl}`);

    for (;;) {
        try {
            const round = await getCurrentRound(baseUrl, token);

            if (round.phase !== 'open') {
                if (!stoppedMessageShown) {
                    stoppedMessageShown = true;
                    console.log('[info] Challenge arrêté. En attente du prochain départ...');
                }
            } else if (round.round_id !== handledRoundId) {
                const result = await playRound(baseUrl, token, round, session);
                handledRoundId = round.round_id;
                stoppedMessageShown = false;
                console.log(`[manche ${result.roundId}] signe joué : ${result.sign}`);
            }
        } catch (error) {
            console.error('[erreur]', error.message);

            if (error.status === 401 || error.status === 403) {
                process.exitCode = 1;
                return;
            }
        }

        await new Promise((resolve) => setTimeout(resolve, POLL_INTERVAL_MS));
    }
}

module.exports = {SIGNS, allowedSigns, chooseSign, playRound};

if (require.main === module) {
    run().catch((error) => {
        console.error(error.message);
        process.exitCode = 1;
    });
}
