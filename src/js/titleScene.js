import { Scene, Color, Label, Vector, Font, Keys } from 'excalibur'

export class TitleScene extends Scene {
    onInitialize() {
        this.backgroundColor = Color.fromRGB(10, 14, 30)

        const title = new Label({
            x: 640,
            y: 220,
            text: 'Forest Runner',
            color: Color.fromRGB(180, 255, 210),
            font: new Font({ size: 52, family: 'monospace' }),
            pos: new Vector(640, 220)
        })

        const subtitle = new Label({
            x: 640,
            y: 300,
            text: 'Klik op Start om te beginnen',
            color: Color.fromRGB(200, 250, 230),
            font: new Font({ size: 28, family: 'monospace' })
        })

        const controls = new Label({
            x: 640,
            y: 360,
            text: 'Spatie / omhoog = springen',
            color: Color.fromRGB(160, 230, 210),
            font: new Font({ size: 22, family: 'monospace' })
        })

        this.add(title)
        this.add(subtitle)
        this.add(controls)
    }

    onActivate() {
        const startButton = document.getElementById('start-button')
        if (startButton) {
            startButton.textContent = 'Start'
            startButton.hidden = false
            this.startHandler = () => this.engine.goToScene('forest')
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
            this.engine.goToScene('forest')
        }
    }
}
