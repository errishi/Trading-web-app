import React from 'react';

function Benefits() {
    return ( 
        <div className='container'>
            <div className="row p-md-5">
                <div className="col-lg-1"></div>
                <div className="col-lg col-sm-12 m-auto text-center">
                    <img src="images/acop-benefits.svg" alt="benefits" className='w-50'/>
                    <h2 className='fs-4 mt-5'>Benefits of opening a Zerodha demat account</h2>
                </div>
                <div className="col-lg px-4 pt-5 mt-5">
                    <h3 className='fs-5 mb-3'>Unbeatable pricing</h3>
                    <p className='text-muted text-light mb-5'>Zero charges for equity & mutual fund investments. Flat ₹20 fees for intraday and F&O trades.</p>
                    <h3 className='fs-5 mb-3'>Best investing experience</h3>
                    <p className='text-muted text-light mb-5'>Simple and intuitive trading platform with an easy-to-understand user interface.</p>
                    <h3 className='fs-5 mb-3'>No spam or gimmicks</h3>
                    <p className='text-muted text-light mb-5'>Committed to transparency — no gimmicks, spam, "gamification", or intrusive push notifications.</p>
                    <h3 className='fs-5 mb-3'>The Zerodha universe</h3>
                    <p className='text-muted text-light mb-5'>More than just an app — gain free access to the entire ecosystem of our partner products.</p>
                </div>
                <div className="col-lg-1"></div>
            </div>
        </div>
     );
}

export default Benefits;