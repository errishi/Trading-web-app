import React from 'react';

function CreateTicket() {
    return (
        <div className='container'>
            <div className="row px-5 mt-5 my-5">
                <h1 className='fs-2 ms-lg-5'>To create ticket, select a relevant topic</h1>
            </div>
            <div className="row px-lg-5">
                <div className="col-lg-4 col-sm-12 p-lg-5 px-3 pt-lg-0">
                    <h4><i class="fa-solid fa-circle-plus fa-xs"></i> Account Opening</h4>
                    <ul className='list-unstyled p-4'>
                        <li className='py-2'>
                            <a href="" className='text-primary'>Online Account Opening</a>
                        </li>
                        <li className='py-2'>
                            <a href="" className='text-primary'>Offline Account Opening</a>
                        </li>
                        <li className='py-2'>
                            <a href="" className='text-primary'>Company, Partnership and HUF Account</a>
                        </li>
                        <li className='py-2'>
                            <a href="" className='text-primary'>Opening</a>
                        </li>
                        <li className='py-2'>
                            <a href="" className='text-primary'>NRI Account Opening</a>
                        </li>
                        <li className='py-2'>
                            <a href="" className='text-primary'>Charges at Zerodha</a>
                        </li>
                        <li className='py-2'>
                            <a href="" className='text-primary'>Zerodha IDFC FIRST Bank 3-in-1 Account</a>
                        </li>
                        <li className='py-2'>
                            <a href="" className='text-primary'>Getting Started</a>
                        </li>
                    </ul>
                </div>
                <div className="col-lg-4 col-sm-12 p-lg-5 px-3 pt-lg-0">
                    <h4><i class="fa-solid fa-circle-user fa-xs"></i> Your Zerodha Account</h4>
                    <ul className='list-unstyled p-4'>
                        <li className='py-2'>
                            <a href="" className='text-primary'>Your Profile</a>
                        </li>
                        <li className='py-2'>
                            <a href="" className='text-primary'>Account modification</a>
                        </li>
                        <li className='py-2'>
                            <a href="" className='text-primary'>Client Master Report (CMR) and Depository Participant (DP)</a>
                        </li>
                        <li className='py-2'>
                            <a href="" className='text-primary'>Nomination</a>
                        </li>
                        <li className='py-2'>
                            <a href="" className='text-primary'>Transfer and conversion of securities</a>
                        </li>
                    </ul>
                </div>
                <div className="col-lg-4 col-sm-12 p-lg-5 px-3 pt-lg-0">
                    <h4><i class="fa-regular fa-paper-plane fa-xs"></i> Kite</h4>
                    <ul className='list-unstyled p-4'>
                        <li className='py-2'>
                            <a href="" className='text-primary'>IPO</a>
                        </li>
                        <li className='py-2'>
                            <a href="" className='text-primary'>Trading FAQs</a>
                        </li>
                        <li className='py-2'>
                            <a href="" className='text-primary'>Margin Trading Facility (MTF) and Margins</a>
                        </li>
                        <li className='py-2'>
                            <a href="" className='text-primary'>Charts and orders</a>
                        </li>
                        <li className='py-2'>
                            <a href="" className='text-primary'>Alerts and Nudges</a>
                        </li>
                        <li className='py-2'>
                            <a href="" className='text-primary'>General</a>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="row px-lg-5">
                <div className="col-lg-4 col-sm-12 p-lg-5 pt-lg-0 px-3">
                    <h4><i class="fa-solid fa-indian-rupee-sign fa-xs"></i> Funds</h4>
                    <ul className='list-unstyled p-4'>
                        <li className='py-2'>
                            <a href="" className='text-primary'>Add money</a>
                        </li>
                        <li className='py-2'>
                            <a href="" className='text-primary'>Withdraw money</a>
                        </li>
                        <li className='py-2'>
                            <a href="" className='text-primary'>Add bank accounts</a>
                        </li>
                        <li className='py-2'>
                            <a href="" className='text-primary'>eMandates</a>
                        </li>
                    </ul>
                </div>
                <div className="col-lg-4 col-sm-12 p-lg-5 pt-lg-0 px-3">
                    <h4><i class="fa-solid fa-circle-radiation fa-xs"></i> Console</h4>
                    <ul className='list-unstyled p-4'>
                        <li className='py-2'>
                            <a href="" className='text-primary'>Portfolio</a>
                        </li>
                        <li className='py-2'>
                            <a href="" className='text-primary'>Corporate actions</a>
                        </li>
                        <li className='py-2'>
                            <a href="" className='text-primary'>Funds statement</a>
                        </li>
                        <li className='py-2'>
                            <a href="" className='text-primary'>Reports</a>
                        </li>
                        <li className='py-2'>
                            <a href="" className='text-primary'>Profile</a>
                        </li>
                        <li className='py-2'>
                            <a href="" className='text-primary'>Segments</a>
                        </li>
                    </ul>
                </div>
                <div className="col-lg-4 col-sm-12 p-lg-5 pt-lg-0 px-3">
                    <h4><i class="fa-solid fa-circle-notch fa-xs"></i> Coin</h4>
                    <ul className='list-unstyled p-4'>
                        <li className='py-2'>
                            <a href="" className='text-primary'>Mutual funds</a>
                        </li>
                        <li className='py-2'>
                            <a href="" className='text-primary'>National Pension Scheme (NPS)</a>
                        </li>
                        <li className='py-2'>
                            <a href="" className='text-primary'>Fixed Deposit (FD)</a>
                        </li>
                        <li className='py-2'>
                            <a href="" className='text-primary'>Features on Coin</a>
                        </li>
                        <li className='py-2'>
                            <a href="" className='text-primary'>Payments and Orders</a>
                        </li>
                        <li className='py-2'>
                            <a href="" className='text-primary'>General</a>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default CreateTicket;