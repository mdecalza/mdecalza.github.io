/* Matthew DeCalzadilla 2024—2025 */

import { createElement } from 'react';

/* components */
import MusicRelease from '/src/components/Page/Music/MusicRelease';
import IconButton from '/src/components/IconButton/IconButton';
import Scroller from '/src/components/Scroller/Scroller';
import Socials from '/src/components/Socials/Socials';
import TileDisplay from '/src/components/TileDisplay/TileDisplay';

/* assets */
/* album covers */
import strangestWaysCover from '/src/assets/music/strangest-ways.jpg';
import priibyuCover from '/src/assets/music/0.png';
import deibyuCover from '/src/assets/music/1.png';
import burningMyTimeCover from '/src/assets/music/2.png';
import lucidCover from '/src/assets/art/lucid.jpg';
import earlyOdditiesCover from '/src/assets/music/oddities.jpg';
import midnightMoviesCover from '/src/assets/art/midnight-movies.jpg';
import sontoIVcover from '/src/assets/music/4.png';
import theFreewayCover from '/src/assets/music/5.png'
import sundayMorningTVCover from '/src/assets/music/tv.png';
import sontoOlegioCover from '/src/assets/art/olegio.png';
import whopperCover from '/src/assets/art/whopper-big.png';
import ostJam7cover from '/src/assets/music/ostjam7.png';
import narlyYmorioCover from '/src/assets/art/narlyYmorio-cover.png';
import travelogueCover from '/src/assets/music/7.png';
import sketchinCover from '/src/assets/music/8.png';
import loveOfSoundCover from '/src/assets/music/9.png';
import soColdCover from '/src/assets/music/socold.jpg';
import headspaceCover from '/src/assets/music/10.jpg';
import meteorShowerCover from '/src/assets/music/meteorshower.png';
import laminarFlowCover from '/src/assets/art/laminar-flow.png';

/* link icons */
import appleMusicIcon from '/src/assets/socials/apple-music-icon.svg';
import youTubeIcon from '/src/assets/socials/yt-icon.png';
import bandcampIcon from '/src/assets/socials/bandcamp-icon.png';
import soundCloudIcon from '/src/assets/socials/soundcloud-icon.png';
import driveIcon from '/src/assets/socials/drive-icon.png';
import pictureIcon from '/src/assets/icons/picture-icon.svg';

/* graphics */
import sontomorioLogo from '/src/assets/art/sonto-logo-text-large-glow.png';

