/* Matthew DeCalzadilla 2024—2025 */

import { createElement } from 'react';

/* components */
import Header from '/src/components/Header/Header';
import IconButton from '/src/components/IconButton/IconButton';
import Plaque from '/src/components/Plaque/Plaque';
import Scroller from '/src/components/Scroller/Scroller';
import Socials from '/src/components/Socials/Socials';
import UnorderedList from '/src/components/UnorderedList/UnorderedList';
import UnorderedListLink from '/src/components/UnorderedList/UnorderedListLink';
import WadRelease from '/src/components/Page/Wads/WadRelease';

/* assets */
/* doomed resident 2 */
import resident2logo from '/src/assets/wads/resident2/resident2-title.png';
import resident2screenshot1 from '/src/assets/wads/resident2/resident2-p1.png';
import resident2screenshot2 from '/src/assets/wads/resident2/resident2-p2.png';
import resident2screenshot3 from '/src/assets/wads/resident2/resident2-p3.png';
import resident2screenshot4 from '/src/assets/wads/resident2/resident2-p4.png';
import resident2screenshot5 from '/src/assets/wads/resident2/resident2-p5.png';

/* doomed resident */
import residentLogo from '/src/assets/wads/resident/resident-title.png';
import residentScreenshot1 from '/src/assets/wads/resident/resident-p1.png';
import residentScreenshot2 from '/src/assets/wads/resident/resident-p2.png';
import residentScreenshot3 from '/src/assets/wads/resident/resident-p3.png';

/* interception iii */
import interception3logo from '/src/assets/wads/intercep3/intercep3-title.png';
import interception3screenshot1 from '/src/assets/wads/intercep3/intercep3-p1.png';
import interception3screenshot2 from '/src/assets/wads/intercep3/intercep3-p2.png';
import interception3screenshot3 from '/src/assets/wads/intercep3/intercep3-p3.png';
import interception3screenshot4 from '/src/assets/wads/intercep3/intercep3-p4.png';

/* embryo */
import embryoLogo from '/src/assets/wads/embryo/embryo-title.png';
import embryoScreenshot1 from '/src/assets/wads/embryo/embryo-p1.png';
import embryoScreenshot2 from '/src/assets/wads/embryo/embryo-p2.png';

/* atonement */
import atonementLogo from '/src/assets/wads/atone/atone-title.png';
import atonementScreenshot1 from '/src/assets/wads/atone/atone-p1.png';
import atonementScreenshot2 from '/src/assets/wads/atone/atone-p2.png';
import atonementScreenshot3 from '/src/assets/wads/atone/atone-p3.png';
import atonementScreenshot4 from '/src/assets/wads/atone/atone-p4.png';
import atonementScreenshot5 from '/src/assets/wads/atone/atone-p5.png';

/* herschel spaceport */
import herschelLogo from '/src/assets/wads/herschel/herschel-logo.png';
import herschelScreenshot1 from '/src/assets/wads/herschel/herschel-p1.png';
import herschelScreenshot2 from '/src/assets/wads/herschel/herschel-p2.png';
import herschelScreenshot3 from '/src/assets/wads/herschel/herschel-p3.png';

/* hovercab station */
import hovercabLogo from '/src/assets/wads/hovercab/hovercab-logo.png';
import hovercabScreenshot1 from '/src/assets/wads/hovercab/hovercab-p1.png';
import hovercabScreenshot2 from '/src/assets/wads/hovercab/hovercab-p2.png';
import hovercabScreenshot3 from '/src/assets/wads/hovercab/hovercab-p3.png';
import hovercabScreenshot4 from '/src/assets/wads/hovercab/hovercab-p4.png';
import hovercabScreenshot5 from '/src/assets/wads/hovercab/hovercab-p5.png';

/* crud */
import CRUDlogo from '/src/assets/wads/crud/crud-title.png';
import CRUDscreenshot1 from '/src/assets/wads/crud/crud-p1.png';
import CRUDscreenshot2 from '/src/assets/wads/crud/crud-p2.png';
import CRUDscreenshot3 from '/src/assets/wads/crud/crud-p3.png';

