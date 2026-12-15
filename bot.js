'use strict';

// Client minimal pour le Chifoumi Challenge API.
// Node.js 18 ou plus récent. Une seule dépendance : dotenv.

const path = require('node:path');

require('dotenv').config({path: path.join(__dirname, '.env'), quiet: true});

const {getCurrentRound, submitSign} = require('./api');
const {chooseSign} = require('./strategy');

const API_URL = 'https://chifoumi.formatrice-ia.fr';
const POLL_INTERVAL_MS = 2000;

async function run() {
    const token = (process.env.CHIFOUMI_TOKEN || '').trim();

    if (!token) {
        throw new Error('CHIFOUMI_TOKEN est obligatoire (fichier .env ou variable d’environnement).');
    }

    // L'API ne révèle pas l'identité liée au token. Le client retient donc son
    // dernier signe joué dans cette session.
    let lastRoundId = null;
    let lastSign = null;

    console.log(`Serveur : ${API_URL}`);

    for (;;) {
        try {
            const round = await getCurrentRound(API_URL, token);

            if (round.phase === 'open' && round.round_id !== lastRoundId) {
                const sign = chooseSign(lastSign);

                await submitSign(API_URL, token, sign);

                lastRoundId = round.round_id;
                lastSign = sign;

                console.log(`[manche ${lastRoundId}] signe joué : ${sign}`);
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

if (require.main === module) {
    run().catch((error) => {
        console.error(error.message);
        process.exitCode = 1;
    });
}

module.exports = {run};
