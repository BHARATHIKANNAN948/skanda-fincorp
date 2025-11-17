import React, { useState, useEffect } from "react";
import Navbar from "../../../component/navbar";
// import './index.css';
import Title from "../../../component/title";
import Footer from "../../../component/footer";
import Education_Loan_Apply from "../../../component/Loans/Education-Loan/apply";
import PrivateCheque from "../../../component/Loans/PrivateCheque-Loan";
import Private_Cheque_apply from "../../../component/Loans/PrivateCheque-Loan/apply";
import Loading from "../../../component/loading";

function Private_Cheque() {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timeout = setTimeout(() => {
            setIsLoading(false);
        }, 500);

        return () => clearTimeout(timeout);
    }, []);

    return (
        <>

            <Title title="Education Loan | Skanda Fincorp">

                <Navbar />

                <PrivateCheque />
                {isLoading ? (
                    <Loading />
                ) : (
                    <>
                        <div className="container mt-4 mb-4">
                            <Private_Cheque_apply />
                        </div>

                        <Footer />
                    </>
                )}
            </Title>

        </>
    )
}

export default Private_Cheque;