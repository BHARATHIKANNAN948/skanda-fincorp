import React from "react";
import './index.css';
import Image1 from '../../../Assets/images/Auto-Loan.jpg';
import { Link } from "react-router-dom";

function Auto_Loan_Image() {

    return (
        <>
            {/* <div>
                <img src={Image1} className="d-block w-100 personal-image" alt="..." />

                <div className="image-text-auto">
                    <h1 className="about-route-head text-white">AUTO LOAN</h1>
                    <p className="text-start">
                        <Link className="about-route-home text-white" to="/"> HOME / </Link>
                        <span className="homeloan-page-r"> Auto Loan</span>
                    </p>
                </div>
            </div> */}

            <div class="auto-banner">
                <div class="container auto-banner-content">
                    <p className="text-start">
                    <h1 className="about-route-head mt-5">AUTO LOAN</h1>
                        <Link className="about-route-home" to="/">HOME / </Link>
                        <span className="homeloan-page-r"> Auto Loan</span>
                    </p>
                </div>
            </div>

        </>
    );
}

export default Auto_Loan_Image;
