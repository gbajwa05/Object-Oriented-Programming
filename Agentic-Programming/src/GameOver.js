import Phaser from 'phaser';
import { roundHistory } from './RoundHistory.js';
import { drawBackground } from './SceneBackground.js';

export class GameOver extends Phaser.Scene
{
    constructor ()
    {
        super('GameOver');
    }

    create ()
    {
        const highScore = this.registry.get('highscore');
        const score = this.registry.get('lastScore');
        const textStyle = { fontFamily: 'Arial Black', fontSize: 52, color: '#ffffff', stroke: '#000000', strokeThickness: 8 };

        drawBackground(this);

        this.add.text(512, 160, `Game Over\nScore: ${score}\nHigh Score: ${highScore}`,
            textStyle).setAlign('center').setOrigin(0.5);

        const rows = roundHistory.recent().map((round) =>
            `${new Date(round.completedAt).toLocaleString()}  -  ${round.score} coins`);
        this.add.text(512, 340, `Recent rounds\n${rows.join('\n')}`,
            { fontFamily: 'Arial', fontSize: 26, color: '#ffffff', stroke: '#000000', strokeThickness: 4 })
            .setAlign('center').setOrigin(0.5, 0);

        this.add.text(512, 710, 'Click to play again',
            { fontFamily: 'Arial', fontSize: 26, color: '#ffffff', stroke: '#000000', strokeThickness: 4 })
            .setOrigin(0.5);

        this.input.once('pointerdown', () => {

            this.scene.start('ClickerGame');

        });
    }
}
