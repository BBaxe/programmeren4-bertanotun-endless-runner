import { Scene, Color, Label, Font, Keys } from 'excalibur'

export class GameOverScene extends Scene {
    onInitialize() {
        this.backgroundColor = Color.fromRGB(5, 10, 24)

        this.title = new Label({
            x: 640,
            y: 240,
            text: 'Game Over',
            color: Color.fromRGB(240, 140, 190),
            font: new Font({ size: 52, family: 'monospace' })
        })

        this.scoreLabel = new Label({
            x: 640,
            y: 330,
            text: 'Score: 0',
            color: Color.fromRGB(200, 255, 220),
            font: new Font({ size: 28, family: 'monospace' })
        })

        this.bestLabel = new Label({
            x: 640,
            y: 380,
            text: 'Beste score: 0',
            color: Color.fromRGB(180, 230, 210),
            font: new Font({ size: 24, family: 'monospace' })
        })

        this.instruction = new Label({
            x: 640,
            y: 440,
            text: 'Druk op start of spatie om terug te gaan',
            color: Color.fromRGB(180, 220, 230),
            font: new Font({ size: 22, family: 'monospace' })
        })

        this.add(this.title)
        this.add(this.scoreLabel)
        this.add(this.bestLabel)
        this.add(this.instruction)
    }

    onActivate(context) {
        const score = context?.data?.score ?? 0
        const bestScore = context?.data?.bestScore ?? parseInt(localStorage.getItem('forest-highscore') ?? '0', 10)

        this.scoreLabel.text = `Score: ${score}`
        this.bestLabel.text = `Beste score: ${bestScore}`

        const startButton = document.getElementById('start-button')
        if (startButton) {
            startButton.textContent = 'Opnieuw spelen'
            startButton.hidden = false
            this.startHandler = () => this.engine.goToScene('title')
            startButton.addEventListener('click', this.startHandler)
        }
    }

    onDeactivate() {
        const startButton = document.getElementById('start-button')
        if (startButton) {
            startButton.hidden = true
            startButton.removeEventListener('click', this.startHandler)
        }
    }

    onPostUpdate(engine) {
        if (engine.input.keyboard.wasPressed(Keys.Space) || engine.input.keyboard.wasPressed(Keys.Enter)) {
            this.engine.goToScene('title')
        }
    }
}
