/* Matthew DeCalzadilla 2026 */

Service.propTypes = {
    title: null,
    price: 0,
    imageSource: null,
    centerImage: false,
    border: true,
}

export default function Service({ title = null, price = 0, imageSource = null, centerImage = false, border = true }) {
    return(
        <div
        className='d-flex'
        style={{ maxHeight: 'max(240px, 33.333vh)' }}>
            <div
            className='col-1'></div>
            <img
            src={ imageSource }
            className={ `rounded-2 col-4 mb-4 object-fit-cover ${ border ? 'border border-2 shadow' : '' }` }
            style={{ objectPosition: centerImage ? '' : 'top' }} />
            <div
            className='d-flex ps-4 col-6'>
                <h1
                className='text-start col-7 align-self-center'
                style={{ fontSize: 'clamp(1.5vh, 3em, 3.5vw)' }}>
                    { title }
                </h1>
                <div
                className='flex-fill text-end align-self-center'>
                    <h5
                    style={{ fontSize: 'clamp(0.75vh, 1.25em, 2vw)' }}>
                        Starting from
                    </h5>
                    <h1
                    style={{ fontSize: 'clamp(2vh, 3.5em, 4vw)' }}>
                        ${ price }
                    </h1>
                </div>
            </div>
        </div>
    );
}