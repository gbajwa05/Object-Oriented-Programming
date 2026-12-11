export class HUD
{
    constructor (scene)
    {
        const style = { fontFamily: 'Arial Black', fontSize: 28, color: '#ffffff', stroke: '#000000', strokeThickness: 6 };
        this.score = scene.add.text(24, 24, '', style).setDepth(10);
        this.time = scene.add.text(1000, 24, '', style).setOrigin(1, 0).setDepth(10);
        this.lives = scene.add.text(24, 65, '', style).setDepth(10);
        this.difficulty = scene.add.text(1000, 65, '', style).setOrigin(1, 0).setDepth(10);
        this.pauseText = scene.add.text(512, 384, 'PAUSED\nPress Esc to resume',
            { ...style, fontSize: 46, align: 'center' }).setOrigin(0.5).setDepth(20).setVisible(false);
    }

    update (score, seconds, lives, level)
    {
        this.score.setText('Coins: ' + score);
        this.time.setText('Time: ' + seconds);
        this.lives.setText('Lives: ' + lives);
        this.difficulty.setText('Level: ' + level);
    }

    showPaused (paused)
    {
        this.pauseText.setVisible(paused);
    }
}
