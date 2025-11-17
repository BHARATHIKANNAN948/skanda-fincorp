import React from "react";
import './index.css';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faLocationDot, faPhone } from "@fortawesome/free-solid-svg-icons";

function Contact_text() {

    return (
        <>
            <div className="row mt-5">
                <div className="contact-left-content col-md-6">
                    <h5 className="contact-left-title text-start">GET IN TOUCH</h5>
                    <h1 className="contact-left-subtitle text-start">Contact Details</h1>
                    <hr className="contact-left-line " />
                    <p className="contact-left-parag">If you are interested in working with us then please drop us a line, we would love to hear from you.</p>
                   
                    <p className="contact-left-deatils-address"><FontAwesomeIcon icon={faLocationDot} className="contact-left-details-icon" />  Address Yourstreet Street, TN , India</p>
                    <p className="contact-left-details">
                        <FontAwesomeIcon icon={faEnvelope} className="contact-left-details-icon" /> <a href="mailto:skandafincorp@example.com" className="contact-link">
                            skandafincorp@example.com
                        </a>
                    </p>
                    <p className="contact-left-details">
                        <FontAwesomeIcon icon={faPhone} className="contact-left-details-icon" /> <a href="tel:+910000000000" className="contact-link">
                            +91 000 000 0000
                        </a>
                    </p>
                </div>
                {/* Right Section */}
                <div className="contact-right-content col-md-6">
                    <h5 className="contact-right-title text-start">CONTACT US</h5>
                    <h1 className="contact-right-subtitle text-start">Drop Us A Line</h1>
                    <hr className="contact-right-line" />
                    <form className="contact-form">
                        <div className="mb-3">
                            <label for="Name" className="form-label">Name</label>
                            <input
                                type="text"
                                className="form-control contact-form-input"
                                placeholder="FullName *"
                                required
                            />
                        </div>
                        <div className="mb-3">
                            <label for="email" className="form-label">Email</label>
                            <input
                                type="email"
                                className="form-control contact-form-input"
                                placeholder="E-mail *"
                                required
                            />
                        </div>
                        <div className="mb-3">
                            <label for="Your Message" className="form-label">Your Message</label>
                            <textarea
                                className="form-control contact-form-input"
                                placeholder=" Enter the Message"
                                rows="5"
                                required
                            ></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary contact-form-submit">
                            SEND MESSAGE
                        </button>
                    </form>
                </div>
            </div>
        </>
    );
}

export default Contact_text;