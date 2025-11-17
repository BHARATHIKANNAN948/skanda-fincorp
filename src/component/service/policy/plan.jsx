import React, { useState } from "react";
import './index.css';
import Image1 from "../../../Assets/images/plan-policy3.png";
import Image2 from "../../../Assets/images/plan-policy4.jpg";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUmbrella, faMoneyBillTrendUp, faChild, faWallet } from '@fortawesome/free-solid-svg-icons';

function Plans() {

    return (
        <>
            <h1 className="policy-header">Insurance Plans</h1>

            <div className="row mt-4">

                <div className="card col-md-6 text-start plan-card">
                    <div className="d-flex">
                        <div className="col-md-10">
                            <p className="plan-card-head-1">TERM INSURANCE</p>
                            <p className="plan-card-head-2">Life Cover For Family’s Protection</p>
                        </div>
                        <div className="col-md-2 mt-3">
                            <img src={Image1} alt="bk" height={'50px'} width={'100px'} />
                        </div>

                    </div>

                    <p className="mt-4 plan-card-content">Ensure your family's financial protection with ‘Term Insurance Plans’ and secure large
                        sum assured at affordable premiums. The amount is paid to your family/nominee in case
                        of your unfortunate demise during the policy term, providing them with a reliable
                        financial backup in case of your absence.</p>

                    <div className="d-flex mt-4">
                        <div className="col-md-6">
                            <p><FontAwesomeIcon icon={faUmbrella} className="plan-icon-design"/> Return of Premium</p>
                            <p><FontAwesomeIcon icon={faMoneyBillTrendUp} className="plan-icon-design"/> Tax Benefits </p>
                        </div>
                        <div className="col-md-6">
                            <p>  <FontAwesomeIcon icon={faChild} className="plan-icon-design"/> Critical Illness Cover</p>
                            <p>  <FontAwesomeIcon icon={faWallet} className="plan-icon-design"/> Affordable Premiums</p>
                        </div>
                    </div>

                </div>

                <div className="card col-md-6 text-start plan-card-2">
                    <div className="d-flex">
                        <div className="col-md-10">
                            <p className="plan-card-head-1">INVESTMENT PLAN</p>
                            <p className="plan-card-head-3">Life Cover With Wealth Creation</p>
                        </div>
                        <div className="col-md-2 mt-3">
                            <img src={Image2} alt="bk" height={'50px'} width={'100px'} />
                        </div>
                    </div>

                    <p className="mt-4">Choose an ‘Investment Plan’ to fulfil financial goals like providing higher education
                        for your child or ensuring stable income post-retirement. Best suited for someone
                        looking to build wealth through market-linked/guaranteed return plans for the future
                        while getting long-term protection via in-build life cover.</p>

                    <div className="d-flex mt-4">
                        <div className="col-md-6">
                            <p><FontAwesomeIcon icon={faUmbrella} className="plan-icon-design-1"/> Long Term Wealth Growth</p>
                            <p><FontAwesomeIcon icon={faMoneyBillTrendUp} className="plan-icon-design-1"/> Tax Benefits </p>
                        </div>
                        <div className="col-md-6">
                            <p>  <FontAwesomeIcon icon={faChild} className="plan-icon-design-1"/> Guaranteed Payouts</p>
                            <p>  <FontAwesomeIcon icon={faWallet} className="plan-icon-design-1"/> Return of Premium</p>
                        </div>
                    </div>
                </div>

            </div>

        </>

    );
}

export default Plans;
