import React from 'react';
import { Link } from 'react-router-dom';
import { CreditCard, Wallet, Landmark, TrendingUp, ShieldCheck, FileText, Smartphone, Monitor } from 'lucide-react';

const links = [
    { icon: <CreditCard size={32} />, label: "Cards", color: "text-blue-600", path: "/cards" },
    { icon: <Wallet size={32} />, label: "Accounts", color: "text-green-600", path: "/" },
    { icon: <Landmark size={32} />, label: "Loans", color: "text-red-600", path: "/loans" },
    { icon: <TrendingUp size={32} />, label: "Invest", color: "text-purple-600", path: "/" },
    { icon: <ShieldCheck size={32} />, label: "Insure", color: "text-orange-600", path: "/" },
    { icon: <FileText size={32} />, label: "Pay", color: "text-teal-600", path: "/" },
    { icon: <Smartphone size={32} />, label: "Contact", color: "text-indigo-600", path: "/contact" },
    { icon: <Monitor size={32} />, label: "NetBanking", color: "text-gray-800", path: "/login" },
];

const QuickLinks = () => {
    return (
        <section className="bg-white shadow-lg rounded-xl -mt-10 container mx-auto relative z-20 p-6 md:p-8 mb-12 max-w-5xl">
            <h3 className="text-center text-gray-500 font-semibold mb-6 uppercase tracking-wider text-sm">Quick Access</h3>
            <div className="grid grid-cols-4 md:grid-cols-8 gap-6 text-center">
                {links.map((link, index) => (
                    <Link to={link.path} key={index} className="flex flex-col items-center gap-2 group cursor-pointer">
                        <div className={`p-4 rounded-full bg-gray-50 group-hover:bg-white group-hover:shadow-md transition duration-300 ${link.color}`}>
                            {link.icon}
                        </div>
                        <span className="text-xs md:text-sm font-medium text-gray-700 group-hover:text-primary transition">{link.label}</span>
                    </Link>
                ))}
            </div>
        </section>
    );
};

export default QuickLinks;
