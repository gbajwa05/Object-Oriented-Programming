export class HealthManager
{
    constructor (maxLives = 3)
    {
        this.maxLives = maxLives;
        this.reset();
    }

    reset ()
    {
        this.lives = this.maxLives;
    }

    takeDamage (amount = 1)
    {
        if (!Number.isSafeInteger(amount) || amount < 0)
        {
            throw new TypeError('Damage must be a nonnegative integer.');
        }

        this.lives = Math.max(0, this.lives - amount);
        return this.lives;
    }

    isDefeated ()
    {
        return this.lives === 0;
    }
}
