import React from 'react';

function LeftSection({ imageURL, productName, productDescription, tryDemo, learnMore, googlePlay, appStore }) {
    return (
        <div className='container p-lg-5 pb-lg-0'>
            <div className="row p-lg-5 pt-0">
                <div className="col-lg-6 my-md-5 col-md-12 col-sm-12 text-center">
                    <img src={imageURL} alt="image" className='my-4' style={{width:"85%"}}/>
                </div>
                <div className="col-lg-6 col-sm-12 px-5 d-flex flex-column justify-content-center my-sm-5 my-lg-0 my-md-3 my-4">
                    <h2 className='fs-4 mb-4'>{productName}</h2>
                    <p>{productDescription}</p>
                    <div className="row">
                        <div className="col">
                            <a href={tryDemo} className='text-primary'>Try demo <i class="fa-solid fa-arrow-right"></i></a>
                        </div>
                        <div className="col">
                            <a href={learnMore} className='text-primary'>Learn more <i class="fa-solid fa-arrow-right"></i></a>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col py-4">
                            <a href={googlePlay}>
                                <img src="images/googlePlayBadge.svg" alt="google play" />
                            </a>
                        </div>
                        <div className="col py-4">
                            <a href={appStore}>
                                <img src="images/appstoreBadge.svg" alt="app store" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LeftSection;