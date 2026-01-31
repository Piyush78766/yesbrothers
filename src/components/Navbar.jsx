import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, HardHat } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Services', path: '/services' },
        { name: 'Features', path: '/features' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <nav className="bg-secondary text-white sticky top-0 z-50 shadow-lg border-b-4 border-primary">
            <div className="container mx-auto px-6">
                <div className="flex justify-between items-center h-20">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2 group">
                        <HardHat className="h-10 w-10 text-primary group-hover:rotate-12 transition-transform duration-300" />
                        <span className="text-2xl font-bold font-roboto tracking-tighter">
                            YES BROTHER <span className="text-primary">THEKEDAR</span>
                        </span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex space-x-8 items-center">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className="relative hover:text-primary transition-colors duration-300 font-medium uppercase text-sm tracking-wide group"
                            >
                                {link.name}
                                <span className="absolute left-0 bottom-[-4px] w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
                            </Link>
                        ))}
                        <Link
                            to="/contact"
                            className="bg-primary text-secondary px-6 py-2.5 rounded font-bold hover:bg-yellow-400 hover:shadow-[0_0_15px_rgba(249,168,37,0.5)] transition-all duration-300 uppercase text-sm translate-y-0 active:translate-y-1"
                        >
                            Get A Quote
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-white hover:text-primary focus:outline-none transition-colors">
                            {isOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isOpen && (
                    <div className="md:hidden pb-6 bg-secondary border-t border-gray-700 animate-in slide-in-from-top-2">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className="block py-3 px-4 hover:bg-gray-800 hover:text-primary transition-colors border-l-4 border-transparent hover:border-primary"
                                onClick={() => setIsOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
