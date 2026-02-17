import React from 'react';
import Hero from '../components/Hero';
import QuickLinks from '../components/QuickLinks';
import { ChevronRight } from 'lucide-react';

const Home = () => {
    // Using a high-quality office building image as a background
    // This is a placeholder from Unsplash that looks like a modern bank HQs
    const bgImage = "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop";

    return (
        <div className="relative">
            {/* Background Image Container */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat fixed"
                style={{
                    backgroundImage: `url(${bgImage})`,
                    backgroundAttachment: 'fixed'
                }}
            >
                <div className="absolute inset-0 bg-white/90"></div> {/* Overlay to ensure text readability */}
            </div>

            {/* Content wrapper with relative positioning to sit on top of background */}
            <div className="relative z-10">
                <Hero />
                <QuickLinks />

                {/* Promotional Section */}
                <section className="container mx-auto px-4 py-12">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6 border-l-4 border-secondary pl-4">RECOMMENDED FOR YOU</h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Card 1 */}
                        <div className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden group cursor-pointer">
                            <div className="bg-blue-100 h-40 flex items-center justify-center text-blue-800 font-bold p-4 overflow-hidden relative">
                                <img src="https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?q=80&w=2070&auto=format&fit=crop" alt="Personal Loan" className="object-cover w-full h-full opacity-90 group-hover:scale-110 transition duration-500" />
                                <div className="absolute inset-0 bg-blue-900/20"></div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-primary transition">Personal Loan</h3>
                                <p className="text-sm text-gray-600 mb-4">Get funds for your personal needs instantly. Minimal documentation and quick approval.</p>
                                <div className="flex justify-between items-center mt-auto">
                                    <span className="text-xs font-semibold text-gray-500 uppercase">Apply in 10 secs</span>
                                    <div className="bg-gray-100 p-2 rounded-full group-hover:bg-primary group-hover:text-white transition">
                                        <ChevronRight size={16} />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Card 2 */}
                        <div className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden group cursor-pointer">
                            <div className="bg-green-100 h-40 flex items-center justify-center text-green-800 font-bold p-4 overflow-hidden relative">
                                <img src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=800&q=80" alt="Credit Card" className="object-cover w-full h-full opacity-90 group-hover:scale-110 transition duration-500" />
                                <div className="absolute inset-0 bg-green-900/20"></div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-primary transition">Credit Cards</h3>
                                <p className="text-sm text-gray-600 mb-4">Choose from a range of credit cards that offer you rewards, cashback, and exclusive privileges.</p>
                                <div className="flex justify-between items-center mt-auto">
                                    <span className="text-xs font-semibold text-gray-500 uppercase">Lifetime Free*</span>
                                    <div className="bg-gray-100 p-2 rounded-full group-hover:bg-primary group-hover:text-white transition">
                                        <ChevronRight size={16} />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Card 3 */}
                        <div className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden group cursor-pointer">
                            <div className="bg-purple-100 h-40 flex items-center justify-center text-purple-800 font-bold p-4 overflow-hidden relative">
                                <img src="https://images.unsplash.com/photo-1601597111158-2fceff292cdc?auto=format&fit=crop&w=800&q=80" alt="Savings Account" className="object-cover w-full h-full opacity-90 group-hover:scale-110 transition duration-500" />
                                <div className="absolute inset-0 bg-purple-900/20"></div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-primary transition">Savings Account</h3>
                                <p className="text-sm text-gray-600 mb-4">Open a savings account instantly with video KYC and enjoy a host of benefits.</p>
                                <div className="flex justify-between items-center mt-auto">
                                    <span className="text-xs font-semibold text-gray-500 uppercase">Go Digital</span>
                                    <div className="bg-gray-100 p-2 rounded-full group-hover:bg-primary group-hover:text-white transition">
                                        <ChevronRight size={16} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Ways to Bank Section */}
                <section className="bg-white/80 backdrop-blur-sm py-12 border-t border-gray-200">
                    <div className="container mx-auto px-4">
                        <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">WAYS TO BANK</h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                            <div className="p-4 hover:shadow-md rounded transition cursor-pointer bg-white">
                                <div className="w-16 h-16 bg-blue-50 rounded-full mx-auto flex items-center justify-center text-primary mb-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>
                                </div>
                                <h4 className="font-bold text-gray-700">NetBanking</h4>
                            </div>
                            <div className="p-4 hover:shadow-md rounded transition cursor-pointer bg-white">
                                <div className="w-16 h-16 bg-blue-50 rounded-full mx-auto flex items-center justify-center text-primary mb-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>
                                </div>
                                <h4 className="font-bold text-gray-700">MobileBanking</h4>
                            </div>
                            <div className="p-4 hover:shadow-md rounded transition cursor-pointer bg-white">
                                <div className="w-16 h-16 bg-blue-50 rounded-full mx-auto flex items-center justify-center text-primary mb-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                                </div>
                                <h4 className="font-bold text-gray-700">WatchBanking</h4>
                            </div>
                            <div className="p-4 hover:shadow-md rounded transition cursor-pointer bg-white">
                                <div className="w-16 h-16 bg-blue-50 rounded-full mx-auto flex items-center justify-center text-primary mb-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
                                </div>
                                <h4 className="font-bold text-gray-700">WhatsApp Banking</h4>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Home;
