export class GameStateManager
{
    constructor ()
    {
        this.reset();
    }

    reset ()
    {
        this.state = 'ready';
    }

    start ()
    {
        if (this.state !== 'ready') return false;
        this.state = 'playing';
        return true;
    }

    pause ()
    {
        if (this.state !== 'playing') return false;
        this.state = 'paused';
        return true;
    }

    resume ()
    {
        if (this.state !== 'paused') return false;
        this.state = 'playing';
        return true;
    }

    endGame ()
    {
        if (this.state === 'gameover') return false;
        this.state = 'gameover';
        return true;
    }

    get isPlaying ()
    {
        return this.state === 'playing';
    }
}
