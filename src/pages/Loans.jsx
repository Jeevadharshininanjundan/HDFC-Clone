import React from 'react';
import { Home, Car, User, Briefcase, GraduationCap } from 'lucide-react';

const Loans = () => {
    const loanTypes = [
        {
            title: "Personal Loan",
            icon: <User size={40} />,
            rate: "10.50%",
            desc: "Funds for all your needs. Instant disbursal for pre-approved customers."
        },
        {
            title: "Home Loan",
            icon: <Home size={40} />,
            rate: "8.35%",
            desc: "Turn your dream home into reality with attractive interest rates."
        },
        {
            title: "Car Loan",
            icon: <Car size={40} />,
            rate: "8.85%",
            desc: "Drive home your dream car with up to 100% funding."
        },
        {
            title: "Business Loan",
            icon: <Briefcase size={40} />,
            rate: "15.00%",
            desc: "Grow your business with collateral-free loans up to ₹ 40 Lakhs."
        },
        {
            title: "Education Loan",
            icon: <GraduationCap size={40} />,
            rate: "9.50%",
            desc: "Fund your higher studies in India or abroad with ease."
        }
    ];

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="text-center mb-12">
                <h1 className="text-3xl font-bold text-primary mb-4">Loans designed for you</h1>
                <p className="text-gray-600 max-w-2xl mx-auto">
                    Whether it is a new home, a car, or personal needs, we have a loan to suit every requirement with transparent processing and quick disbursals.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {loanTypes.map((loan, index) => (
                    <div key={index} className="bg-white p-6 rounded-lg shadow border border-gray-100 hover:shadow-lg transition group">
                        <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center text-primary mb-4 group-hover:bg-primary group-hover:text-white transition">
                            {loan.icon}
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 mb-2">{loan.title}</h3>
                        <div className="text-sm font-semibold text-secondary mb-3">Interest Rate starting @ {loan.rate} p.a.</div>
                        <p className="text-gray-600 mb-6 text-sm">{loan.desc}</p>

                        <div className="flex gap-2">
                            <button className="flex-1 bg-primary text-white py-2 rounded text-sm font-semibold hover:bg-blue-800 transition">Apply Online</button>
                            <button className="flex-1 border border-primary text-primary py-2 rounded text-sm font-semibold hover:bg-blue-50 transition">Details</button>
                        </div>
                    </div>
                ))}
            </div>

            {/* EMI Calculator Teaser */}
            <div className="mt-16 bg-gray-800 text-white rounded-xl p-8 flex flex-col md:flex-row items-center justify-between">
                <div className="mb-6 md:mb-0">
                    <h3 className="text-2xl font-bold mb-2">Calculate your EMI</h3>
                    <p className="text-gray-300">Plan your finances better with our easy-to-use EMI calculators.</p>
                </div>
                <button className="bg-secondary px-8 py-3 rounded text-white font-bold hover:bg-red-700 transition">
                    Check Now
                </button>
            </div>
        </div>
    );
};

export default Loans;
