import React from 'react';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

const Contact = () => {
    return (
        <div className="bg-gray-50">
            <div className="bg-secondary text-white py-20">
                <div className="container mx-auto px-6 text-center">
                    <h1 className="text-5xl font-bold font-roboto mb-4">Contact Us</h1>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto">Get in touch for a free consultation or quote.</p>
                </div>
            </div>

            <div className="container mx-auto px-6 py-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

                    {/* Contact Form */}
                    <div className="bg-white p-10 rounded-xl shadow-lg">
                        <h2 className="text-3xl font-bold text-secondary mb-6 font-roboto">Send Us A Message</h2>
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Your Name</label>
                                    <input type="text" className="w-full px-4 py-3 border border-gray-300 rounded focus:ring-2 focus:ring-primary focus:border-transparent outline-none" placeholder="John Doe" />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number</label>
                                    <input type="tel" className="w-full px-4 py-3 border border-gray-300 rounded focus:ring-2 focus:ring-primary focus:border-transparent outline-none" placeholder="(555) 000-0000" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                                <input type="email" className="w-full px-4 py-3 border border-gray-300 rounded focus:ring-2 focus:ring-primary focus:border-transparent outline-none" placeholder="john@example.com" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Service Interested</label>
                                <select className="w-full px-4 py-3 border border-gray-300 rounded focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-white">
                                    <option>General Construction</option>
                                    <option>Renovation</option>
                                    <option>Plumbing</option>
                                    <option>Electrical</option>
                                    <option>Other</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Message</label>
                                <textarea className="w-full px-4 py-3 border border-gray-300 rounded focus:ring-2 focus:ring-primary focus:border-transparent outline-none h-32" placeholder="Tell us about your project..."></textarea>
                            </div>
                            <button className="w-full bg-primary text-secondary font-bold py-4 rounded hover:bg-yellow-400 transition shadow-lg uppercase tracking-widest">
                                Submit Request
                            </button>
                        </form>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-8">
                        <div className="bg-white p-8 rounded-xl shadow-md border-l-4 border-primary flex items-start space-x-4">
                            <div className="bg-secondary p-3 rounded-full text-primary">
                                <MapPin className="h-6 w-6" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-secondary mb-1">Visit Us</h3>
                                <p className="text-gray-600">Shimla, Himachal Pradesh</p>
                            </div>
                        </div>

                        <div className="bg-white p-8 rounded-xl shadow-md border-l-4 border-primary flex items-start space-x-4">
                            <div className="bg-secondary p-3 rounded-full text-primary">
                                <Phone className="h-6 w-6" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-secondary mb-1">Call Us</h3>
                                <p className="text-gray-600">+91 89888 02785<br />+91 78340 97686</p>
                            </div>
                        </div>

                        <div className="bg-white p-8 rounded-xl shadow-md border-l-4 border-primary flex items-start space-x-4">
                            <div className="bg-secondary p-3 rounded-full text-primary">
                                <Mail className="h-6 w-6" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-secondary mb-1">Email Us</h3>
                                <p className="text-gray-600">yesbrotherthekedar@gmail.com</p>
                            </div>
                        </div>

                        <div className="bg-white p-8 rounded-xl shadow-md border-l-4 border-primary flex items-start space-x-4">
                            <div className="bg-secondary p-3 rounded-full text-primary">
                                <Clock className="h-6 w-6" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-secondary mb-1">Working Hours</h3>
                                <p className="text-gray-600">Mon - Fri: 8:00 AM - 6:00 PM<br />Sat: 9:00 AM - 1:00 PM</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
