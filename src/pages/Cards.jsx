import React from 'react';
import { CreditCard, CheckCircle } from 'lucide-react';

const Cards = () => {
    const creditCards = [
        {
            name: "Millennia Credit Card",
            image: "https://images.unsplash.com/photo-1534951009808-766178b47ef8?auto=format&fit=crop&w=800&q=80",
            features: ["5% CashBack on Amazon, Flipkart", "1% CashBack on offline spends", "8 Complimentary Airport Lounge access"]
        },
        {
            name: "Regalia Gold Credit Card",
            image: "https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?q=80&w=2070&auto=format&fit=crop",
            features: ["4X Reward Points on select channels", "Complimentary Club Vistara Silver Membership", "Global Airport Lounge Access"]
        },
        {
            name: "MoneyBack+ Credit Card",
            image: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=2070&auto=format&fit=crop",
            features: ["10X CashPoints on Amazon, BigBasket", "5X CashPoints on EMI spends", "Gift Voucher on quarterly spends"]
        }
    ];

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-primary mb-8 border-b pb-4">Credit & Debit Cards</h1>

            {/* Credit Cards Section */}
            <section className="mb-12">
                <h2 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
                    <CreditCard className="text-secondary" /> Credit Cards
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {creditCards.map((card, index) => (
                        <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition border border-gray-100 group">
                            <div className="h-48 overflow-hidden relative">
                                <img src={card.image} alt={card.name} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition"></div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-gray-800 mb-3">{card.name}</h3>
                                <ul className="space-y-2 mb-6">
                                    {card.features.map((feature, i) => (
                                        <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                                            <CheckCircle size={16} className="text-green-500 mt-0.5" />
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                                <button className="w-full bg-primary text-white py-2 rounded hover:bg-blue-800 transition font-semibold">
                                    Apply Now
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Debit Cards Section (Simplified) */}
            <section>
                <h2 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
                    <CreditCard className="text-secondary" /> Debit Cards
                </h2>
                <div className="bg-blue-50 p-8 rounded-lg border border-blue-100 flex flex-col md:flex-row items-center gap-8">
                    <div className="md:w-1/3 overflow-hidden rounded shadow-lg">
                        <img src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=2070&auto=format&fit=crop" alt="Debit Card" className="w-full h-full object-cover hover:scale-110 transition duration-500" />
                    </div>
                    <div className="md:w-2/3">
                        <h3 className="text-2xl font-bold text-gray-800 mb-3">Platinum Debit Card</h3>
                        <p className="text-gray-600 mb-4">
                            Experience power-packed banking with higher withdrawal limits, rewards on shopping, and insurance cover.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                            <div className="flex items-center gap-2 text-sm text-gray-700">
                                <CheckCircle size={16} className="text-primary" />
                                <span>CashBack of up to ₹ 750 / month</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-700">
                                <CheckCircle size={16} className="text-primary" />
                                <span>Personal Accident Death Cover of ₹ 10 Lakhs</span>
                            </div>
                        </div>
                        <button className="bg-secondary text-white py-2 px-6 rounded hover:bg-red-700 transition font-semibold">
                            Know More
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Cards;
