import React from 'react';
import "./Navbar.css";

function Navbar() {
    return (
        <div className='sticky-top' style={{backgroundColor:"#fff"}}>
            <nav class="navbar navbar-expand-lg border-bottom">
                <div class="container Nav pe-lg-5 ps-lg-5">
                    <a class="navbar-brand" href="#">
                        <img src="images/logo.svg" alt="logo" className='logo' />
                    </a>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div class="collapse navbar-collapse mobile-nav" id="navbarSupportedContent">
                        <form class="d-flex" role="search">
                            <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                                <li class="nav-item">
                                    <a class="nav-link active" aria-current="page" href="#">Signup</a>
                                </li>
                                <li class="nav-item">
                                    <a class="nav-link active" href="#">About</a>
                                </li>
                                <li class="nav-item">
                                    <a class="nav-link active" aria-current="page" href="#">Products</a>
                                </li>
                                <li class="nav-item">
                                    <a class="nav-link active" href="#">Pricing</a>
                                </li>
                                <li class="nav-item">
                                    <a class="nav-link active" href="#">Support</a>
                                </li>
                                <li class="nav-item">
                                    <a class="nav-link active" href="#"><i class="fa-solid fa-bars"></i></a>
                                </li>
                            </ul>
                        </form>
                    </div>
                </div>
            </nav>
        </div>
    );
}

export default Navbar;