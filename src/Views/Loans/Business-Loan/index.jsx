import React, { useState, useEffect } from "react";
import Navbar from "../../../component/navbar";
// import './index.css';
import Title from "../../../component/title";
import Footer from "../../../component/footer";
import Business_Loan_Image from "../../../component/Loans/Business-Loan";
import Business_Loan_Apply from "../../../component/Loans/Business-Loan/apply";
import Loading from "../../../component/loading";

function Business_Loan() {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timeout = setTimeout(() => {
            setIsLoading(false);
        }, 500);

        return () => clearTimeout(timeout);
    }, []);

    return (
        <>

            <Title title="Business Loan | Skanda Fincorp">

                <Navbar />

                <Business_Loan_Image />
                {isLoading ? (
                    <Loading />
                ) : (
                    <>
                        <div className="container mt-4 mb-4">

                            <Business_Loan_Apply />

                        </div>

                        <Footer />
                    </>
                )}

            </Title>

        </>
    )
}

export default Business_Loan;