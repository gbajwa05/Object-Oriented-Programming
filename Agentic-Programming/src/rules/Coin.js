export class Coin
{
    constructor (value = 1)
    {
        this.value = value;
        this.collected = false;
    }

    collect ()
    {
        if (this.collected) return false;
        this.collected = true;
        return true;
    }
}
