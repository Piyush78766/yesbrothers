import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check } from 'lucide-react';
import { usePopup } from '../context/PopupContext';

const Popup = () => {
    const { isOpen, closePopup } = usePopup();
    const [submitted, setSubmitted] = useState(false);

    // Auto-open logic moved to App.jsx or handled via useEffect there if needed, 
    // but better to keep it controlled via context.

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => {
            closePopup();
            setSubmitted(false);
        }, 3000);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
                >
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0, y: 50 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.8, opacity: 0, y: 50 }}
                        className="bg-white rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden relative"
                    >
                        <button
                            onClick={closePopup}
                            className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors z-10"
                        >
                            <X className="h-6 w-6" />
                        </button>

                        <div className="flex flex-col md:flex-row h-full">
                            {/* Image Side */}
                            <div className="hidden md:flex w-2/5 bg-secondary relative overflow-hidden items-center justify-center text-center p-8">
                                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80')] bg-cover bg-center opacity-30"></div>
                                <div className="relative z-10">
                                    <h3 className="text-white font-bold text-3xl font-roboto mb-2 leading-tight">
                                        Get Your <br /> <span className="text-primary">Free Quote</span>
                                    </h3>
                                    <p className="text-gray-300 text-sm mt-4">Expert construction services tailored to your needs. Valid for a limited time.</p>
                                </div>
                            </div>

                            {/* Form Side */}
                            <div className="w-full md:w-3/5 p-8 md:p-10">

                                {submitted ? (
                                    <div className="flex flex-col items-center justify-center h-full py-10 space-y-4">
                                        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                                            <Check className="h-10 w-10 text-green-600" />
                                        </div>
                                        <h3 className="text-3xl font-bold text-secondary">Thank You!</h3>
                                        <p className="text-center text-gray-600">Our team will be in touch shortly to discuss your project.</p>
                                    </div>
                                ) : (
                                    <>
                                        <h2 className="text-3xl font-bold text-secondary mb-2 font-roboto">Start Your Project</h2>
                                        <p className="text-gray-500 mb-8">Complete the form below and we'll contact you within 24 hours.</p>

                                        <form onSubmit={handleSubmit} className="space-y-5">
                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-1">Name</label>
                                                    <input type="text" className="w-full px-4 py-3 border border-gray-300 rounded focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all placeholder-gray-300" required placeholder="John Doe" />
                                                </div>
                                                <div>
                                                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-1">Phone</label>
                                                    <input type="tel" className="w-full px-4 py-3 border border-gray-300 rounded focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all placeholder-gray-300" required placeholder="(555) ... " />
                                                </div>
                                            </div>

                                            <div>
                                                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-1">Service Needed</label>
                                                <select className="w-full px-4 py-3 border border-gray-300 rounded focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all bg-white text-gray-700">
                                                    <option>Construction</option>
                                                    <option>Home Renovation</option>
                                                    <option>Plumbing & Electrical</option>
                                                    <option>Tiling & Flooring</option>
                                                    <option>Cleaning Services</option>
                                                    <option>Repair & Maintenance</option>
                                                </select>
                                            </div>
                                            <button type="submit" className="w-full bg-primary text-secondary font-bold py-4 rounded hover:bg-yellow-400 hover:shadow-lg transition-all uppercase tracking-widest text-sm">
                                                Submit Information
                                            </button>
                                        </form>
                                    </>
                                )}
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default Popup;
