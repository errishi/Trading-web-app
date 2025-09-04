import React from 'react';
import "./Navbar.css";
import { Link } from 'react-router-dom';

function Navbar() {
    const popoverTriggerList = document.querySelectorAll('[data-bs-toggle="popover"]')
    const popoverList = [...popoverTriggerList].map(popoverTriggerEl => new bootstrap.Popover(popoverTriggerEl))
    return (
        <div className='sticky-top' style={{ backgroundColor: "#fff" }}>
            <nav class="navbar navbar-expand-lg border-bottom">
                <div class="container Nav pe-lg-5 ps-lg-5">
                    <Link class="navbar-brand" to={"/"}>
                        <img src="images/logo.svg" alt="logo" className='logo' />
                    </Link>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div class="collapse navbar-collapse mobile-nav" id="navbarSupportedContent">
                        <form class="d-flex" role="search">
                            <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                                <li class="nav-item">
                                    <Link class="nav-link active" aria-current="page" to={"/signup"}>Signup</Link>
                                </li>
                                <li class="nav-item">
                                    <Link class="nav-link active" to={"/about"}>About</Link>
                                </li>
                                <li class="nav-item">
                                    <Link class="nav-link active" aria-current="page" to={"/product"}>Products</Link>
                                </li>
                                <li class="nav-item">
                                    <Link class="nav-link active" to={"/pricing"}>Pricing</Link>
                                </li>
                                <li class="nav-item">
                                    <Link class="nav-link active" to={"/support"}>Support</Link>
                                </li>
                                <li class="nav-item">
                                    <button type="button" class="btn" data-bs-container="body" data-bs-toggle="popover" data-bs-placement="bottom" data-bs-content="Bottom popover">
                                        <i class="fa-solid fa-bars"></i>
                                    </button>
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