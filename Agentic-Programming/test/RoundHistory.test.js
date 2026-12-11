import test from 'node:test';
import assert from 'node:assert/strict';
import { RoundHistory } from '../src/RoundHistory.js';

function memoryStorage ()
{
    const values = new Map();
    return {
        getItem: (key) => values.get(key) ?? null,
        setItem: (key, value) => values.set(key, value)
    };
}

test('completed rounds and high score survive a reload', () =>
{
    const storage = memoryStorage();
    const history = new RoundHistory(storage);
    history.record(8, '2026-12-10T12:00:00.000Z');
    history.record(3, '2026-12-10T12:01:00.000Z');

    const reloaded = new RoundHistory(storage);
    assert.deepEqual(reloaded.recent().map((round) => round.score), [3, 8]);
    assert.equal(reloaded.highScore, 8);
});

test('history keeps twenty rounds without lowering an older high score', () =>
{
    const history = new RoundHistory(memoryStorage());
    history.record(99, '2026-12-10T12:00:00.000Z');

    for (let i = 0; i < 20; i++)
    {
        history.record(i, '2026-12-10T12:00:00.000Z');
    }

    assert.equal(history.recent(100).length, 20);
    assert.equal(history.recent(100).some((round) => round.score === 99), false);
    assert.equal(history.highScore, 99);
    assert.equal(new RoundHistory(history.storage).highScore, 99);
});

test('bad or unavailable storage does not prevent recording in memory', () =>
{
    const badStorage = {
        getItem: () => '{bad json',
        setItem: () => { throw new Error('Storage blocked'); }
    };
    const history = new RoundHistory(badStorage);
    history.record(2, '2026-12-10T12:00:00.000Z');

    assert.equal(history.highScore, 2);
    assert.equal(history.recent()[0].score, 2);
});

test('invalid rounds are rejected and callers cannot mutate saved entries', () =>
{
    const history = new RoundHistory(memoryStorage());
    assert.throws(() => history.record(-1), TypeError);
    assert.throws(() => history.record(1.5), TypeError);
    history.record(4, '2026-12-10T12:00:00.000Z');
    history.recent()[0].score = 900;

    assert.equal(history.highScore, 4);
    assert.equal(history.recent()[0].score, 4);
});
