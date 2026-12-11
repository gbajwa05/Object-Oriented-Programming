import Phaser from 'phaser';
import { roundHistory } from './RoundHistory.js';
import { drawBackground } from './SceneBackground.js';
import { ObjectFactory } from './ObjectFactory.js';
import { HUD } from './HUD.js';
import { Coin } from './rules/Coin.js';
import { Hazard } from './rules/Hazard.js';
import { ScoreManager } from './rules/ScoreManager.js';
import { TimerManager } from './rules/TimerManager.js';
import { DifficultyManager } from './rules/DifficultyManager.js';
import { HealthManager } from './rules/HealthManager.js';
import { GameStateManager } from './rules/GameStateManager.js';

export class ClickerGame extends Phaser.Scene
{
    constructor ()
    {
        super('ClickerGame');
    }

    create ()
    {
        this.scoreManager = new ScoreManager();
        this.timerManager = new TimerManager(10000);
        this.difficultyManager = new DifficultyManager();
        this.healthManager = new HealthManager(3);
        this.stateManager = new GameStateManager();
        this.targets = new Map();
        this.coinSpawnElapsed = 0;
        this.hazardSpawnElapsed = 0;

        drawBackground(this);
        this.hud = new HUD(this);
        this.factory = new ObjectFactory(this);
        this.physics.world.resume();
        this.physics.world.setBounds(0, -400, 1024, 768 + 310);

        this.stateManager.start();
        this.timerManager.start();

        // Preserve the original opening shower of coins.
        for (let i = 0; i < 32; i++) this.spawnCoin();
        for (let i = 0; i < 3; i++) this.spawnHazard();

        this.input.on('gameobjectdown', (pointer, object) => this.handleTargetClick(object));
        this.togglePauseKey = () => this.togglePause();
        this.input.keyboard?.on('keydown-ESC', this.togglePauseKey);
        this.events.once('shutdown', () => {
            this.input.keyboard?.off('keydown-ESC', this.togglePauseKey);
        });

        this.updateHud();
    }

    spawnCoin ()
    {
        const target = this.factory.createCoin(this.difficultyManager.config.speed);
        this.targets.set(target.sprite, target.model);
    }

    spawnHazard ()
    {
        const target = this.factory.createHazard(this.difficultyManager.config.speed);
        this.targets.set(target.sprite, target.model);
    }

    handleTargetClick (object)
    {
        if (!this.stateManager.isPlaying) return;
        const model = this.targets.get(object);
        if (!model) return;

        if (model instanceof Coin)
        {
            if (!model.collect()) return;
            this.targets.delete(object);
            object.disableInteractive();
            object.body.enable = false;
            object.body.setVelocity(0, 0);
            if (this.anims.exists('vanish') && object.anims)
            {
                object.play('vanish');
                object.once('animationcomplete-vanish', () => object.destroy());
            }
            else
            {
                object.destroy();
            }

            this.scoreManager.addPoints(model.value);
            this.spawnCoin();
        }
        else if (model instanceof Hazard)
        {
            if (!model.activate()) return;
            this.targets.delete(object);
            object.disableInteractive();
            object.destroy();
            this.healthManager.takeDamage(model.damage);
            if (this.healthManager.isDefeated()) this.gameOver('health');
            else this.spawnHazard();
        }

        this.updateHud();
    }

    togglePause ()
    {
        if (this.stateManager.pause())
        {
            this.timerManager.pause();
            this.physics.world.pause();
            this.hud.showPaused(true);
        }
        else if (this.stateManager.resume())
        {
            this.timerManager.resume();
            this.physics.world.resume();
            this.hud.showPaused(false);
        }
    }

    update (time, delta)
    {
        if (!this.stateManager?.isPlaying) return;

        if (this.timerManager.tick(delta))
        {
            this.gameOver('time');
            return;
        }

        this.difficultyManager.updateDifficulty(this.timerManager.elapsedMs);
        this.coinSpawnElapsed += delta;
        this.hazardSpawnElapsed += delta;

        while (this.coinSpawnElapsed >= this.difficultyManager.config.spawnMs)
        {
            this.coinSpawnElapsed -= this.difficultyManager.config.spawnMs;
            this.spawnCoin();
        }

        while (this.hazardSpawnElapsed >= this.difficultyManager.config.hazardMs)
        {
            this.hazardSpawnElapsed -= this.difficultyManager.config.hazardMs;
            this.spawnHazard();
        }

        this.updateHud();
    }

    updateHud ()
    {
        this.hud.update(
            this.scoreManager.score,
            this.timerManager.remainingSeconds,
            this.healthManager.lives,
            this.difficultyManager.level
        );
    }

    gameOver (reason = 'time')
    {
        if (!this.stateManager.endGame()) return;

        this.timerManager.stop();
        this.physics.world.pause();
        this.input.off('gameobjectdown');
        for (const object of this.targets.keys()) object.destroy();
        this.targets.clear();
        this.hud.showPaused(false);

        roundHistory.record(this.scoreManager.score);
        this.registry.set('highscore', roundHistory.highScore);
        this.registry.set('lastScore', this.scoreManager.score);
        this.registry.set('endReason', reason);
        this.time.delayedCall(1000, () => this.scene.start('GameOver'));
    }
}
