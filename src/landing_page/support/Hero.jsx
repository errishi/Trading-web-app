import React from 'react';
import "./Hero.css";

function Hero() {
    return (
        <section className='container-fluid' id='supportHero'>
            <div className="p-5" id='supportWrapper'>
                <h4 className='fs-5'>Support Portal</h4>
                <a href="" className='text-white'>Track Tickets</a>
            </div>
            <div className="row p-lg-5 py-5 pt-sm-0 p-md-5 pt-lg-0 ms-lg-5 m-auto" >
                <div className="col-lg-1"></div>
                <div className="col-lg">
                    <h3 className='fs-4 fw-normal mb-sm-4'>Search for an answer or browse help topics to create a ticket</h3>
                    <input type="text" placeholder='Eg. how do i activate F&O, how do I open my account' className='form-control p-3 w-100 rounded mt-sm-3' />
                    <br />
                    <div>
                        <a href="" className='text-white'>Track account opening</a>
                        <a href="" className='text-white mx-4'>Track segment activation</a><br />
                        <a href="" className='text-white'>Intraday margins</a>
                        <a href="" className='text-white mx-4'>Kite user manual</a>
                    </div>
                </div>
                <div className="col-lg ps-lg-5 mt-sm-4">
                    <h2 className='fs-4'>Features</h2>
                    <ol>
                        <li className='mb-2'>
                            <a href="" className='text-white'>Current Takeovers and Delisting - January 2025</a>
                        </li>
                        <li>
                            <a href="" className='text-white'>Latest Intraday leverages - MIS & CO</a>
                        </li>
                    </ol>
                </div>
                <div className="col-lg-1"></div>
            </div>
        </section>
    );
}

export default Hero;