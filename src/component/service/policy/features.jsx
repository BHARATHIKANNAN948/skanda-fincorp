import React from "react";
import './index.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPiggyBank ,faFileSignature,faSquareBinary,faThumbsUp,faPerson} from '@fortawesome/free-solid-svg-icons';
import { faNewspaper,faSackXmark,faSquarePersonConfined,faUser,faScaleUnbalanced} from '@fortawesome/free-solid-svg-icons';


function Services_Features() {

    return (
        <>
            <h1 className="policy-header"><span className="text-primary">Key Features</span> & <span
                className="text-primary">Benefits</span> of Life Insurance Policy</h1>
            <p>After understanding What is Life Insurance, let’s get into the details of features and benefits
                of life insurance policy:</p>

            <div className="row">

                <div className="col-md-6 text-start mt-4">
                    <FontAwesomeIcon icon={faPiggyBank} size="2x" className="feature-biggy" />
                    <h6 className="mt-4"><strong>Financial Security</strong></h6>
                    <p>The primary benefit of a life insurance policy is that it offers long term financial
                        protection to the policyholder’s family in case of an eventuality, like death, disability,
                        or illness of the policyholder. You can buy the best term insurance policy or life
                        insurance plans to secure your family’s financial future.</p>
                    <div className="d-flex gap-3">
                        <p className="feature-biggy-btn">TERM</p>
                        <p className="feature-biggy-btn-1">INVESMENT</p>
                    </div>
                </div>
                <div className="col-md-6 text-start mt-4">
                <FontAwesomeIcon icon={faFileSignature} size="2x" className="feature-biggy" />
                    <h6 className="mt-4"><strong>Guaranteed Returns</strong></h6>
                    <p>Life insurance plans guarantee that you receive a fixed amount after a specific term. The return
                        you get can help in paying the loan, child’s higher education, and other expenses..</p>
                    <div className="d-flex gap-3">
                        <p className="feature-biggy-btn">TERM</p>
                        <p className="feature-biggy-btn-1">INVESMENT</p>
                    </div>
                </div>

                <div className="col-md-6 text-start mt-4">
                <FontAwesomeIcon icon={faSquareBinary} size="2x" className="feature-biggy" />
                    <h6 className="mt-4"><strong>Wealth Creation</strong></h6>
                    <p>Certain types of life insurance policy plans, such as ULIP, endowment, or savings plans offer
                        wealth creation benefits along with protection benefits. You can choose the types of plans
                        based on your risk appetite and build a corpus for your future goals.</p>
                    <div className="d-flex gap-3">
                        <p className="feature-biggy-btn">TERM</p>
                        <p className="feature-biggy-btn-1">INVESMENT</p>
                    </div>
                </div>

                <div className="col-md-6 text-start mt-4">
                <FontAwesomeIcon icon={faThumbsUp}  size="2x" className="feature-biggy" />
                    <h6 className="mt-4"><strong>Flexible premium payment option</strong></h6>
                    <p>Policyholders can choose the frequency of premium payments as per their requirements. For example,
                        you can choose to pay premiums as a lump sum amount or pay them at periodic time periods like
                        monthly, quarterly, half-yearly, or yearly. You should use a life or term insurance calculator to
                        estimate the approximate premiums for your policy.</p>
                    <div className="d-flex gap-3">
                        <p className="feature-biggy-btn">TERM</p>
                        <p className="feature-biggy-btn-1">INVESMENT</p>
                    </div>
                </div>

                <div className="col-md-6 text-start mt-4">
                <FontAwesomeIcon icon={faNewspaper}  size="2x" className="feature-biggy" />
                    <h6 className="mt-4"><strong>Maturity Benefits</strong></h6>
                    <p>Depending on the type of life insurance policy, insurers may offer the applicable
                         benefit amount as maturity benefit at the end of the policy term. The maturity 
                         amount in different plans, like term return of premium plans, can also be the return
                          of premiums paid throughout the policy tenure.</p>
                    <div className="d-flex gap-3">
                        <p className="feature-biggy-btn">TERM</p>
                        <p className="feature-biggy-btn-1">INVESMENT</p>
                    </div>
                </div>

                <div className="col-md-6 text-start mt-4">
                <FontAwesomeIcon icon={faSquarePersonConfined} size="2x" className="feature-biggy" />
                    <h6 className="mt-4"><strong>Death Benefit</strong></h6>
                    <p>In case of any unfortunate event with the policyholder, the insurer provides financial 
                        benefit in the form of a death payout. The appointed nominee receives the entire sum 
                        assured plus the bonus accumulated over time.</p>
                    <div className="d-flex gap-3">
                        <p className="feature-biggy-btn">TERM</p>
                        <p className="feature-biggy-btn-1">INVESMENT</p>
                    </div>
                </div>

                <div className="col-md-6 text-start mt-4">
                <FontAwesomeIcon icon={faSackXmark}  size="2x" className="feature-biggy" />
                    <h6 className="mt-4"><strong>Tax Benefits</strong></h6>
                    <p>Policyholders can claim life insurance tax benefits on the premiums paid under sections
                         80C and 80D. They can also claim tax exemptions under section 10(10D) as per the 
                         prevailing tax laws.</p>
                    <div className="d-flex gap-3">
                        <p className="feature-biggy-btn">TERM</p>
                        <p className="feature-biggy-btn-1">INVESMENT</p>
                    </div>
                </div>

                <div className="col-md-6 text-start mt-4">
                <FontAwesomeIcon icon={faUser} size="2x" className="feature-biggy" />
                    <h6 className="mt-4"><strong>Riders</strong></h6>
                    <p>Riders such as critical illness, waiver of premium, etc. are add-ons to your current base
                         plan, which help customize the life insurance policy plan according to your specific
                          needs.</p>
                    <div className="d-flex gap-3">
                        <p className="feature-biggy-btn">TERM</p>
                        <p className="feature-biggy-btn-1">INVESMENT</p>
                    </div>
                </div>

                <div className="col-md-6 text-start mt-4">
                <FontAwesomeIcon icon={faScaleUnbalanced}  size="2x" className="feature-biggy text-start" />
                    <h6 className="mt-4"><strong>Loan Facility</strong></h6>
                    <p>Certain life insurance plans provide the option of a loan and allow the policyholder
                         to borrow some percentage of the plan value or the sum assured, depending on the policy
                          T&Cs.</p>
                        <p className="feature-biggy-btn-1 d-inline">INVESMENT</p>
                </div>

                <div className="col-md-6 text-start mt-4">
                <FontAwesomeIcon icon={faPerson} size="2x" className="feature-biggy" />
                    <h6 className="mt-4"><strong>Retirement Planning</strong></h6>
                    <p>Annuity-based life insurance plans give a monthly pension to the policyholder on maturity
                         and help plan a secured retirement.</p>
                        <p className="feature-biggy-btn-1 d-inline">INVESMENT</p>
                </div>

            </div>
        </>
    )
}

export default Services_Features;