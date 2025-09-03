import React from 'react';
import './Pricing.css';

function Pricing() {
    return ( 
        <div className='container p-5'>
            <div className="row">
                <div className="col-lg-5 col-sm-12 p-lg-5">
                    <h1 className='fs-4'>Unbeatable pricing</h1>
                    <p>We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>
                    <a href="" className='text-decoration-none'>See pricing <i class="fa-solid fa-arrow-right"></i></a>
                </div>
                <div className="col-lg-7 col-sm-12 p-lg-2">
                    <div className="row priceRow">
                        <div className="col-lg-4 col-sm-12 d-flex price-image">
                            <img src="images/pricing0.svg" alt="pricing" className='priceImage'/>
                            <p className='price font'>Free account opening</p>
                        </div>
                        <div className="col-lg-4 col-sm-12 d-flex price-image">
                            <img src="images/pricing0.svg" alt="pricing" className='priceImage'/>
                            <p className='price font'>Free equity delivery and direct mutual funds</p>
                        </div>
                        <div className="col-lg-4 col-sm-12 d-flex price-image">
                            <img src="images/price-20-trades.svg" alt="pricing" className='priceImage'/>
                            <p className='price ms-1 font'>Intraday and F&O</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
     );
}

export default Pricing;