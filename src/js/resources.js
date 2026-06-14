import { ImageSource, Loader } from 'excalibur'

import BackgroundImg from '../assets/JungleAssets/Backgrounds/Background.png'
import TilesImg from '../assets/JungleAssets/Tiles/Tiles.png'
import SlimeSheet from '../assets/JungleAssets/SlimeSheet.png'

const Resources = {
    Background: new ImageSource(BackgroundImg),
    Tiles: new ImageSource(TilesImg),
    SlimeSheet: new ImageSource(SlimeSheet)
}

const ResourceLoader = new Loader(Object.values(Resources))

export { Resources, ResourceLoader }