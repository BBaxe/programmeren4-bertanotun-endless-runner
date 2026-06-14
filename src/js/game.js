import '../css/style.css'
import { Engine, DisplayMode, ScrollPreventionMode, Vector } from 'excalibur'
import { Resources, ResourceLoader } from './resources.js'
import { TitleScene } from './titleScene.js'
import { ForestScene } from './forestScene.js'
import { GameOverScene } from './gameOverScene.js'

export class Game extends Engine {
    constructor() {
        super({
            width: 1280,
            height: 720,
            maxFps: 60,
            displayMode: DisplayMode.FitScreen,
            grabWindowFocus: true,
            scrollPreventionMode: ScrollPreventionMode.Canvas,
            physics: {
                enabled: true,
                gravity: new Vector(0, 1400)
            }
        })

        this.addScene('title', new TitleScene())
        this.addScene('forest', new ForestScene())
        this.addScene('gameover', new GameOverScene())

        this.start(ResourceLoader).then(() => this.goToScene('title'))
    }
}

new Game()

