import test from 'node:test';
import assert from 'node:assert/strict';
import { Coin } from '../src/rules/Coin.js';
import { Hazard } from '../src/rules/Hazard.js';
import { ScoreManager } from '../src/rules/ScoreManager.js';
import { HealthManager } from '../src/rules/HealthManager.js';
import { TimerManager } from '../src/rules/TimerManager.js';
import { DifficultyManager } from '../src/rules/DifficultyManager.js';
import { GameStateManager } from '../src/rules/GameStateManager.js';

test('a coin scores once and a hazard damages once', () =>
{
    const score = new ScoreManager();
    const health = new HealthManager(3);
    const coin = new Coin(1);
    const hazard = new Hazard(1);

    if (coin.collect()) score.addPoints(coin.value);
    if (coin.collect()) score.addPoints(coin.value);
    if (hazard.activate()) health.takeDamage(hazard.damage);
    if (hazard.activate()) health.takeDamage(hazard.damage);

    assert.equal(score.score, 1);
    assert.equal(health.lives, 2);
});

test('timer stops during pause and after timeout', () =>
{
    const timer = new TimerManager(10000);
    const state = new GameStateManager();
    state.start();
    timer.start();
    timer.tick(3000);
    state.pause();
    timer.pause();
    assert.equal(timer.tick(5000), false);
    assert.equal(timer.remainingMs, 7000);
    state.resume();
    timer.resume();
    assert.equal(timer.tick(7000), true);
    assert.equal(timer.tick(1000), false);
    assert.equal(timer.remainingMs, 0);
    assert.equal(state.endGame(), true);
    assert.equal(state.endGame(), false);
    assert.equal(state.resume(), false);
});

test('health defeat ends at zero and restart values are fresh', () =>
{
    const health = new HealthManager(3);
    health.takeDamage(2);
    assert.equal(health.isDefeated(), false);
    health.takeDamage(3);
    assert.equal(health.lives, 0);
    assert.equal(health.isDefeated(), true);
    health.reset();
    assert.equal(health.lives, 3);

    const score = new ScoreManager();
    score.addPoints(12);
    score.reset();
    assert.equal(score.score, 0);

    const timer = new TimerManager(10000);
    timer.start();
    timer.tick(4000);
    timer.reset();
    assert.equal(timer.remainingSeconds, 10);
});

test('difficulty changes only at four and seven seconds', () =>
{
    const difficulty = new DifficultyManager();
    difficulty.updateDifficulty(3999);
    assert.equal(difficulty.level, 1);
    assert.equal(difficulty.config.spawnMs, 900);
    difficulty.updateDifficulty(4000);
    assert.equal(difficulty.level, 2);
    assert.equal(difficulty.config.spawnMs, 650);
    difficulty.updateDifficulty(6999);
    assert.equal(difficulty.level, 2);
    difficulty.updateDifficulty(7000);
    assert.equal(difficulty.level, 3);
    assert.equal(difficulty.config.hazardMs, 1200);
    assert.equal(difficulty.config.speed, 1.6);
    difficulty.reset();
    assert.equal(difficulty.level, 1);
});