export default function Music() {
    const socialsList = [
        'bandcamp',
        'tiktok',
        'music-youtube',
        'apple-music',
        'soundcloud',
        'music-instagram',
        'twitter',
    ];

    const latestRelease = [
        createElement(MusicRelease, {
            title: 'Headspace',
            type: 'Album',
            releaseDate: 'November 28, 2026',
            description: 'Trippy, bombastic music with mature production, representing a new era of Sontomorio.',
            genre: 'ambient, psychedelic, electronic',
            coverImageSrc: headspaceCover,
            links: [
                createElement(IconButton, {
                    href: 'https://sontomorio.bandcamp.com/album/headspace',
                    iconSrc: bandcampIcon,
                    text: 'Bandcamp',
                }),
                createElement(IconButton, {
                    href: 'https://music.apple.com/us/album/headspace/6841334013',
                    iconSrc: appleMusicIcon,
                    text: 'Apple Music',
                }),
                createElement(IconButton, {
                    href: 'https://music.youtube.com/playlist?list=OLAK5uy_nvGCLind0Wkq-QcdeA1X3FY63VWE-5QpM',
                    iconSrc: youTubeIcon,
                    text: 'YouTube Music',
                }),
                createElement(IconButton, {
                    href: 'https://drive.google.com/drive/folders/12vSd71diMGNA6ij48X8bR2MnPD15C4Bi?usp=drive_link',
                    iconSrc: driveIcon,
                    text: 'Google Drive',
                }),
            ],
        }),
    ];

    const MajorReleases = [
        createElement(MusicRelease, {
            title: 'The Love of Sound',
            type: 'Beat Tape',
            releaseDate: 'October 4, 2025',
            description: '40 minutes of chill chops and funky breaks.',
            genre: 'hip-hop, old-school, chillout',
            coverImageSrc: loveOfSoundCover,
            links: [
                createElement(IconButton, {
                    href: 'https://youtu.be/B2INvU-pBfk',
                    iconSrc: youTubeIcon,
                    text: 'YouTube',
                }),
                createElement(IconButton, {
                    href: 'https://drive.google.com/drive/folders/1tNXJAQkCmkR0AX96nRNmz5Oph2YtKRMX?usp=drive_link',
                    iconSrc: driveIcon,
                    text: 'Google Drive',
                }),
                createElement(IconButton, {
                    href: 'https://www.pexels.com/photo/a-man-sitting-on-the-table-beside-the-oscilloscope-7858254/',
                    iconSrc: pictureIcon,
                    text: 'Cover based on a photo by cottonbro studio',
                }),
            ],
        }),
        createElement(MusicRelease, {
            title: 'Travelogue',
            type: 'Album',
            releaseDate: 'June 17, 2025',
            description: 'Busy soundscapes, funky beats, and strange electronic noises. A globetrotting voyage in 44 minutes.',
            genre: 'downtempo, hip-hop, chillout',
            coverImageSrc: travelogueCover,
            links: [
                createElement(IconButton, {
                    href: 'https://sontomorio.bandcamp.com/album/travelogue',
                    iconSrc: bandcampIcon,
                    text: 'Bandcamp',
                }),
                createElement(IconButton, {
                    href: 'https://music.apple.com/us/album/travelogue/1821441225',
                    iconSrc: appleMusicIcon,
                    text: 'Apple Music',
                }),
                createElement(IconButton, {
                    href: 'https://music.youtube.com/playlist?list=OLAK5uy_maqEULkRZT6NepowCIXMWmSp6AUOqKt8U',
                    iconSrc: youTubeIcon,
                    text: 'YouTube Music',
                }),
                createElement(IconButton, {
                    href: 'https://drive.google.com/drive/folders/1juW1kSDGDC0Z0_Hvfo9DAv08kk_17sn7?usp=drive_link',
                    iconSrc: driveIcon,
                    text: 'Google Drive',
                }),
            ],
        }),
        createElement(MusicRelease, {
            title: 'THE NARLY Y MORIO LP',
            subtitle: '(with Aspen "Shreds" Abrahamson)',
            type: 'Demo',
            releaseDate: 'February 3, 2025 (April 4, 2023 demo)',
            description: 'An ambitious, experimental collaboration with "Shreds". We each did a fair bit of the work. It was about 85% done before dropped.',
            genre: 'psychedelic, hip-hop, rock',
            coverImageSrc: narlyYmorioCover,
            links: [
                createElement(IconButton, {
                    href: 'https://youtu.be/X_gEyzTSx6c',
                    iconSrc: youTubeIcon,
                    text: 'YouTube',
                }),
                createElement(IconButton, {
                    href: 'https://drive.google.com/drive/folders/1jbhTOGaM88TdXXckxTzOaHZDSwWD0P4I?usp=drive_link',
                    iconSrc: driveIcon,
                    text: 'Google Drive',
                }),
            ],
        }),
        createElement(MusicRelease, {
            title: 'Sonto\'olegio',
            type: 'Beat Tape',
            releaseDate: 'December 31, 2022',
            description: 'A dark mix of original tunes among diverse beats, samples, and soundscapes.',
            genre: 'downtempo, hip-hop, psychedelic',
            coverImageSrc: sontoOlegioCover,
            links: [
                createElement(IconButton, {
                    href: 'https://youtu.be/fJ5Bcy_MBqE',
                    iconSrc: youTubeIcon,
                    text: 'YouTube',
                }),
                createElement(IconButton, {
                    href: 'https://on.soundcloud.com/BRLA6pzIAymSxQgo1T',
                    iconSrc: soundCloudIcon,
                    text: 'SoundCloud',
                }),
                createElement(IconButton, {
                    href: 'https://drive.google.com/drive/folders/1p9yjCBnb4VWZBRVAPafXJ_huTB8wEZT0?usp=drive_link',
                    iconSrc: driveIcon,
                    text: 'Google Drive',
                }),
            ],
        }),
        createElement(MusicRelease, {
            title: 'The Freeway',
            type: 'Beat Tape',
            releaseDate: 'February 27, 2021',
            description: 'An assorted mix of driving-inspired loops and breakbeats.',
            genre: 'hip-hop, boombap, lofi',
            coverImageSrc: theFreewayCover,
            links: [
                createElement(IconButton, {
                    href: 'https://youtu.be/2FK6yWV96O8',
                    iconSrc: youTubeIcon,
                    text: 'YouTube',
                }),
                createElement(IconButton, {
                    href: 'https://on.soundcloud.com/fcRWcV5hx8FGWhUNUy',
                    iconSrc: soundCloudIcon,
                    text: 'SoundCloud',
                }),
                createElement(IconButton, {
                    href: 'https://drive.google.com/drive/folders/1iNLk9azgMzhwchvHASkw04WgqMFkMitG?usp=drive_link',
                    iconSrc: driveIcon,
                    text: 'Google Drive',
                }),
            ],
        }),
        createElement(MusicRelease, {
            title: 'Sonto IV',
            type: 'EP',
            releaseDate: 'April 22, 2020',
            description: 'Bold and brash, this EP drives oddball loops through high levels of distortion underneath esoteric lyrics.',
            genre: 'hip-hop/rap, noise, psychedelic',
            coverImageSrc: sontoIVcover,
            links: [
                createElement(IconButton, {
                    href: 'https://youtu.be/Z7dY-NgBeVo',
                    iconSrc: youTubeIcon,
                    text: 'YouTube',
                }),
                createElement(IconButton, {
                    href: 'https://on.soundcloud.com/g0locbgnJikUhASmJL',
                    iconSrc: soundCloudIcon,
                    text: 'SoundCloud',
                }),
                createElement(IconButton, {
                    href: 'https://drive.google.com/drive/folders/1x_JNF6_OkpEBF24NxYK3fvfQlT58HWLe?usp=drive_link',
                    iconSrc: driveIcon,
                    text: 'Google Drive',
                }),
            ],
        }),
        createElement(MusicRelease, {
            title: 'Midnight Movies',
            type: 'Beat Tape',
            releaseDate: 'December 20, 2019',
            description: 'A picturesque journey told through patchwork samples and idiosyncratic beats woven together into soundscapes. A descent into dreams inspired by a bygone time.',
            genre: 'hip-hop, downtempo, ambient',
            coverImageSrc: midnightMoviesCover,
            links: [
                createElement(IconButton, {
                    href: 'https://youtu.be/cs69xVqK1lo',
                    iconSrc: youTubeIcon,
                    text: 'YouTube',
                }),
                createElement(IconButton, {
                    href: 'https://on.soundcloud.com/Bw0Ba44a56ddZwiDTI',
                    iconSrc: soundCloudIcon,
                    text: 'SoundCloud',
                }),
                createElement(IconButton, {
                    href: 'https://drive.google.com/drive/folders/1VvXc4bTkkskv_a2rkCsYgKgjwFjwfs_d?usp=drive_link',
                    iconSrc: driveIcon,
                    text: 'Google Drive',
                }),
            ],
        }),
        createElement(MusicRelease, {
            title: 'Burning My Time Building My Mind',
            explicit: true,
            type: 'EP',
            releaseDate: 'April 23, 2019',
            description: 'An ethereal mix of reverbed beats, spacey melodies, and bombastic rap verses.',
            genre: 'hip-hop/rap, lofi, chillout',
            coverImageSrc: burningMyTimeCover,
            links: [
                createElement(IconButton, {
                    href: 'https://sontomorio.bandcamp.com/album/burning-my-time-building-my-mind',
                    iconSrc: bandcampIcon,
                    text: 'Bandcamp',
                }),
                createElement(IconButton, {
                    href: 'https://music.apple.com/us/album/burning-my-time-building-my-mind-ep/1774373578',
                    iconSrc: appleMusicIcon,
                    text: 'Apple Music',
                }),
                createElement(IconButton, {
                    href: 'https://youtu.be/ziNXngLa_zE',
                    iconSrc: youTubeIcon,
                    text: 'YouTube'
                }),
                createElement(IconButton, {
                    href: 'https://on.soundcloud.com/cFot2VcFXXtsITGREX',
                    iconSrc: soundCloudIcon,
                    text: 'SoundCloud'
                }),
                createElement(IconButton, {
                    href: 'https://drive.google.com/drive/folders/1Kcjn8uKhtq2YGzN7JWaAwgS4nn8N6CWJ?usp=drive_link',
                    iconSrc: driveIcon,
                    text: 'Google Drive',
                }),
            ],
        }),
        createElement(MusicRelease, {
            title: 'Deibyu',
            explicit: true,
            type: 'Mixtape',
            releaseDate: 'January 23, 2019',
            description: 'My first published album, featuring many collaborators. A dense and distorted evolution of the Priibyu mixtape. Part of a double LP package with Priibyu.',
            genre: 'hip-hop/rap, downtempo, psychedelic',
            coverImageSrc: deibyuCover,
        }),
    ];

    const MinorReleases = [
        createElement(MusicRelease, {
            title: 'Laminar Flow',
            type: 'Single',
            releaseDate: 'November 26, 2026',
            description: 'A rockin\' jam with a cool breakdown.',
            genre: 'rock, psychedelic, alternative',
            coverImageSrc: laminarFlowCover,
            links: [
                createElement(IconButton, {
                    href: 'https://sontomorio.bandcamp.com/track/laminar-flow',
                    iconSrc: bandcampIcon,
                    text: 'Bandcamp',
                }),
                createElement(IconButton, {
                    href: 'https://music.apple.com/us/song/laminar-flow/6839848632',
                    iconSrc: appleMusicIcon,
                    text: 'Apple Music',
                }),
                createElement(IconButton, {
                    href: 'https://music.youtube.com/playlist?list=OLAK5uy_mkY9KSxiKCFbj_WKl2qHg8Rn-R7zIhwas',
                    iconSrc: youTubeIcon,
                    text: 'YouTube Music',
                }),
                createElement(IconButton, {
                    href: 'https://drive.google.com/file/d/1FExI4RMsbpGAtMcGKgRBGShiBUX2Jh9W/view?usp=drive_link',
                    iconSrc: driveIcon,
                    text: 'Google Drive',
                }),
            ],
        }),
        createElement(MusicRelease, {
            title: 'Star Storm (Meteor Shower)',
            type: 'Single',
            releaseDate: 'August 8, 2026',
            description: 'I know you\'re still out there, lost in the stars...',
            genre: 'psychedelic, ambient, electronic',
            coverImageSrc: meteorShowerCover,
            links: [
                createElement(IconButton, {
                    href: 'https://sontomorio.bandcamp.com/track/star-storm-single-version',
                    iconSrc: bandcampIcon,
                    text: 'Bandcamp',
                }),
                createElement(IconButton, {
                    href: 'https://music.apple.com/us/song/star-storm/6799835321',
                    iconSrc: appleMusicIcon,
                    text: 'Apple Music',
                }),
                createElement(IconButton, {
                    href: 'https://music.youtube.com/playlist?list=OLAK5uy_lArn-2kq7PyK4cz6VE4UaRBOr1JDoiMR0',
                    iconSrc: youTubeIcon,
                    text: 'YouTube Music',
                }),
                createElement(IconButton, {
                    href: 'https://drive.google.com/file/d/1LfG1TloLP0ZVko4_1QnCwYmhMoscxr9d/view?usp=drive_link',
                    iconSrc: driveIcon,
                    text: 'Google Drive',
                }),
            ],
        }),
        createElement(MusicRelease, {
            title: 'So Cold (I Want My Heart Back)',
            type: 'Single',
            releaseDate: 'May 21, 2026',
            description: 'For when you feel like you\'re just one wave short of a shipwreck...',
            genre: 'psychedelic, electronic, hip-hop',
            coverImageSrc: soColdCover,
            links: [
                createElement(IconButton, {
                    href: 'https://sontomorio.bandcamp.com/track/so-cold-single-version',
                    iconSrc: bandcampIcon,
                    text: 'Bandcamp',
                }),
                createElement(IconButton, {
                    href: 'https://music.apple.com/us/song/so-cold/6777270504',
                    iconSrc: appleMusicIcon,
                    text: 'Apple Music',
                }),
                createElement(IconButton, {
                    href: 'https://music.youtube.com/watch?v=tKV7e-FxYnM',
                    iconSrc: youTubeIcon,
                    text: 'YouTube Music',
                }),
                createElement(IconButton, {
                    href: 'https://drive.google.com/file/d/1fQRbZazTMpcuvNa6z_GPaNRC7dUf6nT4/view?usp=drive_link',
                    iconSrc: driveIcon,
                    text: 'Google Drive',
                }),
            ],
        }),
        createElement(MusicRelease, {
            title: 'Sketchin\'',
            type: 'EP',
            releaseDate: 'September 11, 2025',
            description: 'A quick mix of six boombap beats for ears to feast.',
            genre: 'hip-hop, boombap, old-school',
            coverImageSrc: sketchinCover,
            links: [
                createElement(IconButton, {
                    href: 'https://youtu.be/jLf3ZbvQYDk',
                    iconSrc: youTubeIcon,
                    text: 'YouTube',
                }),
                createElement(IconButton, {
                    href: 'https://drive.google.com/drive/folders/1yzSIYLuEfPL2B7ZGtrDr5EICLncX3jHN?usp=sharing',
                    iconSrc: driveIcon,
                    text: 'Google Drive',
                }),
            ],
        }),
        createElement(MusicRelease, {
            title: 'Tropical New World',
            type: 'Soundtrack',
            releaseDate: 'July 21, 2024',
            description: 'Light and loose bits of music composed for OST Jam 7 on itch.io.',
            genre: 'chillout, world, hip-hop',
            coverImageSrc: ostJam7cover,
            links: [
                createElement(IconButton, {
                    href: 'https://sontomorio.bandcamp.com/album/tropical-new-world',
                    iconSrc: bandcampIcon,
                    text: 'Bandcamp',
                }),
                createElement(IconButton, {
                    href: 'https://music.apple.com/us/album/tropical-new-world-ep/1818972447',
                    iconSrc: appleMusicIcon,
                    text: 'Apple Music',
                }),
                createElement(IconButton, {
                    href: 'https://music.youtube.com/playlist?list=OLAK5uy_mYkJeB0jAG7X5aj8ZW1hzaAZ33gDKPNVc',
                    iconSrc: youTubeIcon,
                    text: 'YouTube Music',
                }),
                createElement(IconButton, {
                    href: 'https://on.soundcloud.com/p4gcZbGBaHSd4lDxKV',
                    iconSrc: soundCloudIcon,
                    text: 'SoundCloud',
                }),
                createElement(IconButton, {
                    href: 'https://drive.google.com/drive/folders/1U26QF2IP7L7Yw2nIuHvEnfzQ9yEy1dBC?usp=drive_link',
                    iconSrc: driveIcon,
                    text: 'Google Drive',
                }),
                createElement(IconButton, {
                    href: 'https://www.pexels.com/photo/silhouette-of-mountains-during-sunset-10394187/',
                    iconSrc: pictureIcon,
                    text: 'Cover photo by Shaheem Sjp',
                }),
            ],
        }),
        createElement(MusicRelease, {
            title: 'Sunset Whopper',
            type: 'Soundtrack',
            releaseDate: 'November 27, 2023',
            description: 'High-energy DnB mix filled with distorted breaks, looping effects, varied samples, and lots of noisy synthesizers. Originally the soundtrack to Sunset Whopper, a video game for university.',
            genre: 'techno, noise, drum and bass',
            coverImageSrc: whopperCover,
            links: [
                createElement(IconButton, {
                    href: 'https://youtu.be/LYAIzBTEQVc',
                    iconSrc: youTubeIcon,
                    text: 'YouTube',
                }),
                createElement(IconButton, {
                    href: 'https://on.soundcloud.com/6z83emN86Hvyl20Siu',
                    iconSrc: soundCloudIcon,
                    text: 'SoundCloud',
                }),
                createElement(IconButton, {
                    href: 'https://drive.google.com/file/d/1Z2YM6gK1McS9DBy5eGKQYJu-ZSqqRtzH/view?usp=drive_link',
                    iconSrc: driveIcon,
                    text: 'Google Drive',
                }),
            ],
        }),
        createElement(MusicRelease, {
            title: 'Sunday Morning TV',
            explicit: true,
            type: 'Compilation',
            releaseDate: 'October 19, 2021',
            description: 'Combines two tracks from Midnight Movies with three previously unreleased original tracks. A compilation of music from The Freeway and prior that is suitable for streaming.',
            genre: 'downtempo, hip-hop/rap, ambient',
            coverImageSrc: sundayMorningTVCover,
            links: [
                createElement(IconButton, {
                    href: 'https://sontomorio.bandcamp.com/album/sunday-morning-tv',
                    iconSrc: bandcampIcon,
                    text: 'Bandcamp',
                }),
                createElement(IconButton, {
                    href: 'https://music.apple.com/us/album/sunday-morning-tv-ep/1591252601',
                    iconSrc: appleMusicIcon,
                    text: 'Apple Music',
                }),
                createElement(IconButton, {
                    href: 'https://music.youtube.com/playlist?list=OLAK5uy_nHoFzba7KlS4EIAY4wU9SoJd1X154npe4',
                    iconSrc: youTubeIcon,
                    text: 'YouTube Music'
                }),
            ],
        }),
        createElement(MusicRelease, {
            title: 'Early Oddities',
            explicit: true,
            type: 'Compilation',
            releaseDate: 'December 13, 2019',
            description: 'A collection of odds and ends from the era between Deibyu and Midnight Movies.',
            genre: 'r&b, bedroom pop, downtempo',
            coverImageSrc: earlyOdditiesCover,
        }),
        createElement(MusicRelease, {
            title: 'Lucid Dreaming',
            type: 'Single',
            releaseDate: 'September 29, 2019',
            description: 'Ne expergisci possit.',
            genre: 'hip-hop, trap, electronic',
            coverImageSrc: lucidCover,
            links: [
                createElement(IconButton, {
                    href: 'https://youtu.be/zEsdQEW04do',
                    iconSrc: youTubeIcon,
                    text: 'YouTube',
                }),
                createElement(IconButton, {
                    href: 'https://on.soundcloud.com/JPl4aT337ePdZZIspT',
                    iconSrc: soundCloudIcon,
                    text: 'SoundCloud',
                }),
                createElement(IconButton, {
                    href: 'https://drive.google.com/file/d/1Lc4I9aZlM-u2J6QCqa3pCMvxo273q8JU/view?usp=drive_link',
                    iconSrc: driveIcon,
                    text: 'Google Drive',
                }),
            ],
        }),
        createElement(MusicRelease, {
            title: 'strangest ways',
            subtitle: '(feat. Jay Ashr)',
            explicit: true,
            type: 'Single',
            releaseDate: 'September 22, 2018',
            description: 'My first single, based on my first beat produced as Sontomorio.',
            genre: 'R&B, lofi, alternative',
            coverImageSrc: strangestWaysCover,
            links: [
                createElement(IconButton, {
                    href: 'https://sontomorio.bandcamp.com/track/strangest-ways-feat-jay-ashr-3',
                    iconSrc: bandcampIcon,
                    text: 'Bandcamp',
                }),
                createElement(IconButton, {
                    href: 'https://music.apple.com/us/album/strangest-ways-feat-jay-ashr-single/1460746146',
                    iconSrc: appleMusicIcon,
                    text: 'Apple Music',
                }),
                createElement(IconButton, {
                    href: 'https://music.youtube.com/playlist?list=OLAK5uy_mrhP03IKnfQcirSfLvmBJHy0ZzczKX2lU',
                    iconSrc: youTubeIcon,
                    text: 'YouTube Music'
                }),
                createElement(IconButton, {
                    href: 'https://on.soundcloud.com/E6foveubsrCAb5zkHX',
                    iconSrc: soundCloudIcon,
                    text: 'SoundCloud'
                }),
                createElement(IconButton, {
                    href: 'https://drive.google.com/file/d/1QdptWAHx47SHnGWFzSMGxLiJZ-yVL3ml/view?usp=drive_link',
                    iconSrc: driveIcon,
                    text: 'Google Drive',
                }),
            ],
        }),
        createElement(MusicRelease, {
            title: 'Priibyu',
            explicit: true,
            type: 'Demo',
            releaseDate: 'February 3, 2025 (August 3, 2018 demo)',
            description: 'Demo of the Deibyu mixtape. A bright, loose string of eclectic outsider music.',
            genre: 'hip-hop/rap, downtempo, psychedelic',
            coverImageSrc: priibyuCover,
        }),
    ];

    return (
        <>
        <div
        className='fadeIn container-xxl'>
            <img
            src={ sontomorioLogo }
            className='w-75 mt-4 mb-4' />
            <Socials
            socialsList={ socialsList } />
        </div>
        <TileDisplay
        title='Latest Release'
        elements={ latestRelease }
        scrollerID={ 0 } />
        <Scroller
        title='Major Releases'
        elements={ MajorReleases }
        scrollerID={ 2 } />
        <Scroller
        title='Minor Releases'
        elements={ MinorReleases }
        scrollerID={ 3 } />
        <Socials
        socialsList={ socialsList } />
        </>
    );
}