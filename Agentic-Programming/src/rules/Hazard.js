export class Hazard
{
    constructor (damage = 1)
    {
        this.damage = damage;
        this.triggered = false;
    }

    activate ()
    {
        if (this.triggered) return false;
        this.triggered = true;
        return true;
    }
}
