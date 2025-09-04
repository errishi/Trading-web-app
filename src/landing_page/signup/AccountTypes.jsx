import React from 'react';
import "./AccountType.css";

function AccountTypes() {
    return (
        <div className='container p-lg-5'>
            <div className="row p-lg-4 p-md-4">
                <h2 className='text-center fs-4 mb-lg-5 mb-md-5'>Explore different account types</h2>
                <div className="col-lg"></div>
                <div className="col-lg col-md-4 mobile-card">
                    <div class="card p-0 col-sm-12">
                        <div class="top-card text-center">
                            <span class="card-title">Individual Account</span>
                            <span class="card-title card-icon"><i class="fa-regular fa-circle-user"></i></span>
                        </div>
                        <div class="bottom-card">
                            <div class="card-content">
                                <p class="card-txt text-center pt-2 px-2">Invest in equity, mutual funds and derivatives</p>
                                <a href="#" class="card-btn">Click Here <i class="fa-solid fa-chevron-right"></i></a>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg col-md-4 mobile-card">
                    <div class="card p-0">
                        <div class="top-card text-center">
                            <span class="card-title">HUF Account</span>
                            <span class="card-title card-icon"><i class="fa-solid fa-users"></i></span>
                        </div>
                        <div class="bottom-card">
                            <div class="card-content">
                                <p class="card-txt text-center pt-2 px-2">Make tax-efficient investments for your family</p>
                                <a href="#" class="card-btn">Click Here <i class="fa-solid fa-chevron-right"></i></a>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg col-md-4 mobile-card">
                    <div class="card p-0">
                        <div class="top-card text-center">
                            <span class="card-title">NRI Account</span>
                            <span class="card-title card-icon"><i class="fa-solid fa-globe"></i></span>
                        </div>
                        <div class="bottom-card">
                            <div class="card-content">
                                <p class="card-txt text-center pt-2 px-2">Invest in equity, mutual funds, debentures and more</p>
                                <a href="#" class="card-btn">Click Here <i class="fa-solid fa-chevron-right"></i></a>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg"></div>
            </div>
            <div className="row p-lg-4 p-md-4">
                <div className="col-lg"></div>
                <div className="col-lg col-md-5 mobile-card">
                    <div class="card p-0">
                        <div class="top-card text-center">
                            <span class="card-title">Minor Account</span>
                            <span class="card-title card-icon"><i class="fa-solid fa-child"></i></span>
                        </div>
                        <div class="bottom-card">
                            <div class="card-content">
                                <p class="card-txt text-center pt-2 px-2">Teach your little ones about money & invest for their future with them</p>
                                <a href="#" class="card-btn">Click Here <i class="fa-solid fa-chevron-right"></i></a>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg col-md-5 mobile-card">
                    <div class="card p-0">
                        <div class="top-card text-center">
                            <span class="card-title p-0">Corporate/Partnership</span>
                            <span class="card-title card-icon"><i class="fa-regular fa-building"></i></span>
                        </div>
                        <div class="bottom-card">
                            <div class="card-content">
                                <p class="card-txt text-center pt-2 px-2">Invest in equity, mutual funds, debentures and more</p>
                                <a href="#" class="card-btn">Click Here <i class="fa-solid fa-chevron-right"></i></a>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col"></div>
                <div className="col"></div>
            </div>
        </div>
    );
}

export default AccountTypes;