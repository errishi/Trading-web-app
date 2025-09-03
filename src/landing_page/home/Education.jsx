import React from 'react';
import "./Award.css"

function Education() {
    return ( 
        <div className='container p-5'>
            <div className="row">
                <div className="col-lg-6 col-sm-12">
                    <img src="images/education.svg" alt="education" className='-pt-sm-5 image'/>
                </div>
                <div className="col-lg-6 col-sm-12 p-lg-5 p-sm-5 mt-sm-2">
                    <h1 className='fs-2 mb-4'>Free and open market education</h1>
                    <p>Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>

                    <a href="" className='text-decoration-none'>Varsity <i class="fa-solid fa-arrow-right"></i></a>

                    <p className='mt-5'>TradingQ&A, the most active trading and investment community in India for all your market related queries.</p>

                    <a href="" className='text-decoration-none'>TradingQ&A <i class="fa-solid fa-arrow-right"></i></a>
                </div>
            </div>
        </div>
     );
}

export default Education;