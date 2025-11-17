import React from "react";
import './index.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMoneyCheckDollar, faHandHoldingDollar, faFloppyDisk } from '@fortawesome/free-solid-svg-icons';

function Service_Work() {

    return (
        <>
            <div className="container p-4">

                <h1 className="policy-header">How Does Life Insurance Policy <span className="text-primary">Work</span>?</h1>

                <div className="row gap-3 d-flex justify-content-center mt-4 text-start">

                    <p className="col-md-9 work-head-con d-flex justify-content-center mt-4">
                        While buying any life insurance, it is important to understand how life insurance works and
                        how your nominee can get the policy benefits. Good understanding of this product will help
                        you decide the frequency of premium payment, sum assured and the payout plan.</p>

                    <div className="card col-md-3 border-0 p-4 mb-4">
                        <FontAwesomeIcon icon={faMoneyCheckDollar} size="2x" className="feature-biggy text-start" />
                        <h4 className="work-card-header mt-3">Buy Life Insurance</h4>
                        <p className="work-card-content mt-2">Take sufficient time to choose the right life insurance plan, requesting life insurance
                            quotes based on your financial preference. While the best term insurance plans
                            provide flexibility, the ultimate decision, encompassing factors like plan tenure
                            and premium, rests with you, allowing for online or offline purchases based on your
                            preference.</p>
                    </div>

                    <div className="card col-md-3 border-0 p-4 mb-4">
                        <FontAwesomeIcon icon={faHandHoldingDollar} size="2x" className="feature-biggy text-start" />
                        <h4 className="work-card-header mt-3">Premium Payment</h4>
                        <p className="work-card-content mt-2">As mentioned in the life insurance contract, you need to pay
                            a consistently predetermined amount of premiums for continued coverage of the policy.
                            You can choose to pay these premiums in your preferred mode and duration of the policy.
                            You can use a life or term insurance calculator to estimate the premiums you need to pay for
                            the desired life cover.</p>
                    </div>

                    <div className="card col-md-3 border-0 p-4 mb-4">
                        <FontAwesomeIcon icon={faFloppyDisk} size="2x" className="feature-biggy text-start" />
                        <h4 className="work-card-header mt-3">Claim Filing</h4>
                        <p className="work-card-content mt-2">In the final stage of a life insurance plan, the nominee receives
                            the life cover on the death of the life assured. This is done by submitting the duly filled claim
                            form and necessary documents, following verification by the insurer. Plans with a premium return
                            option offer the life assured a refund of all premiums if they survive the policy term, allowing
                            them to fulfil various life goals..</p>
                    </div>

                </div>


            </div>

        </>
    )
}

export default Service_Work;