import React from 'react';
import "./Hero.css";

function Hero() {
    return (
        <div className='container p-lg-5 p-md-5'>
            <div className="row text-center p-5">
                <h1 className='fs-3'>Charges</h1>
                <p className='fs-5' style={{ color: "#9B9B9B" }}>List of all charges and taxes</p>
            </div>
            <div className="row text-center p-lg-5">
                <div className="col-lg-1"></div>
                <div className="col-lg">
                    <img src="images/pricingEquity.svg" alt="Equity" className='w-75' />
                    <h2 className='fs-4 mb-lg-3'>Free equity delivery</h2>
                    <p className='fs-6' style={{ color: "#9B9B9B" }}>All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</p>
                </div>
                <div className="col-lg">
                    <img src="images/price-20-trades.svg" alt="Future&Option" className='w-75' />
                    <h2 className='fs-4 mb-lg-3'>Intraday and F&O trades</h2>
                    <p className='fs-6' style={{ color: "#9B9B9B" }}>Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</p>
                </div>
                <div className="col-lg">
                    <img src="images/pricingEquity.svg" alt="Mutual Fund" className='w-75' />
                    <h2 className='fs-4 mb-lg-3'>Free direct MF</h2>
                    <p className='fs-6' style={{ color: "#9B9B9B" }}>All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</p>
                </div>
                <div className="col-lg-1"></div>
            </div>
            <div className="row m-auto my-5">
                <div className="col-lg"></div>
                <div className="col-lg-9 col-sm-12" style={{ fontSize: "14px" }}>
                    <h2 className='fs-4 mb-4'>Charges for account opening</h2>
                    <table className='border'>
                        <tr className='border'>
                            <th className='w-100 p-2 px-3 fw-semibold'>Type of account</th>
                            <th className='p-2 pe-5 fw-semibold'>Charges</th>
                            <th className='p-2 pe-5 mobile-view'></th>
                        </tr>

                        <tr>
                            <td className='w-100 p-2 px-3'>Online account</td>
                            <td className='p-2 pe-5'><span class="badge" style={{ backgroundColor: "#4CAF50", fontWeight: "500" }}>FREE</span></td>
                        </tr>
                        <tr>
                            <td className='w-100 p-2 px-3'>Offline account</td>
                            <td className='p-2 pe-5'><span class="badge" style={{ backgroundColor: "#4CAF50", fontWeight: "500" }}>FREE</span></td>
                        </tr>
                        <tr>
                            <td className='w-100 p-2 px-3'>NRI account (offline only)</td>
                            <td className='p-2 pe-5'>&#x20B9; 500</td>
                        </tr>
                        <tr>
                            <td className='w-100 p-2 px-3'>Partnership, LLP, HUF, or Corporate accounts (offline only)</td>
                            <td className='p-2 pe-5'>&#x20B9; 500</td>
                        </tr>
                    </table>
                </div>
                <div className="col"></div>
            </div>
            <div className="row m-auto">
                <div className="col-lg"></div>
                <div className="col-lg-9 col-sm-12" style={{ fontSize: "14px" }}>
                    <h2 className='fs-4 mb-4'>Demat AMC (Annual Maintenance Charge)</h2>
                    <table className='border'>
                        <tr className='border'>
                            <th className='w-50 p-2 px-3 fw-semibold'>Value of holdings</th>
                            <th className='w-75 p-2 pe-5 fw-semibold'>AMC</th>
                            <th className='p-2 pe-5 mobile-view'></th>
                        </tr>

                        <tr>
                            <td className='w-50 p-2 px-3'>Up to &#x20B9;4 lakh</td>
                            <td className='p-2 pe-5'><span class="badge" style={{ backgroundColor: "#4CAF50", fontWeight: "500" }}>FREE</span></td>
                        </tr>
                        <tr>
                            <td className='w-50 p-2 px-3'>&#x20B9;4 lakh - &#x20B9;10 lakh</td>
                            <td className='p-2 pe-5'>&#x20B9; 100 per year, charged quarterly*</td>
                        </tr>
                        <tr>
                            <td className='w-50 p-2 px-3'>Above &#x20B9;10 lakh</td>
                            <td className='p-2 pe-5'>&#x20B9; 300 per year, charged quarterly</td>
                        </tr>
                    </table>
                    <p className='py-2' style={{ fontSize: "12px" }}>* Lower AMC is applicable only if the account qualifies as a Basic Services Demat Account (BSDA). BSDA account holders cannot hold more than one demat account. To learn more about BSDA, <a href="" className='text-primary'>click here.</a></p>
                </div>
                <div className="col"></div>
            </div>
            <div className="row m-auto">
                <div className="col-lg"></div>
                <div className="col-lg-9 col-sm-12 my-5" style={{ fontSize: "14px" }}>
                    <h2 className='fs-4 mb-4'>Charges for optional value added services</h2>
                    <table className='border'>
                        <tr className='border'>
                            <th className='p-2 px-3 fw-semibold' style={{width:"30%"}}>Service</th>
                            <th className='p-2 pe-5 fw-semibold' style={{width:"35%"}}>Billing Frquency</th>
                            <th className='p-2 pe-5 pe-sm-0 fw-semibold' style={{width:"50%"}}>	Charges</th>
                        </tr>

                        <tr>
                            <td className='p-2 px-3' style={{width:"30%"}}>Tickertape</td>
                            <td className='p-2 pe-5' style={{width:"35%"}}>Monthly / Annual</td>
                            <td className='p-2 pe-5 pe-sm-0' style={{width:"50%"}}>Free: 0 | Pro: 249/2399</td>
                            <td className='p-2 pe-5 mobile-view'></td>
                        </tr>
                        <tr>
                            <td className='p-2 px-3' style={{width:"30%"}}>Smallcase</td>
                            <td className='p-2 pe-5' style={{width:"35%"}}>Per transaction</td>
                            <td className='p-2 pe-5 pe-sm-0' style={{width:"50%"}}>Buy & Invest More: 100 | SIP: 10</td>
                            <td className='p-2 pe-5 mobile-view'></td>
                        </tr>
                        <tr>
                            <td className='p-2 px-3' style={{width:"30%"}}>Kite Connect</td>
                            <td className='p-2 pe-5' style={{width:"35%"}}>Monthly</td>
                            <td className='p-2 pe-5 pe-sm-0' style={{width:"50%"}}>Connect: 500 | Personal: Free</td>
                            <td className='p-2 pe-5 mobile-view'></td>
                        </tr>
                    </table>
                </div>
                <div className="col-lg"></div>
            </div>
        </div>
    );
}

export default Hero;