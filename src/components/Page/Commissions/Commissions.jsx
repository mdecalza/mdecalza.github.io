/* Matthew DeCalzadilla 2026 */

import Header from '/src/components/Header/Header';
import Plaque from '/src/components/Plaque/Plaque';
import Service from '/src/components/Page/Commissions/Service';
import Socials from '/src/components/Socials/Socials';

import graphiteDrawingImage from '/src/assets/art/stefania.jpg';
import openClosedSign from '/src/assets/commissions/open-sign.png';
import paintingImage from '/src/assets/art/the-kuzc.jpg';
import pixelArtCharacterImage from '/src/assets/art/int3-title-character.png';
import pixelArtSceneImage from '/src/assets/art/second-mix-titlepic2-PALLARGE.png';
import sketchImage from '/src/assets/art/second-mix-title-sketch-cropped.jpg';

export default function Commissions() {
    const socialsList = [
        'gmail',
        'tiktok',
        'art-instagram',
    ];

    return(
        <div
        className='container-sm fadeIn'>
            <Socials
            socialsList={ socialsList } />
            <div
            style={{ height: '0px' }}>
                <img
                src={ openClosedSign }
                className='position-relative'
                style={{
                    top: 'clamp(4.5vh, 60px, 8vw)',
                    width: '12.5%',
                    imageRendering: 'pixelated',
                }} />
            </div>
            <Header
            title='Commissions' />
            <Plaque
            contents={<>
                <Service
                title='Sketch'
                price={ 20 }
                discountMultiplier={ 0.5 }
                imageSource={ sketchImage } />
                <Service
                title='Pixel Art Character'
                price={ 35 }
                discountMultiplier={ 0.5 }
                imageSource={ pixelArtCharacterImage }
                centerImage={ true }
                border={ false } />
                <Service
                title='Pixel Art Scene'
                price={ 50 }
                discountMultiplier={ 0.5 }
                imageSource={ pixelArtSceneImage } />
                <Service
                title='Graphite Drawing'
                price={ 50 }
                discountMultiplier={ 0.5 }
                imageSource={ graphiteDrawingImage } />
                <Service
                title='Acrylic Painting'
                price={ 80 }
                discountMultiplier={ 0.75 }
                imageSource={ paintingImage } />
            </>} />
            <Socials
            socialsList={ socialsList } />
        </div>
    );
}