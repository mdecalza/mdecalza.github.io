/* Matthew DeCalzadilla 2026 */

Service.propTypes = {
    title: null,
    price: 0,
    imageSource: null,
}

export default function Service({ title = null, price = 0, imageSource = null }) {
    return(
        <div
        className='d-flex'>
            <div
            className='col-1'></div>
            <img
            src={ imageSource }
            className='rounded-2 col-4 border border-2 shadow mb-4' />
            <div
            className='d-flex ps-4 col-6'>
                <h1
                className='text-start col-6 align-self-center'
                style={{ fontSize: 'clamp(1.5vh, 3em, 3.5vw)' }}>
                    { title }
                </h1>
                <h1
                className='text-end flex-fill align-self-center'
                style={{ fontSize: 'clamp(2vh, 3.5em, 4vw)' }}>
                    ${ price }
                </h1>
            </div>
        </div>
    );
}