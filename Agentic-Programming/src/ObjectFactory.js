import Phaser from 'phaser';
import { Coin } from './rules/Coin.js';
import { Hazard } from './rules/Hazard.js';

export class ObjectFactory
{
    constructor (scene)
    {
        this.scene = scene;
    }

    createCoin (speed = 1)
    {
        const x = Phaser.Math.Between(128, 896);
        const y = Phaser.Math.Between(-400, -20);
        let sprite;

        if (this.scene.textures.exists('coin'))
        {
            sprite = this.scene.physics.add.sprite(x, y, 'coin');
            if (this.scene.anims.exists('rotate')) sprite.play('rotate');
        }
        else
        {
            sprite = this.scene.add.circle(x, y, 30, 0xffd84d).setStrokeStyle(3, 0xffffff);
            this.scene.physics.add.existing(sprite);
        }

        this.prepare(sprite, speed);
        return { sprite, model: new Coin() };
    }

    createHazard (speed = 1)
    {
        const x = Phaser.Math.Between(128, 896);
        const y = Phaser.Math.Between(-200, -20);
        const sprite = this.scene.add.circle(x, y, 28, 0xef3344).setStrokeStyle(4, 0xffffff);
        this.scene.physics.add.existing(sprite);
        this.prepare(sprite, speed);
        return { sprite, model: new Hazard() };
    }

    prepare (sprite, speed)
    {
        sprite.body.setVelocityX(Phaser.Math.Between(-400, 400) * speed);
        sprite.body.setVelocityY(Phaser.Math.Between(0, 120) * speed);
        sprite.body.setCollideWorldBounds(true);
        sprite.body.setBounce(0.9);
        sprite.setInteractive();
    }
}
