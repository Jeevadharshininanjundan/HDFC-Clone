import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Youtube } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-gray-100 border-t border-gray-200 mt-auto pt-10 pb-6 text-gray-600 text-sm">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-8">
                    <div>
                        <h4 className="font-bold text-gray-800 mb-4">ABOUT US</h4>
                        <ul className="space-y-2">
                            <li><a href="#" className="hover:text-primary">Overview</a></li>
                            <li><a href="#" className="hover:text-primary">Investor Relations</a></li>
                            <li><a href="#" className="hover:text-primary">Careers</a></li>
                            <li><a href="#" className="hover:text-primary">News Room</a></li>
                            <li><a href="#" className="hover:text-primary">Corporate Governance</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-800 mb-4">USEFUL LINKS</h4>
                        <ul className="space-y-2">
                            <li><a href="#" className="hover:text-primary">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-primary">Terms & Conditions</a></li>
                            <li><a href="#" className="hover:text-primary">Site Map</a></li>
                            <li><a href="#" className="hover:text-primary">Important Notices</a></li>
                            <li><a href="#" className="hover:text-primary">Security</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-800 mb-4">RESOURCES</h4>
                        <ul className="space-y-2">
                            <li><a href="#" className="hover:text-primary">Rates</a></li>
                            <li><a href="#" className="hover:text-primary">Fees & Charges</a></li>
                            <li><a href="#" className="hover:text-primary">Forms Center</a></li>
                            <li><a href="#" className="hover:text-primary">Videos</a></li>
                            <li><a href="#" className="hover:text-primary">Brochures</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-800 mb-4">CALCULATORS</h4>
                        <ul className="space-y-2">
                            <li><a href="#" className="hover:text-primary">Personal Loan EMI Calculator</a></li>
                            <li><a href="#" className="hover:text-primary">Car Loan EMI Calculator</a></li>
                            <li><a href="#" className="hover:text-primary">Home Loan EMI Calculator</a></li>
                            <li><a href="#" className="hover:text-primary">FD Calculator</a></li>
                            <li><a href="#" className="hover:text-primary">RD Calculator</a></li>
                        </ul>
                    </div>
                    <div className="col-span-2 md:col-span-4 lg:col-span-1">
                        <h4 className="font-bold text-gray-800 mb-4">CONNECT WITH US</h4>
                        <div className="flex gap-4 mb-4">
                            <a href="#" className="text-gray-500 hover:text-blue-600"><Facebook size={20} /></a>
                            <a href="#" className="text-gray-500 hover:text-blue-400"><Twitter size={20} /></a>
                            <a href="#" className="text-gray-500 hover:text-pink-600"><Instagram size={20} /></a>
                            <a href="#" className="text-gray-500 hover:text-blue-700"><Linkedin size={20} /></a>
                            <a href="#" className="text-gray-500 hover:text-red-600"><Youtube size={20} /></a>
                        </div>
                        <p className="text-xs text-gray-500">
                            Call us: <span className="font-bold">1800 1600 / 1800 2600</span>
                        </p>
                    </div>
                </div>

                <div className="border-t border-gray-300 pt-6 text-center text-xs text-gray-500">
                    <p>&copy; {new Date().getFullYear()} HDFC Bank Ltd. All rights reserved.</p>
                    <p className="mt-2">Use of this website is subject to terms and conditions.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
