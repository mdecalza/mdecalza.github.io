/* Matthew DeCalzadilla 2026 */

Service.propTypes = {
    title: null,
    price: 0,
    currency: 'USD',
    discountMultiplier: 1.0,
    imageSource: null,
    centerImage: false,
    border: true,
}

export default function Service({ title = null, price = 0, currency = 'USD', discountMultiplier = 1.0, imageSource = null, centerImage = false, border = true }) {
    const discountPercentage = Math.round((1.0 - discountMultiplier) * 100);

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
                style={{ fontSize: 'clamp(1.75vh, 2.5em, 2vw)' }}>
                    { title }
                </h1>
                <div
                className='flex-fill text-end align-self-center'>
                    <h5
                    style={{ fontSize: 'clamp(0.75vh, 1.0em, 1.75vw)' }}>
                        Starting from
                    </h5>
                    { discountMultiplier >= 1.0 ?
                    <h1
                    style={{ fontSize: 'min(2.25em, 3.0vw)' }}>{ currency } { price.toFixed(2) }</h1> : <div
                    className='d-flex justify-content-between'>
                        <h5
                        className='text-center'
                        style={{ fontSize: 'min(1.5em, 1.5vw)', color: 'yellow' }}>{ discountPercentage }% off</h5>
                        <div>
                            <h1 style={{ fontSize: 'clamp(0.75vh, 2em, 1vw)' }}><s style={{ color: 'red' }}>{ currency } { price.toFixed(2) }</s></h1>
                            <h1 style={{ fontSize: 'clamp(1.75vh, 2.25em, 2vw)' }}>{ discountMultiplier <= 0.0 ? 'FREE' : `${ currency } ${ (price * Math.round(discountMultiplier * 100) / 100 ).toFixed(2) }` }</h1>
                        </div>
                    </div> }
                </div>
            </div>
        </div>
    );
}