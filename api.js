'use strict';

// Fonctions d'appel du Chifoumi Challenge API.

async function apiRequest(baseUrl, route, token, options = {}) {
    const response = await fetch(baseUrl + route, {
        ...options,
        headers: {
            Accept: 'application/json',
            Authorization: `Bearer ${token}`,
            ...(options.body ? {'Content-Type': 'application/json'} : {}),
            ...(options.headers || {})
        }
    });
    const payload = await response.json();

    if (!response.ok) {
        const error = new Error(payload.error || `HTTP ${response.status}`);
        error.status = response.status;
        throw error;
    }

    return payload;
}

async function getCurrentRound(baseUrl, token) {
    const payload = await apiRequest(baseUrl, '/rounds/current', token);
    return payload.round;
}

async function submitSign(baseUrl, token, sign) {
    return apiRequest(baseUrl, '/rounds/current/actions', token, {
        method: 'POST',
        body: JSON.stringify({sign})
    });
}

module.exports = {apiRequest, getCurrentRound, submitSign};