/* interception ii */
import interception2logo from '/src/assets/wads/intercep2/intercep2-title.png';
import interception2screenshot1 from '/src/assets/wads/intercep2/intercep2-p1.png';
import interception2screenshot2 from '/src/assets/wads/intercep2/intercep2-p2.png';
import interception2screenshot3 from '/src/assets/wads/intercep2/intercep2-p3.png';

/* interception */
import interceptionLogo from '/src/assets/wads/intercep/intercep-title.png';
import interceptionScreenshot1 from '/src/assets/wads/intercep/intercep-p1.png';
import interceptionScreenshot2 from '/src/assets/wads/intercep/intercep-p2.png';
import interceptionScreenshot3 from '/src/assets/wads/intercep/intercep-p3.png';

/* icons */
import bethesdaIcon from '/src/assets/icons/bethesdanet-icon.png';
import doomWikiIcon from '/src/assets/icons/doomwiki-icon.png';
import doomworldIcon from '/src/assets/icons/doomworld-icon.png';
import driveIcon from '/src/assets/icons/drive-icon.png';
import gitHubIcon from '/src/assets/icons/github-mark.svg';
import itchioIcon from '/src/assets/icons/itchio-textless-black.svg';

export default function Wads() {
    const socialsList = [
        'doomworld',
        'itchio',
        'doom-youtube',
        'doomwiki',
        'github',
        'bethesda',
    ];

    const inProgressWads = [
        createElement(WadRelease, {
            title: 'Interception III',
            role: 'Project Lead, Level Design, Programming, Art (2026)',
            logoSrc: interception3logo,
            screenshotImageSources: [
                interception3screenshot1,
                interception3screenshot2,
                interception3screenshot3,
                interception3screenshot4,
            ],
            directDownloadLink: '/intercep3-0.1.5.zip',
            links: [
                createElement(IconButton, {
                    href: 'https://www.doomworld.com/forum/topic/161313',
                    iconSrc: doomworldIcon,
                    text: 'Doomworld Forums',
                }),
                createElement(IconButton, {
                    href: 'https://github.com/mdecalza/intercep3',
                    iconSrc: gitHubIcon,
                    text: 'GitHub',
                }),
                createElement(IconButton, {
                    href: 'https://docs.google.com/spreadsheets/d/1b7N6qm9oB1azJ9ch4BasvwxOyaQi_Z1toOz9jBJ5o-k/edit?usp=sharing',
                    iconSrc: driveIcon,
                    text: 'Progress Planner',
                }),
            ],
        }),
    ];

    const releasedWads = [
        createElement(WadRelease, {
            title: 'DOOMed Resident 2',
            role: 'Level Design, Programming (2025)',
            logoSrc: resident2logo,
            screenshotImageSources: [
                resident2screenshot1,
                resident2screenshot2,
                resident2screenshot3,
                resident2screenshot4,
                resident2screenshot5,
            ],
            directDownloadLink: '/doomresiden2-0.9.zip',
            links: [
                createElement(IconButton, {
                    href: 'https://www.doomworld.com/forum/topic/155836',
                    iconSrc: doomworldIcon,
                    text: 'Doomworld Forums',
                }),
                createElement(IconButton, {
                    href: 'https://mods.bethesda.net/en/doom_doomii/details/5067d3f8-5e4a-4289-896e-97ea0f35506c',
                    iconSrc: bethesdaIcon,
                    text: 'Bethesda.net',
                }),
                createElement(IconButton, {
                    href: 'https://mdecalzadilla.itch.io/doomed-resident-2',
                    iconSrc: itchioIcon,
                    text: 'itch.io'
                }),
                createElement(IconButton, {
                    href: 'https://github.com/mdecalza/residentdoom2',
                    iconSrc: gitHubIcon,
                    text: 'GitHub',
                }),
            ],
        }),
        createElement(WadRelease, {
            title: 'DOOMed Resident',
            role: 'Level Design, Programming (2024)',
            logoSrc: residentLogo,
            screenshotImageSources: [
                residentScreenshot1,
                residentScreenshot2,
                residentScreenshot3,
            ],
            directDownloadLink: '/doomresident-1.0.4.zip',
            links: [
                createElement(IconButton, {
                    href: 'https://www.doomworld.com/idgames/levels/doom2/Ports/p-r/residentdoom',
                    iconSrc: doomworldIcon,
                    text: '/idgames Archive',
                }),
                createElement(IconButton, {
                    href: 'https://mods.bethesda.net/en/doom_doomii/details/ed7915cd-7167-42f4-ac96-4a8b90fa31ff',
                    iconSrc: bethesdaIcon,
                    text: 'Bethesda.net',
                }),
                createElement(IconButton, {
                    href: 'https://mdecalzadilla.itch.io/doomed-resident',
                    iconSrc: itchioIcon,
                    text: 'itch.io'
                }),
                createElement(IconButton, {
                    href: 'https://github.com/mdecalza/residentdoom',
                    iconSrc: gitHubIcon,
                    text: 'GitHub',
                }),
            ],
        }),
        createElement(WadRelease, {
            title: 'Hovercab Station',
            role: 'Level Design, Programming, Art (2023)',
            logoSrc: hovercabLogo,
            screenshotImageSources: [
                hovercabScreenshot1,
                hovercabScreenshot2,
                hovercabScreenshot3,
                hovercabScreenshot4,
                hovercabScreenshot5,
            ],
            directDownloadLink: '/hovercab-1.0.3.zip',
            links: [
                createElement(IconButton, {
                    href: 'https://www.doomworld.com/idgames/levels/doom2/Ports/g-i/hovercab',
                    iconSrc: doomworldIcon,
                    text: '/idgames Archive',
                }),
                createElement(IconButton, {
                    href: 'https://mods.bethesda.net/en/doom_doomii/details/14638f01-5bf0-4ca5-9540-615f66fd0bb5/Hovercab_Station__Official_',
                    iconSrc: bethesdaIcon,
                    text: 'Bethesda.net',
                }),
                createElement(IconButton, {
                    href: 'https://mdecalzadilla.itch.io/hovercab-station',
                    iconSrc: itchioIcon,
                    text: 'itch.io',
                }),
            ]
        }),
        createElement(WadRelease, {
            title: 'Herschel Spaceport',
            role: 'Level Design, Programming, Art (2022)',
            logoSrc: herschelLogo,
            screenshotImageSources: [
                herschelScreenshot1,
                herschelScreenshot2,
                herschelScreenshot3,
            ],
            directDownloadLink: '/herschel-1.0.2.zip',
            links: [
                createElement(IconButton, {
                    href: 'https://www.doomworld.com/idgames/levels/doom2/Ports/g-i/herschel',
                    iconSrc: doomworldIcon,
                    text: '/idgames Archive',
                }),
                createElement(IconButton, {
                    href: 'https://mods.bethesda.net/en/doom_doomii/details/349c4a08-6bda-4b7b-abce-07f3a7cbc428/Herschel_Spaceport__Official_',
                    iconSrc: bethesdaIcon,
                    text: 'Bethesda.net',
                }),
                createElement(IconButton, {
                    href: 'https://mdecalzadilla.itch.io/herschel-spaceport',
                    iconSrc: itchioIcon,
                    text: 'itch.io',
                }),
                createElement(IconButton, {
                    href: 'https://github.com/mdecalza/herschel',
                    iconSrc: gitHubIcon,
                    text: 'GitHub',
                }),
            ],
        }),
        createElement(WadRelease, {
            title: 'Atonement',
            role: 'Level Design, Programming, Art (2022)',
            logoSrc: atonementLogo,
            screenshotImageSources: [
                atonementScreenshot1,
                atonementScreenshot2,
                atonementScreenshot3,
                atonementScreenshot4,
                atonementScreenshot5,
            ],
            quote: 'Variety is the order of the day here, in contrast to the tiring uniformity that so often afflicts one-man megawads: from tiny minimaps to grand non-linear adventures, martian bases to gothic castles, casual basecrawlers to slaughterlite bloodbaths, this set has it all.',
            quoteCredit: 'Omniarch',
            quoteSource: '2022 Cacowards: "22 More For 2022," doomworld.com',
            quoteHREF: 'https://www.doomworld.com/cacowards/2022/22for22/',
            directDownloadLink: '/atone-1.1.5.zip',
            links: [
                createElement(IconButton, {
                    href: 'https://www.doomworld.com/idgames/?id=20527',
                    iconSrc: doomworldIcon,
                    text: '/idgames Archive', 
                }),
                createElement(IconButton, {
                    href: 'https://mods.bethesda.net/en/doom_doomii/details/50c4c308-b420-4041-bbbc-560b64cbf80e',
                    iconSrc: bethesdaIcon,
                    text: 'Bethesda.net',
                }),
                createElement(IconButton, {
                    href: 'https://mdecalzadilla.itch.io/atonement',
                    iconSrc: itchioIcon,
                    text: 'itch.io',
                }),
                createElement(IconButton, {
                    href: 'https://doomwiki.org/wiki/Atonement',
                    iconSrc: doomWikiIcon,
                    text: 'The Doom Wiki',
                }),
            ],
        }),
        createElement(WadRelease, {
            title: 'CRUD',
            role: 'Level Design, Art (2021)',
            logoSrc: CRUDlogo,
            screenshotImageSources: [
                CRUDscreenshot1,
                CRUDscreenshot2,
                CRUDscreenshot3,
            ],
            quote: 'CRUD is a very simple, cozy and fast-paced set of 4 lovely vanilla maps designed with classical stock aesthetic but Plutonia-esque gameplay [...] It\'s pretty short and each map plays dynamically well. [...] A solid recommendation to those that enjoy both vanilla and more relaxed levels.',
            quoteCredit: 'Endless',
            quoteSource: '"Endless Random /idgames WAD Adventures #040", p. 1, doomworld.com',
            quoteHREF: 'https://www.doomworld.com/forum/post/2535989',
            directDownloadLink: '/crud-1.0.3.zip',
            links: [
                createElement(IconButton, {
                    href: 'https://www.doomworld.com/idgames/?id=19847',
                    iconSrc: doomworldIcon,
                    text: '/idgames Archive',
                }),
                createElement(IconButton, {
                    href: 'https://mods.bethesda.net/en/doom_doomii/details/8e311fcd-58cd-4952-bd91-bc04c335e5f5',
                    iconSrc: bethesdaIcon,
                    text: 'Bethesda.net',
                }),
                createElement(IconButton, {
                    href: 'https://mdecalzadilla.itch.io/crud',
                    iconSrc: itchioIcon,
                    text: 'itch.io',
                }),
            ],
        }),
    ];

    const communityProjects = [
        createElement(WadRelease, {
            title: 'Embryo',
            role: 'Project Lead, Level Design, Art (2025)',
            logoSrc: embryoLogo,
            screenshotImageSources: [
                embryoScreenshot1,
                embryoScreenshot2,
            ],
            directDownloadLink: '/embryo-1.2.zip',
            links: [
                createElement(IconButton, {
                    href: 'https://www.doomworld.com/idgames/levels/doom2/Ports/megawads/embryo',
                    iconSrc: doomworldIcon,
                    text: '/idgames Archive',
                }),
                createElement(IconButton, {
                    href: 'https://mods.bethesda.net/en/doom_doomii/details/7d114b64-e6b0-42d9-9af1-34aac598329c',
                    iconSrc: bethesdaIcon,
                    text: 'Bethesda.net',
                }),
                createElement(IconButton, {
                    href: 'https://github.com/mdecalza/embryo',
                    iconSrc: gitHubIcon,
                    text: 'GitHub',
                }),
            ],
        }),
        createElement(WadRelease, {
            title: 'Interception II',
            role: 'Project Co-Lead (w/ DFF), Level Design, Programming, Art (2020)',
            logoSrc: interception2logo,
            screenshotImageSources: [
                interception2screenshot1,
                interception2screenshot2,
                interception2screenshot3,
            ],
            quote: 'Enjoying myself so much on Interception 2 was quite a revelation, as I usually struggle with large maps and prefer shorter adventures. The quality of the gameplay and the theme kept me engaged beyond expectation [...] the megaWAD offers many creations to be astonished at, and solid Doom gameplay with contemporary graphics and effects.',
            quoteCredit: 'Book Lord',
            quoteSource: '"The DWmegawad Club plays: Interception II", p. 14, doomworld.com',
            quoteHREF: 'https://www.doomworld.com/forum/post/2421738',
            directDownloadLink: '/intercep2-1.4.4.zip',
            links: [
                createElement(IconButton, {
                    href: 'https://www.doomworld.com/idgames/levels/doom2/Ports/megawads/intercep2',
                    iconSrc: doomworldIcon,
                    text: '/idgames Archive',
                }),
                createElement(IconButton, {
                    href: 'https://mods.bethesda.net/en/doom_doomii/details/d9e7a597-384a-40d9-b1a4-0e94ffd12437',
                    iconSrc: bethesdaIcon,
                    text: 'Bethesda.net',
                }),
                createElement(IconButton, {
                    href: 'https://doomwiki.org/wiki/Interception_II',
                    iconSrc: doomWikiIcon,
                    text: 'The Doom Wiki',
                }),
            ],
        }),
        createElement(WadRelease, {
            title: 'Interception',
            role: 'Project Lead, Level Design, Art (2013)',
            logoSrc: interceptionLogo,
            screenshotImageSources: [
                interceptionScreenshot1,
                interceptionScreenshot2,
                interceptionScreenshot3,
            ],
            quote: 'The thing that sticks with me about Interception? It\'s [sic] mapping which lends itself between nature settings, brown brick fortresses, techbases and bloody steel hell maps, all of them feel like they were crafted to flow from one to the next, the maps neither too small nor too big and well placed ammo and health. [...] Interception is among my most played wads, It keeps speaking to me, honestly, as a one of kind megawad that has everything I expect in a megawad.',
            quoteCredit: 'Andrew Mullens',
            quoteSource: '"Doom Wads/Mods #490:Interception," youtube.com',
            quoteHREF: 'https://www.youtube.com/watch?v=KBlnPDBgQcs',
            directDownloadLink: '/intercep-1.7.1.zip',
            links: [
                createElement(IconButton, {
                    href: 'https://www.doomworld.com/idgames/?id=17082',
                    iconSrc: doomworldIcon,
                    text: '/idgames Archive',
                }),
                createElement(IconButton, {
                    href: 'https://mods.bethesda.net/en/doom_doomii/details/6a4f32ce-f9a6-4138-91f9-235c1a24b1d6',
                    iconSrc: bethesdaIcon,
                    text: 'Bethesda.net',
                }),
                createElement(IconButton, {
                    href: 'https://doomwiki.org/wiki/Interception',
                    iconSrc: doomWikiIcon,
                    text: 'The Doom Wiki',
                }),
            ],
        }),
    ];

    const moreWadsList = [
        createElement(UnorderedListLink, {
            key: 'dtwid_le',
            href: 'https://doomwiki.org/wiki/Doom_the_Way_id_Did:_The_Lost_Episodes',
            wadTitle: 'Doom the Way id Did: The Lost Episodes',
            mapTitle: 'E4M7: Babel\'s Gate, E6M4: Deimos Fortress',
            releaseYear: 2012,
        }),
        createElement(UnorderedListLink, {
            key: 'dmp2013',
            href: 'https://doomwiki.org/wiki/Doomworld_Mega_Project_2013',
            wadTitle: 'Doomworld Mega Project 2013',
            mapTitle: 'MAP06: The Last Stand',
        }),
        createElement(UnorderedListLink, {
            key: 'akeldama',
            href: 'https://doomwiki.org/wiki/Akeldama',
            wadTitle: 'Akeldama',
            mapTitle: 'MAP09: Winter Stronghold, MAP10: Hangar Facility [with Michael Jan Krizik (valkiriforce)]',
            releaseYear: 2020,
        }),
        createElement(UnorderedListLink, {
            key: 'rudy2',
            href: 'https://doomwiki.org/wiki/Rowdy_Rudy_II:_POWERTRIP',
            wadTitle: 'Rowdy Rudy II: POWERTRIP',
            mapTitle: 'MAP13: Mutagen Plant',
            releaseYear: 2020,
        }),
        createElement(UnorderedListLink, {
            key: 'skulltiverse',
            href: 'https://doomwiki.org/wiki/Skulltiverse',
            wadTitle: 'Skulltiverse',
            mapTitle: 'MAP24: Pustule',
            releaseYear: 2021,
        }),
        createElement(UnorderedListLink, {
            key: 'mohawk2',
            href: 'https://doomwiki.org/wiki/Ray_Mohawk_2:_Ray_Wreaks_Havoc!',
            wadTitle: 'Ray Mohawk 2: Ray Wreaks Havoc!',
            mapTitle: 'MAP09: Temple del Sol',
            releaseYear: 2021,
        }),
        createElement(UnorderedListLink, {
            key: 'dmp2022',
            href: 'https://doomwiki.org/wiki/Doomworld_Mega_Project_2022',
            wadTitle: 'Doomworld Mega Project 2022',
            mapTitle: 'MAP01: Burn Baby Burn [moustachio22.wad]',
            releaseYear: 2022,
        }),
        createElement(UnorderedListLink, {
            key: 'nerf',
            href: 'https://doomwiki.org/wiki/Not_Even_Remotely_Fair',
            wadTitle: 'Not Even Remotely Fair',
            mapTitle: 'MAP24: Fireblu Dreams',
            releaseYear: 2023,
        }),
        createElement(UnorderedListLink, {
            key: 'sdtv',
            href: 'https://www.doomworld.com/vb/thread/134536',
            wadTitle: 'Super Doom TV',
            mapTitle: 'MAP17: Bonus Prizes',
            releaseYear: 2024,
        }),
        createElement(UnorderedListLink, {
            key: 'datesim',
            href: 'https://www.doomworld.com/idgames/?id=21326',
            wadTitle: 'Doomworld Dating Simulator',
            mapTitle: 'MAP18: Oasis of Aphrodite [with stochastic]',
            releaseYear: 2024,
        }),
        createElement(UnorderedListLink, {
            key: 'blockout',
            href: 'https://www.doomworld.com/vb/thread/145820',
            wadTitle: 'Blocked-Out!',
            mapTitle: 'MAP18: The Secret Service',
            releaseYear: 2024,
        }),
        createElement(UnorderedListLink, {
            key: 'const1024',
            href: 'https://doomwiki.org/wiki/Constriction:_1024',
            wadTitle: 'Constriction: 1024',
            mapTitle: 'MAP30: Lament Constriction',
            releaseYear: 2024,
        }),
        createElement(UnorderedListLink, {
            key: 'quilt2',
            href: 'https://doomwiki.org/wiki/Tribute_Quilt_II',
            wadTitle: 'Tribute Quilt II',
            mapTitle: 'MAP14 segment',
            releaseYear: 2024,
        }),
        createElement(UnorderedListLink, {
            key: 'boxdoom',
            href: 'https://www.doomworld.com/idgames/?id=21381',
            wadTitle: 'Box Doom',
            mapTitle: 'Box 49: The Room with No Name',
            releaseYear: 2024,
        }),
        createElement(UnorderedListLink, {
            key: 'paintitdoom',
            href: 'https://doomwiki.org/wiki/Paint_It_Doom',
            wadTitle: 'Paint It Doom',
            mapTitle: 'MAP11: Shifty Sands',
            releaseYear: 2024,
        }),
        createElement(UnorderedListLink, {
            key: 'howt',
            href: 'https://www.doomworld.com/idgames/?id=21472',
            wadTitle: 'Hell on World Tour',
            mapTitle: 'MAP06: One Bad Powder Day',
            releaseYear: 2024,
        }),
        createElement(UnorderedListLink, {
            key: 'rustydrill',
            href: 'https://www.doomworld.com/idgames/?id=21562',
            wadTitle: 'Rusty Drill',
            mapTitle: 'MAP07: INSTALLATION 667',
            releaseYear: 2024,
        }),
        createElement(UnorderedListLink, {
            key: 'tntquilt',
            href: 'https://www.doomworld.com/idgames/?id=21528',
            wadTitle: 'TNT Tribute Quilt',
            mapTitle: 'MAP12 segment',
            releaseYear: 2024,
        }),
        createElement(UnorderedListLink, {
            key: 'd.o.o.m.',
            href: 'https://www.doomworld.com/vb/thread/153776',
            wadTitle: 'Drake O\'Brien Ovational Megawad',
            mapTitle: 'MAP07: Unearthed Altar',
            releaseYear: 2025,
        }),
        createElement(UnorderedListLink, {
            key: 'tropichell',
            href: 'https://www.doomworld.com/vb/thread/154746',
            wadTitle: 'TropicHELL',
            mapTitle: 'MAP19: Into the Heart of Vesuvius',
            releaseYear: 2025,
        }),
        createElement(UnorderedListLink, {
            key: 'commpouch',
            href: 'https://www.doomworld.com/idgames/?id=21834',
            wadTitle: 'Hexen: Community Pouch',
            mapTitle: 'MAP04: The Mortuary [with XenoNemesis]',
            releaseYear: 2025,
        }),
        createElement(UnorderedListLink, {
            key: 'hallsspeak',
            href: 'https://www.doomworld.com/idgames/?id=21799',
            wadTitle: 'The Halls Speak To Me',
            mapTitle: 'MAP15: Underhells',
            releaseYear: 2025,
        }),
        createElement(UnorderedListLink, {
            key: 'cereson',
            href: 'https://www.doomworld.com/idgames/?id=21843',
            wadTitle: 'Attempt Cereson',
            mapTitle: 'MAP01: Storm Shelter',
            releaseYear: 2025,
        }),
        createElement(UnorderedListLink, {
            key: 'skulltiverse2',
            href: 'https://www.doomworld.com/vb/thread/156277',
            wadTitle: 'Skulltiverse II',
            mapTitle: 'MAP04: Radio Outpost',
            releaseYear: 2025,
        }),
        createElement(UnorderedListLink, {
            key: 'ftux',
            href: 'https://www.doomworld.com/vb/thread/158465',
            wadTitle: 'Foward Torward Uranus X',
            mapTitle: 'MAP06: Up Instead of Running',
            releaseYear: 2026,
        }),
    ];

    return (
        <div
        className='fadeIn'>
            <div
            className='container-xxl'>
                <Header
                title='Matthew DeCalzadilla (Moustachio)'
                blurb='DOOM WAD Author' />
                <Socials
                socialsList={ socialsList } />
                <Plaque
                contents={<>
                    <h1
                    className='fs-1'>
                        What Is a WAD Anyway?
                    </h1>
                    <p
                    className='pb-4'>
                        <br />
                        A <a href='https://doomwiki.org/wiki/WAD'>.wad</a> file contains all of the data for the game <a href='https://doomwiki.org/wiki/Doom'><i>DOOM</i> (1993)</a> by <a href='https://doomwiki.org/wiki/Id_Software'>id Software</a>. One can enjoy new levels, graphics, music, and more for <i>DOOM</i> by loading an extra wad file on top of the game. <a href='https://doomwiki.org/wiki/Origwad'>Since 1994</a>, players and creators alike have been enjoying a seemingly bottomless buffet of these wad files.<br />
                        <br />
                        Since 2011, <a href='https://doomwiki.org/wiki/Matthew_DeCalzadilla_(Moustachio)'>I&apos;ve designed many wads</a> (either all on my own or with the help of others). Here are my most notable <i>DOOM</i> creations, including collaborative projects that I had a leading role in creating. I&apos;ve also listed wads by others for which I&apos;ve designed levels.
                    </p>
                </>}></Plaque>
            </div>
            <Scroller
            elements={ inProgressWads }
            title="Latest Release"
            scrollerID={ 0 } />
            <Scroller
            elements={ communityProjects }
            title="Community Projects"
            scrollerID={ 1 } />
            <Scroller
            elements={ releasedWads }
            title="Solo Works"
            scrollerID={ 2 } />
            <UnorderedList
            title='More wads I&apos;ve Contributed To:'
            items={ moreWadsList } />
            <Socials
            socialsList={ socialsList } />
        </div>
    );
}