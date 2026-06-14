import { Actor, Vector, Color, Rectangle, Circle, GraphicsGroup, CollisionType } from 'excalibur'
import { Resources } from './resources.js'

export class Ground extends Actor {
    constructor(x, y, width, height) {
        super({
            x,
            y,
            width,
            height,
            anchor: new Vector(0.5, 0.5),
            collisionType: CollisionType.Fixed
        })
    }

    onInitialize() {
        this.body.useGravity = false
        this.body.collisionType = CollisionType.Fixed

        const tileSprite = Resources.Tiles.toSprite()
        this.visibleTileCount = 10
        this.extraTileCount = 5
        this.tileCount = this.visibleTileCount + this.extraTileCount
        this.tileWidth = this.width / this.visibleTileCount
        const tileHeight = this.height
        const scaleX = this.tileWidth / tileSprite.width
        const scaleY = tileHeight / tileSprite.height

        this.tileActors = []
        for (let i = 0; i < this.tileCount; i++) {
            const tile = new Actor({
                x: -this.width / 2 + this.tileWidth / 2 + i * this.tileWidth,
                y: 0,
                width: this.tileWidth,
                height: tileHeight,
                anchor: new Vector(0.5, 0.5),
                collisionType: CollisionType.PreventCollision
            })
            const tileGraphic = tileSprite.clone()
            tileGraphic.scale = new Vector(scaleX, scaleY)
            tile.graphics.use(tileGraphic)
            tile.body.useGravity = false
            tile.body.collisionType = CollisionType.PreventCollision
            this.tileActors.push(tile)
            this.addChild(tile)
        }
    }

    onPreUpdate(engine, elapsed) {
        const moveAmount = this.scene?.scrollSpeed * (elapsed / 1000)
        if (!this.tileActors) {
            return
        }

        this.tileActors.forEach((tile) => {
            tile.pos.x -= moveAmount
        })

        const firstTile = this.tileActors[0]
        if (firstTile.pos.x <= -this.width / 2 - this.tileWidth * this.extraTileCount) {
            const lastTile = this.tileActors[this.tileActors.length - 1]
            firstTile.pos.x = lastTile.pos.x + this.tileWidth
            this.tileActors.push(this.tileActors.shift())
        }
    }
}

export class TreeObstacle extends Actor {
    constructor(x, y, speed) {
        super({
            x,
            y,
            width: 120,
            height: 120,
            anchor: new Vector(0.5, 1),
            collisionType: CollisionType.Passive
        })
        this.speed = speed
    }

    onInitialize() {
        this.body.useGravity = false
        this.body.collisionType = CollisionType.Passive

        const trunk = new Rectangle({
            width: 26,
            height: 80,
            color: Color.fromRGB(92, 61, 28)
        })
        const leaves = new Circle({
            radius: 38,
            color: Color.fromRGB(22, 95, 34)
        })

        this.graphics.use(
            new GraphicsGroup({
                members: [
                    { graphic: trunk, offset: new Vector(0, 20) },
                    { graphic: leaves, offset: new Vector(0, -34) }
                ]
            })
        )
    }

    onPreUpdate(engine, elapsed) {
        this.pos.x -= this.speed * (elapsed / 1000)
        if (this.pos.x < -120) {
            this.kill()
        }
    }
}

export class SpiritOrb extends Actor {
    constructor(x, y, speed) {
        super({
            x,
            y,
            width: 28,
            height: 28,
            anchor: new Vector(0.5, 0.5),
            collisionType: CollisionType.Passive
        })
        this.speed = speed
    }

    onInitialize() {
        this.body.useGravity = false
        this.body.collisionType = CollisionType.Passive
        this.graphics.use(
            new Circle({
                radius: 14,
                color: Color.fromRGB(160, 255, 255),
                opacity: 0.95
            })
        )
    }

    onPreUpdate(engine, elapsed) {
        this.pos.x -= this.speed * (elapsed / 1000)
        if (this.pos.x < -40) {
            this.kill()
        }
    }
}
