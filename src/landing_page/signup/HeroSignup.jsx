import React from 'react';

function HeroSignup() {
    return ( 
        <div className='container p-5'>
            <div className="row p-lg-5 my-4 m-auto text-center">
                <h1 className='fs-3'>Open a free demat and trading account online</h1>
                <p className='text-muted m-auto fs-5'>Start investing brokerage free and join a community of 1.6+ crore investors and traders</p>
            </div>
            <div className="row p-lg-5 ms-lg-5">
                <div className="col-lg ps-lg-5 ms-lg-5 my-4 col-sm-12">
                    <img src="images/account_open.svg" alt="signup image" />
                </div>
                <div className="col-lg col-sm-12 p-lg-5">
                    <form>
                        <h2>Signup now</h2>
                        <p className='text-muted'>Or track your existing application</p>
                        <input type="tel" placeholder='Enter your mobile number' className='w-50' />
                        <br /><br />
                        <button className='btn btn-primary px-5'>Get OTP</button>
                        <p className='text-muted pt-4' style={{fontSize:"12px"}}>By proceeding, you agree to the Zerodha terms & privacy policy</p>
                    </form>
                </div>
            </div>
        </div>
     );
}

export default HeroSignup;