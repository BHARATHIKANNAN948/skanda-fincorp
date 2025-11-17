import React, { useState, useEffect } from "react";
import Navbar from "../../../component/navbar";
// import './index.css';
import Title from "../../../component/title";
import Footer from "../../../component/footer";
import Machinery_Loan_Image from "../../../component/Loans/Machinery-Loan";
import Machinery_Loan_Apply from "../../../component/Loans/Machinery-Loan/apply";
import Loading from "../../../component/loading";

function Machinery_Loan() {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timeout = setTimeout(() => {
            setIsLoading(false);
        }, 500);

        return () => clearTimeout(timeout);
    }, []);

    return (
        <>

            <Title title="Machinery Loan | Skanda Fincorp">

                <Navbar />

                <Machinery_Loan_Image />
                {isLoading ? (
                    <Loading />
                ) : (
                    <>
                        <div className="container mt-4 mb-4">

                            <Machinery_Loan_Apply />

                        </div>

                        <Footer />
                    </>
                )}
            </Title>

        </>
    )
}

export default Machinery_Loan;