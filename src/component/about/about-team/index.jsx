import React from "react";
import './index.css';
import Image1 from "../../../Assets/images/team1.png";
import Image2 from "../../../Assets/images/team2.png";
import Image3 from "../../../Assets/images/team3.png";

function About_Team() {

    return (
        <>
         <div className="about-team-container">
            <div className="mt-4 mb-4">
                <p className="about-card-box">Our Team</p>
                <h1 className="about-card-heater mt-2">Exclusive Team</h1>
            </div>

            <div className="row">
                <div class="card col-md-4 border-0 mb-4">
                    <img src={Image1} class="card-img-top" alt="..." width='200px' height='300px' />
                    <div class="card-body">
                        <p class="card-text">Sk</p>
                    </div>
                </div>

                <div class="card col-md-4 border-0 mb-4">
                    <img src={Image2} class="card-img-top" alt="..." width='200px' height='300px' />
                    <div class="card-body">
                        <p class="card-text">Sk</p>
                    </div>
                </div>

                <div class="card col-md-4 border-0 mb-4">
                    <img src={Image3} class="card-img-top" alt="..." width='200px' height='300px' />
                    <div class="card-body">
                        <p class="card-text">Sk</p>
                    </div>
                </div>

            </div>
        </div>
        </>
    )
}

export default About_Team;