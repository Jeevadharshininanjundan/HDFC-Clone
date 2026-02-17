import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, Search, X, ChevronDown, User, Grid } from 'lucide-react';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="bg-white shadow-md sticky top-0 z-50">
            {/* Top Bar */}
            <div className="bg-gray-100 text-xs py-1 px-4 hidden md:flex justify-end gap-4 text-gray-600 border-b border-gray-200">
                <a href="#" className="hover:text-primary">Personal</a>
                <a href="#" className="hover:text-primary">NRI</a>
                <a href="#" className="hover:text-primary">SME</a>
                <a href="#" className="hover:text-primary">Wholesale</a>
                <a href="#" className="hover:text-primary">Agri</a>
            </div>

            {/* Main NavBar */}
            <div className="container mx-auto px-4 py-3 flex justify-between items-center">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2">
                    <div className="bg-primary text-white p-1 font-bold text-xl rounded">HDFC BANK</div>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-700">
                    <div className="relative group cursor-pointer hover:text-primary flex items-center gap-1">
                        PAY <ChevronDown size={14} />
                    </div>
                    <div className="relative group cursor-pointer hover:text-primary flex items-center gap-1">
                        SAVE <ChevronDown size={14} />
                    </div>
                    <div className="relative group cursor-pointer hover:text-primary flex items-center gap-1">
                        INVEST <ChevronDown size={14} />
                    </div>
                    <div className="relative group cursor-pointer hover:text-primary flex items-center gap-1">
                        BORROW <ChevronDown size={14} />
                    </div>
                    <div className="relative group cursor-pointer hover:text-primary flex items-center gap-1">
                        INSURE <ChevronDown size={14} />
                    </div>
                    <div className="relative group cursor-pointer hover:text-primary flex items-center gap-1">
                        OFFERS <ChevronDown size={14} />
                    </div>
                </nav>

                {/* Right Actions */}
                <div className="flex items-center gap-4">
                    <div className="relative hidden md:block">
                        <input
                            type="text"
                            placeholder="Search"
                            className="border border-gray-300 rounded-full py-1.5 px-3 pr-8 text-sm focus:outline-none focus:border-primary w-40 lg:w-64"
                        />
                        <Search className="absolute right-2 top-1.5 text-gray-400" size={16} />
                    </div>

                    <Link to="/login" className="hidden md:flex items-center gap-2 bg-secondary text-white px-4 py-2 rounded text-sm font-semibold hover:bg-red-700 transition">
                        LOGIN <User size={16} />
                    </Link>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-gray-700"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg">
                    <div className="flex flex-col p-4 gap-4 text-gray-700 font-medium">
                        <a href="#" className="py-2 border-b border-gray-100">PAY</a>
                        <a href="#" className="py-2 border-b border-gray-100">SAVE</a>
                        <a href="#" className="py-2 border-b border-gray-100">INVEST</a>
                        <a href="#" className="py-2 border-b border-gray-100">BORROW</a>
                        <a href="#" className="py-2 border-b border-gray-100">INSURE</a>
                        <a href="#" className="py-2 border-b border-gray-100">OFFERS</a>
                        <Link to="/login" className="bg-secondary text-center text-white py-2 rounded mt-2">LOGIN</Link>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Header;
