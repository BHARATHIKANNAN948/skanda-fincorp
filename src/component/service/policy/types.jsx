import React from "react";
import './index.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAsterisk } from '@fortawesome/free-solid-svg-icons';
import Image1 from "../../../Assets/images/india01.jpg";
import Image2 from "../../../Assets/images/india02.jpg";
import Image3 from "../../../Assets/images/india4.jpg";
import Image4 from "../../../Assets/images/india5.jpg";

function Types_policies() {

    return (
        <>
            <h1 className="policy-header"><span className="text-primary">Different</span> Types of Life Insurance Policies in India</h1>

            <div className="row types-policy-conatiner p-5">
                <h1 className="types-policy-header text-start"><FontAwesomeIcon icon={faAsterisk} /> Term Insurance</h1>

                <div className="card col-md-12 p-4 border-0">
                    <div className="row">
                        <div className="col-md-3">
                            <img src={Image1} alt="bk" className="types-policy-imgs" height={'100px'} width={'250px'} />
                        </div>

                        <div className="col-md-9 text-start">
                            <h6><strong>Term Insurance</strong></h6>
                            <p>The purest and most affordable life insurance plan offers financial coverage to the
                                policyholder against the fixed premiums for a specific duration. In case of the
                                policyholder's untimely death, their nominee receives the life cover amount, as per
                                the chosen sum assured when buying the policy.</p>
                        </div>
                    </div>
                </div>

                <div className="card col-md-12 p-4 border-0 mt-4">
                    <div className="row">
                        <div className="col-md-3">
                            <img src={Image2} alt="bk" className="types-policy-imgs" height={'100px'} width={'250px'} />
                        </div>

                        <div className="col-md-9 text-start">
                            <a href="#" className="text-dark"><strong>Term Return of Primium (TROP)</strong></a>
                            <p>TROP(Term Return of Premium) is a variant of term insurance that offers a
                                Maturity benefit in the form of all the premiums paid being returned
                                (excluding GST) at the policy's maturity. In case of the policyholder’s
                                death during this term, the death benefit will be paid to the nominee
                                as usual.</p>
                        </div>
                    </div>
                </div>

                <div className="card col-md-12 p-4 border-0 mt-4">
                    <div className="row">
                        <div className="col-md-3">
                            <img src={Image3} alt="bk" className="types-policy-imgs" height={'100px'} width={'250px'} />
                        </div>

                        <div className="col-md-9 text-start">
                            <a href="#" className="text-dark"><strong>100% Refund of Primium at No Cost Term Insurance</strong></a>
                            <p>No-cost term insurance plans allow you to exit the plan early and receive all
                                the premiums paid till then at the termination of the policy. In case you do
                                not exit the plan, the policy continues and terminates as normal T&Cs.</p>
                        </div>
                    </div>
                </div>

                <div className="card col-md-12 p-4 border-0 mt-4">
                    <div className="row">
                        <div className="col-md-3">
                            <img src={Image4} alt="bk" className="types-policy-imgs" height={'100px'} width={'250px'} />
                        </div>

                        <div className="col-md-9 text-start">
                            <a href="#" className="text-dark"><strong>Whole Life Insurance</strong></a>
                            <p>Under Whole Life Insurance, the policyholder is covered till the age of 99/100
                                years. If you want to leave a legacy for your family, and ensure that they are
                                always financially covered, then Whole life Term Insurance is the best option
                                for you.</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row types-policy-conatiner-1 p-5 mt-4">
                <h1 className="types-policy-header-1 text-start"><FontAwesomeIcon icon={faAsterisk} /> Investment Plans</h1>

                <div className="card col-md-12 p-4 border-0">
                    <div className="row">
                        <div className="col-md-3">
                            <img src={Image1} alt="bk" className="types-policy-imgs" height={'100px'} width={'250px'} />
                        </div>

                        <div className="col-md-9 text-start">
                            <h6><strong>Market Linked Systematic Investment Plan (ULIP)</strong></h6>
                            <p>Unit linked investment plans (ULIPs) are unique market-linked life insurance
                                plans that provide dual benefits of wealth creation through investments
                                (in equity, debt or both) and a life insurance cover. High performing ULIPs
                                have shown 15-20% returns (tax free), making it a popular choice for medium
                                to long term investors.</p>
                        </div>
                    </div>
                </div>

                <div className="card col-md-12 p-4 border-0 mt-4">
                    <div className="row">
                        <div className="col-md-3">
                            <img src={Image2} alt="bk" className="types-policy-imgs" height={'100px'} width={'250px'} />
                        </div>

                        <div className="col-md-9 text-start">
                            <a href="#" className="text-dark"><strong>Guaranteed Return Plan (Endowment Policy)</strong></a>
                            <p>A guaranteed return plan or an endowment plan offers combined benefits of savings
                                and insurance. It helps you save systematically on a regular basis and receive
                                the maturity benefit on the survival of the policy term. These plans also
                                offer death benefits on the death of the policyholder during the policy term.</p>
                        </div>
                    </div>
                </div>

                <div className="card col-md-12 p-4 border-0 mt-4">
                    <div className="row">
                        <div className="col-md-3">
                            <img src={Image3} alt="bk" className="types-policy-imgs" height={'100px'} width={'250px'} />
                        </div>

                        <div className="col-md-9 text-start">
                            <a href="#" className="text-dark"><strong>Retirement Plans</strong></a>
                            <p>Retirement plans are long-term investments that allow customers to secure their
                                post-retirement life. With these plans, the customer has to pay the premiums
                                regularly or in one single go and can receive regular income immediately or
                                after a deferred waiting period. On the death of the life assured, the entire
                                premium paid is also returned to the nominee.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="card col-md-12 p-4 border-0 mt-4">
                    <div className="row">
                        <div className="col-md-3">
                            <img src={Image4} alt="bk" className="types-policy-imgs" height={'100px'} width={'250px'} />
                        </div>

                        <div className="col-md-9 text-start">
                            <a href="#" className="text-dark"><strong>Child Plan</strong></a>
                            <p>These plans are designed to enable financial security for children where the
                                returns on the investment help fulfill a child's future needs like education.
                                Child plans specifically ensure these remain intact even in your absence by
                                providing life cover to the nominee & funding the balance premiums through the
                                insurer, thus securing the financial future of the child.</p>
                        </div>
                    </div>
                </div>
            </div>

        </>

    );
}

export default Types_policies;
