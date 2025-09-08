import React from 'react';
import "./Hero.css";

function Hero() {
    return ( 
        <div className='container p-5 m-auto mb-5'>
            <div className="row text-center">
                <img src="images/homeHero.png" alt="hero image" className='mb-5'/>
                <h1 className='mt-5'>Invest in everything</h1>
                <p className='mb-lg-4 mt-lg-4'>Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.</p>
                <button className='p-2 btn btn-primary fs-5 p-sm-3 button' style={{margin: "0 auto"}}>Sign up for free</button>
            </div>
        </div>
     );
}

export default Hero;