export class TimerManager
{
    constructor (durationMs = 10000)
    {
        this.durationMs = durationMs;
        this.reset();
    }

    reset ()
    {
        this.remainingMs = this.durationMs;
        this.running = false;
        this.finished = false;
    }

    start ()
    {
        this.reset();
        this.running = true;
    }

    pause ()
    {
        this.running = false;
    }

    resume ()
    {
        if (!this.finished)
        {
            this.running = true;
        }
    }

    stop ()
    {
        this.running = false;
        this.finished = true;
    }

    tick (deltaMs)
    {
        if (!this.running || !Number.isFinite(deltaMs) || deltaMs <= 0)
        {
            return false;
        }

        this.remainingMs = Math.max(0, this.remainingMs - deltaMs);
        if (this.remainingMs === 0)
        {
            this.stop();
            return true;
        }

        return false;
    }

    get remainingSeconds ()
    {
        return Math.ceil(this.remainingMs / 1000);
    }

    get elapsedMs ()
    {
        return this.durationMs - this.remainingMs;
    }
}
