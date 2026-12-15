'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const {allowedSigns, chooseSign} = require('./strategy');

test('allowedSigns excludes the last played sign', () => {
    assert.deepEqual(allowedSigns('rock'), ['paper', 'scissors']);
    assert.deepEqual(allowedSigns(null), ['rock', 'paper', 'scissors']);
});

test('chooseSign uses only allowed signs', () => {
    assert.equal(chooseSign('paper', () => 0), 'rock');
    assert.equal(chooseSign('paper', () => 0.999), 'scissors');
});
