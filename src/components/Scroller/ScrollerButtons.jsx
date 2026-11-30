/* Matthew DeCalzadilla 2026 */

/* assets */

import leftArrowIcon from '/src/assets/icons/arrow-previous-left-icon.svg';
import rightArrowIcon from '/src/assets/icons/arrow-next-right-icon.svg';

/* hooks */

import { useCallback, useEffect, useState } from 'react';

ScrollerButtons.propTypes = {
    scrollerID: 0,
    numCols: 0,
};

export default function ScrollerButtons({ scrollerID = 0, numCols = 0 }) {
    const [ scrollIndex, setScrollIndex ] = useState(0);
    const [ atLeftEdge, setAtLeftEdge ] = useState(false);
    const [ atRightEdge, setAtRightEdge ] = useState(false);

    function clamp(number, min, max) {
        return Math.min(Math.max(number, min), max);
    }

    function checkIfAtScrollerEdge(scrollerElement = null) {
        if (!scrollerElement) {
            return;
        }

        setAtLeftEdge(scrollerElement.scrollLeft === 0.0);
        setAtRightEdge(scrollerElement.scrollLeft === scrollerElement.scrollWidth - scrollerElement.offsetWidth);
    }

    const updateScrollIndex = useCallback(() => {
        const scrollerElement = document.getElementById(`scroller-${ scrollerID }`);
        let col = 0;

        for (let cumulativeWidthOfScrollerChildren = 0.0; col < numCols; ++col) {
            const targetColumn = document.getElementById(`scroller-${ scrollerID }-column-${ col }`);

            if (!targetColumn || !scrollerElement) {
                break;
            }

            cumulativeWidthOfScrollerChildren += targetColumn.clientWidth;
            if (cumulativeWidthOfScrollerChildren >= scrollerElement.scrollLeft + document.body.clientWidth / 2.0) {
                break;
            }
        }

        setScrollIndex(clamp(col, 0, numCols - 1));
        checkIfAtScrollerEdge(scrollerElement);
    }, [ numCols, scrollerID ]);

    useEffect(() => {
        const scrollerElement = document.getElementById(`scroller-${ scrollerID }`);

        if (!scrollerElement) {
            return;
        }

        window.addEventListener('load', updateScrollIndex);
        scrollerElement.addEventListener('scroll', updateScrollIndex);
        checkIfAtScrollerEdge(scrollerElement);

        return () => {
            window.removeEventListener('load', updateScrollIndex);
            scrollerElement.removeEventListener('scroll', updateScrollIndex);
        };
    }, [ updateScrollIndex, scrollerID ]);

    function scroll(direction) {
        const scrollSign = direction === 'left' || direction === 'up' || direction === 'back' ? -1 : 1;
        const scrollerElement = document.getElementById(`scroller-${ scrollerID }`);
        if (!scrollerElement) {
            return;
        }

        const targetIndex = clamp(scrollIndex + scrollSign, 0, numCols - 1);
        let targetColumn = document.getElementById(`scroller-${ scrollerID }-column-${ targetIndex }`);
        if (!targetColumn) {
            return;
        }

        const pageCenterX = document.body.clientWidth / 2.0;
        let nextImageCenterX = targetColumn.offsetLeft + targetColumn.clientWidth / 2.0;
        let targetScroll = 0.0;

        if (nextImageCenterX - pageCenterX * scrollSign < 0.0) {
            targetColumn = document.getElementById(`scroller-${ scrollerID }-column-${ targetIndex + scrollSign }`);
            if (!targetColumn) {
                return;
            }

            nextImageCenterX = targetColumn.offsetLeft + targetColumn.clientWidth / 2.0;
        }

        targetScroll = nextImageCenterX - pageCenterX;
        scrollerElement.scrollTo({ left: targetScroll, behavior: 'smooth' });
    };

    function scrollLeft() {
        scroll('left');
    }

    function scrollRight() {
        scroll('right');
    }

    const scrollerButtonClasses = 'ScrollerButton d-flex flex-column justify-content-center btn border-0 rounded-0 py-5';
    const scrollerButtonIconStyle = { filter: 'invert(1)', width: '33%', pointerEvents: 'none' };
    const scrollerButtonChildClasses = 'mx-auto fs-2';
    const gradientColor = 'rgba(29, 31, 36, 0.35)';

    return (
        <div
        className='ScrollerButtonContainer fadeInDelayed d-flex w-100 h-100 position-absolute align-items-center'>
            {
                atLeftEdge ? <></> : <button
                    type='button'
                    className={ `${ scrollerButtonClasses } rounded-end-pill` }
                    style={{ backgroundImage: `linear-gradient(to left, rgba(0, 0, 0, 0), ${ gradientColor }` }}
                    onPointerUp={ scrollLeft }>
                        <div
                        className={ scrollerButtonChildClasses }>
                            <img src={ leftArrowIcon } alt={ '◄' } style={ scrollerButtonIconStyle } />
                        </div>
                    </button>
            }
            {
                atRightEdge ? <></> : <button
                    type='button'
                    className={ `${ scrollerButtonClasses } position-absolute end-0 rounded-start-pill` }
                    style={{ backgroundImage: `linear-gradient(to right, rgba(0, 0, 0, 0), ${ gradientColor }` }}
                    onPointerUp={ scrollRight }>
                        <div
                        className={ scrollerButtonChildClasses }>
                            <img src={ rightArrowIcon } alt={ '►' } style={ scrollerButtonIconStyle } />
                        </div>
                    </button>
            }
        </div>
    );
}