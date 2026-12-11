import Phaser from 'phaser';
import { roundHistory } from './RoundHistory.js';

export class Boot extends Phaser.Scene
{
    constructor ()
    {
        super('Boot');
    }

    preload ()
    {
        this.load.setBaseURL('/');
        //  The Boot Scene is typically used to load in any assets you require for your Preloader, such as a game logo or background.
        //  The smaller the file size of the assets, the better, as the Boot Scene itself has no preloader.

        this.load.image("preloader", "assets/games/coin-clicker/preloader.png");
    }

    create ()
    {
        //  Keep the example's Registry value in sync with saved rounds.
        this.registry.set('highscore', roundHistory.highScore);

        this.scene.start('Preloader');

        // this.input.once('pointerdown', () => {

        //     this.scene.start('Preloader');

        // });
    }
}
