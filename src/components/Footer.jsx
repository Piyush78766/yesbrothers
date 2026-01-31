import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, Hammer } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-secondary text-gray-300 pt-16 pb-8 border-t-4 border-primary">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

                    {/* Company Info */}
                    <div>
                        <div className="flex items-center space-x-2 mb-6 text-white">
                            <Hammer className="h-8 w-8 text-primary" />
                            <span className="text-xl font-bold font-roboto">YES BROTHER <span className="text-primary">THEKEDAR</span></span>
                        </div>
                        <p className="text-sm leading-relaxed mb-6">
                            Best Services In Shimla. Civil Contractor & Home Builder.
                            Available at Labor and Material Rates.
                        </p>
                        <div className="flex space-x-4">
                            <SocialIcon Icon={Facebook} />
                            <SocialIcon Icon={Twitter} />
                            <SocialIcon Icon={Instagram} />
                            <SocialIcon Icon={Linkedin} />
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white text-lg font-bold mb-6 font-roboto relative inline-block">
                            Quick Links
                            <span className="absolute bottom-[-8px] left-0 w-12 h-1 bg-primary"></span>
                        </h3>
                        <ul className="space-y-3">
                            <FooterLink to="/" text="Home" />
                            <FooterLink to="/about" text="About Us" />
                            <FooterLink to="/features" text="Features" />
                            <FooterLink to="/contact" text="Contact Us" />
                            <FooterLink to="/services" text="Our Services" />
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="text-white text-lg font-bold mb-6 font-roboto relative inline-block">
                            Our Services
                            <span className="absolute bottom-[-8px] left-0 w-12 h-1 bg-primary"></span>
                        </h3>
                        <ul className="space-y-3">
                            <FooterLink to="/services" text="Construction" />
                            <FooterLink to="/services" text="Renovation" />
                            <FooterLink to="/services" text="Architecture" />
                            <FooterLink to="/services" text="Electrical" />
                            <FooterLink to="/services" text="Plumbing" />
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-white text-lg font-bold mb-6 font-roboto relative inline-block">
                            Contact Info
                            <span className="absolute bottom-[-8px] left-0 w-12 h-1 bg-primary"></span>
                        </h3>
                        <ul className="space-y-4">
                            <li className="flex items-start space-x-3">
                                <MapPin className="h-5 w-5 text-primary mt-1" />
                                <span>Shimla, Himachal Pradesh</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Phone className="h-5 w-5 text-primary" />
                                <span>+91 89888 02785, +91 78340 97686</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Mail className="h-5 w-5 text-primary" />
                                <span>yesbrotherthekedar@gmail.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-700 mt-12 pt-8 text-center text-sm">
                    <p>&copy; {new Date().getFullYear()} Yes Brother Thekedar. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

const SocialIcon = ({ Icon }) => (
    <a href="#" className="bg-gray-700 p-2 rounded-full hover:bg-primary hover:text-secondary transition-all duration-300">
        <Icon className="h-5 w-5" />
    </a>
);

const FooterLink = ({ to, text }) => (
    <li>
        <Link to={to} className="hover:text-primary transition-colors duration-300 flex items-center">
            <span className="mr-2 text-primary">›</span> {text}
        </Link>
    </li>
);

export default Footer;
