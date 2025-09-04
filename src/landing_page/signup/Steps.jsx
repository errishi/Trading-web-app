import React from 'react';

function Steps() {
    return (
        <div style={{backgroundColor:"#FAFAFB"}}>
            <div className='container mt-lg-5 p-lg-5'>
                <div className="row text-center p-lg-5 p-md-5 py-5">
                    <h2 className='fs-4'>Steps to open a demat account with Zerodha</h2>
                </div>
                <div className="row p-lg-3 py-5 d-flex">
                    <div className="col-lg"></div>
                    <div className="col-lg-3 me-5 col-sm-12 col-md-5">
                        <img src="images/steps-acop.svg" alt="steps" className='w-auto'/>
                    </div>
                    <div className="col-lg-3 p-lg-4 w-auto m-auto ms-lg-5 col-md-5">
                        <p className='fw-semibold'><span className='rounded-circle border px-2 py-1'>01</span> &nbsp;  &nbsp; Enter the requested details</p>
                        <hr />
                        <p className='fw-semibold'><span className='rounded-circle border px-2 py-1'>02</span> &nbsp;  &nbsp; Complete e-sign & verification</p>
                        <hr />
                        <p className='fw-semibold'><span className='rounded-circle border px-2 py-1'>03</span> &nbsp;  &nbsp; Start investing!</p>
                    </div>
                    <div className="col-lg"></div>
                </div>
            </div>
        </div>
    );
}

export default Steps;