const LEVELS = [
    { startsAtMs: 0, spawnMs: 900, hazardMs: 2300, speed: 1 },
    { startsAtMs: 4000, spawnMs: 650, hazardMs: 1700, speed: 1.3 },
    { startsAtMs: 7000, spawnMs: 450, hazardMs: 1200, speed: 1.6 }
];

export class DifficultyManager
{
    constructor ()
    {
        this.reset();
    }

    reset ()
    {
        this.level = 1;
    }

    updateDifficulty (elapsedMs)
    {
        this.level = elapsedMs >= LEVELS[2].startsAtMs ? 3 :
            elapsedMs >= LEVELS[1].startsAtMs ? 2 : 1;
        return this.level;
    }

    get config ()
    {
        return LEVELS[this.level - 1];
    }
}
