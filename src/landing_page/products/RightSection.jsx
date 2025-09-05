import React from 'react';

function RightSection({ imageURL, productName, productDescription, learnMore}) {
    return (
        <div className='container p-lg-5 pt-lg-0'>
            <div className="row px-lg-5 flex-md-column-reverse flex-lg-row">
                <div className="col-lg-6 my-md-5 col-md-12 col-sm-12 px-5 d-flex flex-column justify-content-center mt-sm-5">
                    <h2 className='fs-4 mb-4'>{productName}</h2>
                    <p>{productDescription}</p>
                    <div className="row">
                        <div className="col">
                            <a href={learnMore} className='text-primary'>Learn more <i class="fa-solid fa-arrow-right"></i></a>
                        </div>
                    </div>
                </div>
                <div className="col-lg-6 col-sm-12 text-center">
                    <img src={imageURL} alt="image" className='my-4' style={{width:"100%"}}/>
                </div>
            </div>
        </div>
    );
}

export default RightSection;