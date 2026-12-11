import Phaser from 'phaser';
import { roundHistory } from './RoundHistory.js';
import { drawBackground } from './SceneBackground.js';

export class MainMenu extends Phaser.Scene
{
    constructor ()
    {
        super('MainMenu');
    }

    create ()
    {
        //  Get the current highscore from the registry
        const score = this.registry.get('highscore');

        const textStyle = { fontFamily: 'Arial Black', fontSize: 38, color: '#ffffff', stroke: '#000000', strokeThickness: 8 };

        drawBackground(this);

        const logo = this.textures.exists('logo')
            ? this.add.image(512, -270, 'logo')
            : this.add.text(512, -270, 'COIN CLICKER', textStyle).setOrigin(0.5);

        this.tweens.add({
            targets: logo,
            y: 270,
            duration: 1000,
            ease: 'Bounce'
        });

        this.add.text(32, 32, `High Score: ${score}`, textStyle);

        const instructions = [
            "How many coins can you",
            "click in 10 seconds?",
            "Avoid red hazards. You have 3 lives.",
            "",
            "Click to Start!"
        ]

        this.add.text(512, 550, instructions, textStyle).setAlign('center').setOrigin(0.5);

        const recentScores = roundHistory.recent(3).map((round) => round.score).join(', ');
        this.add.text(32, 722, `Recent scores: ${recentScores || 'None yet'}`,
            { fontFamily: 'Arial', fontSize: 24, color: '#ffffff', stroke: '#000000', strokeThickness: 4 });

        this.input.once('pointerdown', () => {

            this.scene.start('ClickerGame');

        });
    }
}
