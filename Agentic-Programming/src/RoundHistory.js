const STORAGE_KEY = 'coin-clicker-round-history-v1';
const MAX_ROUNDS = 20;

function availableStorage ()
{
    if (typeof window === 'undefined')
    {
        return null;
    }

    try
    {
        return window.localStorage;
    }
    catch
    {
        return null;
    }
}

function validRound (round)
{
    return round && Number.isSafeInteger(round.score) && round.score >= 0 &&
        typeof round.completedAt === 'string' && !Number.isNaN(Date.parse(round.completedAt));
}

export class RoundHistory
{
    constructor (storage = availableStorage())
    {
        this.storage = storage;
        this.rounds = [];
        this.highScore = 0;
        this.load();
    }

    load ()
    {
        try
        {
            const saved = JSON.parse(this.storage?.getItem(STORAGE_KEY) ?? 'null');

            if (saved?.version !== 1 || !Array.isArray(saved.rounds))
            {
                return;
            }

            this.rounds = saved.rounds.filter(validRound).slice(0, MAX_ROUNDS);
            const storedHighScore = Number.isSafeInteger(saved.highScore) && saved.highScore >= 0 ? saved.highScore : 0;
            this.highScore = Math.max(storedHighScore, ...this.rounds.map((round) => round.score));
        }
        catch
        {
            // Private browsing, disabled storage, or invalid JSON must not prevent play.
        }
    }

    record (score, completedAt = new Date().toISOString())
    {
        const round = { score, completedAt };

        if (!validRound(round))
        {
            throw new TypeError('A completed round needs a nonnegative integer score and a valid timestamp.');
        }

        this.rounds.unshift(round);
        this.rounds.length = Math.min(this.rounds.length, MAX_ROUNDS);
        this.highScore = Math.max(this.highScore, score);

        try
        {
            this.storage?.setItem(STORAGE_KEY, JSON.stringify({ version: 1, highScore: this.highScore, rounds: this.rounds }));
        }
        catch
        {
            // Keep this page's history in memory when localStorage is unavailable.
        }

        return { ...round };
    }

    recent (limit = 5)
    {
        return this.rounds.slice(0, limit).map((round) => ({ ...round }));
    }
}

export const roundHistory = new RoundHistory();
