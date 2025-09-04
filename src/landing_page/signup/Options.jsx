import React from 'react';

function Options() {
    return (
        <div className='container'>
            <div className="row my-5">
                <h2 className='fs-4 text-center p-md-4 my-3'>Investment options with Zerodha demat account</h2>
                <div className="row p mt-lg-5">
                    <div className="col-lg-2"></div>
                    <div className="col-lg-4 col-sm-12 px-5 ms-3 col-md-12 py-4 p-lg-4 d-flex justify-content-center align-items-center">
                        <img src="images/stocks-acop.svg" alt="stock graph" style={{ width: "20%" }} />
                        <div className='px-4'>
                            <h3 className='fs-5'>Stocks</h3>
                            <p className='text-muted'>Invest in all exchange-listed securities</p>
                        </div>
                    </div>
                    <div className="col-lg-4 p-lg-4 px-5 col-md-12 py-4 d-flex justify-content-center align-items-center">
                        <img src="images/mf-acop.svg" alt="stock graph" style={{ width: "20%" }} />
                        <div className='px-4'>
                            <h3 className='fs-5'>Mutual funds</h3>
                            <p className='text-muted'>Invest in commission-free direct mutual funds</p>
                        </div>
                    </div>
                    <div className="col-lg-2"></div>
                </div>
                <div className="row">
                    <div className="col-lg-2"></div>
                    <div className="col-lg-4 p-lg-4 px-5 col-md-12 py-4 d-flex justify-content-center align-items-center">
                        <img src="images/ipo-acop.svg" alt="stock graph" style={{ width: "20%" }} />
                        <div className='px-4'>
                            <h3 className='fs-5'>IPO</h3>
                            <p className='text-muted'>Apply to the latest IPOs instantly via UPI</p>
                        </div>
                    </div>
                    <div className="col-lg-4 p-lg-4 px-5 col-md-12 py-4 d-flex justify-content-center align-items-center">
                        <img src="images/fo-acop.svg" alt="stock graph" style={{ width: "20%" }} />
                        <div className='px-4'>
                            <h3 className='fs-5'>Futures & options</h3>
                            <p className='text-muted'>Hedge and mitigate market risk through simplified F&O trading</p>
                        </div>
                    </div>
                    <div className="col-lg-2"></div>
                </div>
                <button className='btn btn-primary m-auto px-5 my-3 w-auto'>Explore Investments</button>
            </div>
        </div>
    );
}

export default Options;