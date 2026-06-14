import { Scene, Color, Label, Vector, Font, Actor } from 'excalibur'
import { Player } from './player.js'
import { Ground, TreeObstacle, SpiritOrb } from './obstacles.js'
import { Resources } from './resources.js'

export class ForestScene extends Scene {
    constructor() {
        super()
        this.levelName = 'Forest of Spirits'
        this.themeColor = Color.fromRGB(12, 18, 35)
        this.scrollSpeed = 320
        this.backgroundSpeed = 0.2
        this.spawnRate = 1600
        this.score = 0
        this.spawnTimer = 0
        this.orbTimer = 0
        this.backgroundActors = []
    }

    onInitialize(engine) {
        this.backgroundColor = this.themeColor

        this.backgroundActors = this.createParallaxLayer(
            Resources.Background,
            -100,
            1,
            this.backgroundSpeed,
            engine
        )
        this.backgroundActors.forEach((actor) => this.add(actor))

        this.player = new Player(200, 640)
        this.add(this.player)

        this.ground = new Ground(640, 680, 1280, 80)
        this.add(this.ground)

        this.scoreLabel = new Label({
            x: 30,
            y: 30,
            text: 'Score: 0',
            color: Color.White,
            font: new Font({ size: 26, family: 'monospace' })
        })
        this.highScoreLabel = new Label({
            x: 30,
            y: 60,
            text: 'Highscore: 0',
            color: Color.fromRGB(140, 255, 210),
            font: new Font({ size: 20, family: 'monospace' })
        })
        this.levelLabel = new Label({
            x: 1100,
            y: 30,
            text: this.levelName,
            color: Color.fromRGB(140, 255, 210),
            font: new Font({ size: 24, family: 'monospace' })
        })
        this.controlLabel = new Label({
            x: 640,
            y: 30,
            text: 'Spatie / omhoog = springen',
            color: Color.fromRGB(180, 230, 210),
            font: new Font({ size: 20, family: 'monospace' })
        })
        this.add(this.scoreLabel)
        this.add(this.highScoreLabel)
        this.add(this.levelLabel)
        this.add(this.controlLabel)

        this.player.on('collisionstart', (event) => this.handlePlayerCollision(event))
    }

    createParallaxLayer(resource, z, opacity, speed, engine) {
        const sprite = resource.toSprite()
        sprite.scale = new Vector(
            engine.drawWidth / sprite.width,
            engine.drawHeight / sprite.height
        )

        const first = new Actor({
            x: engine.drawWidth / 2,
            y: engine.drawHeight / 2,
            width: engine.drawWidth,
            height: engine.drawHeight,
            z,
            opacity
        })
        first.graphics.use(sprite)

        const second = new Actor({
            x: engine.drawWidth / 2 + engine.drawWidth,
            y: engine.drawHeight / 2,
            width: engine.drawWidth,
            height: engine.drawHeight,
            z,
            opacity
        })
        second.graphics.use(sprite)

        return [first, second].map((actor) => {
            actor.parallaxSpeed = speed
            return actor
        })
    }

    onActivate(context) {
        this.score = context?.data?.score ?? 0
        this.highScore = parseInt(localStorage.getItem('forest-highscore') ?? '0', 10)
        this.spawnTimer = 0
        this.orbTimer = 0
        this.updateHud()
    }

    onPreUpdate(engine, elapsed) {
        this.spawnTimer += elapsed
        this.orbTimer += elapsed

        this.updateParallaxLayer(this.backgroundActors, elapsed)

        if (this.spawnTimer > this.spawnRate) {
            this.spawnTimer = 0
            this.add(this.createObstacle())
        }

        if (this.orbTimer > 1400) {
            this.orbTimer = 0
            this.add(this.createSpirit())
        }
    }

    updateParallaxLayer(actors, elapsed) {
        actors.forEach((actor) => {
            actor.x -= this.scrollSpeed * actor.parallaxSpeed * (elapsed / 1000)
            if (actor.x <= -actor.width / 2) {
                actor.x += actor.width * 2
            }
        })
    }

    createObstacle() {
        return new TreeObstacle(1380, 680, this.scrollSpeed)
    }

    createSpirit() {
        const y = 360 + Math.random() * 200
        return new SpiritOrb(1380, y, this.scrollSpeed)
    }

    handlePlayerCollision(event) {
        const other = event.other.owner
        if (other instanceof TreeObstacle) {
            this.endGame()
        } else if (other instanceof SpiritOrb) {
            other.kill()
            this.score += 1
            this.updateHud()
        }
    }

    endGame() {
        const currentHighScore = this.highScore ?? 0
        const isNewRecord = this.score > currentHighScore
        const bestScore = isNewRecord ? this.score : currentHighScore

        if (isNewRecord) {
            localStorage.setItem('forest-highscore', String(this.score))
            this.highScore = this.score
        }

        this.engine.goToScene('gameover', {
            score: this.score,
            bestScore,
            isNewRecord
        })
    }

    updateHud() {
        this.scoreLabel.text = `Score: ${this.score}`
        this.highScoreLabel.text = `Highscore: ${this.highScore}`
        this.levelLabel.text = this.levelName
    }
}

