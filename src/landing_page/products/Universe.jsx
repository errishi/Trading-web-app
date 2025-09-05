import React from 'react';
import "./Universe.css";

function Universe() {
    return (
        <div className='container'>
            <div className="row text-center mb-md-5">
                <h2 className='fs-4 mt-5'>The Zerodha Universe</h2>
                <p className='py-3'>Extend your trading and investment experience even further with our partner platforms</p>
            </div>
            <div className="row text-center px-3 p-lg-0 p-md-0">
                <div className="col-lg"></div>
                <div className="col-lg p-lg-4 col-md-4 col-sm-12 px-5 p-md-0 my-4 m-lg-0 m-md-0">
                    <img src="images/zerodhaFundhouse.png" alt="Zerodha fund house" className='mb-3' style={{ width: "80%" }} />
                    <p className='uText'>Our asset management venture
                        that is creating simple and transparent index
                        funds to help you save for your goals.
                    </p>
                </div>
                <div className="col-lg p-lg-4 col-md-4 col-sm-12 px-5 p-md-0 my-4 m-lg-0 m-md-0">
                    <img src="images/sensibullLogo.svg" alt="sensibull" className='mb-3' style={{ width: "85%" }} />
                    <p className='uText pt-lg-3'>Options trading platform that lets you
                        create strategies, analyze positions, and examine
                        data points like open interest, FII/DII, and more.
                    </p>
                </div>
                <div className="col-lg p-lg-4 col-md-4 col-sm-12 px-5 p-md-0 my-4 m-lg-0 m-md-0">
                    <img src="images/tijori.svg" alt="tijori" className='mb-3' style={{ width: "60%" }} />
                    <p className='uText'>Investment research platform
                        that offers detailed insights on stocks,
                        sectors, supply chains, and more.
                    </p>
                </div>
                <div className="col-lg"></div>
            </div>
            <div className="row text-center px-3 p-lg-0 p-md-0">
                <div className="col-lg"></div>
                <div className="col-lg p-lg-4 col-md-4 col-sm-12 px-5 p-md-0 my-4 m-lg-0 m-md-0">
                    <img src="images/streakLogo.png" alt="streak logo" className='mb-3' style={{ width: "80%" }} />
                    <p className='uText'>Systematic trading platform
                        that allows you to create and backtest
                        strategies without coding.
                    </p>
                </div>
                <div className="col-lg p-lg-4 col-md-4 col-sm-12 px-5 p-md-0 my-4 m-lg-0 m-md-0">
                    <img src="images/smallcaseLogo.png" alt="smallcase" className='mb-2' style={{ width: "85%" }} />
                    <p className='uText pt-lg-3'>Thematic investing platform
                        that helps you invest in diversified
                        baskets of stocks on ETFs.
                    </p>
                </div>
                <div className="col-lg p-lg-4 col-md-4 col-sm-12 px-5 p-md-0 my-4 m-lg-0 m-md-0">
                    <img src="images/dittoLogo.png" alt="ditto logo" className='mb-4' style={{ width: "60%" }} />
                    <p className='uText'>Personalized advice on life
                        and health insurance. No spam
                        and no mis-selling.
                    </p>
                </div>
                <div className="col-lg"></div>
                <div className="row mb-lg-3 my-4 py-lg-5 p-md-5 text-center mx-3">
                    <div className="col-lg col-sm-12 my-4 px-5 p-lg-0">
                    <button className='p-lg-2 my-4 btn btn-primary fs-5 p-sm-3 button' style={{margin: "0 auto"}}>Sign up for free</button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Universe;