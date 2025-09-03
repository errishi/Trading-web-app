import React from 'react';
import "../landing_page/home/Hero";

function OpenAccount() {
    return ( 
        <div className='container p-5'>
            <div className="row text-center">
                <h1 className='mb-4 mt-sm-4'>Open a Zerodha account</h1>
                <p className='mb-4'>Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and F&O trades.</p>
                <button className='p-2 btn btn-primary fs-5 p-sm-3 button' style={{margin: "0 auto"}}>Sign up for free</button>
            </div>
        </div>
     );
}

export default OpenAccount;