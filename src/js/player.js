import {
    Actor,
    Vector,
    Keys,
    CollisionType,
    SpriteSheet,
    Animation,
    range
} from 'excalibur'

import { Resources } from './resources'

export class Player extends Actor {
    constructor(x, y) {
        super({
            x,
            y,
            width: 52,
            height: 64,
            anchor: new Vector(0.5, 1),
            collisionType: CollisionType.Active
        })

        this.canJump = true
        this.jumpPower = -880
        this.runSpeed = 220
    }

    onInitialize(engine) {
        this.body.useGravity = true
        this.body.mass = 25
        this.body.friction = 0.3

        // 🎬 spritesheet
        const sheet = SpriteSheet.fromImageSource({
            image: Resources.SlimeSheet,
            grid: {
                rows: 1,
                columns: 4,
                spriteWidth: 64,
                spriteHeight: 40
            }
        })

        // 🔁 run animatie
        const runAnim = Animation.fromSpriteSheet(
            sheet,
            range(0, 3),
            100
        )

        runAnim.loop = true

        // 📌 SCALE (groter maken)
        runAnim.scale = new Vector(2.8, 2.8)

        this.graphics.use(runAnim)

        this.on('collisionstart', (e) => this.onCollisionStart(e))
    }

    onPreUpdate(engine) {
        const kb = engine.input.keyboard

        const jump =
            kb.wasPressed(Keys.Space) ||
            kb.wasPressed(Keys.W) ||
            kb.wasPressed(Keys.Up)

        if (jump && this.canJump) {
            this.vel = new Vector(this.vel.x, this.jumpPower)
            this.canJump = false
        }

        if (this.pos.y >= 640 && this.vel.y >= 0) {
            this.pos = new Vector(this.pos.x, 640)
            this.vel = new Vector(this.vel.x, 0)
            this.canJump = true
        }
    }

    onCollisionStart(event) {
        const other = event.other?.owner

        if (other?.constructor?.name === 'Ground') {
            this.canJump = true
        }
    }
}