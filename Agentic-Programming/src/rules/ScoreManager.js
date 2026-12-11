export class ScoreManager
{
    constructor ()
    {
        this.reset();
    }

    reset ()
    {
        this.score = 0;
    }

    addPoints (points)
    {
        if (!Number.isSafeInteger(points) || points < 0)
        {
            throw new TypeError('Points must be a nonnegative integer.');
        }

        this.score += points;
        return this.score;
    }
}
