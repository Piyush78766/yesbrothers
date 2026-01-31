import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { usePopup } from '../context/PopupContext';
import { ArrowRight, Wrench, Home as HomeIcon, Hammer, Droplet, Zap, Ruler, CheckCircle, X } from 'lucide-react';
import heroImg from '../assets/hero_construction.png';
import renoImg from '../assets/renovation_interior.png';
import toolsImg from '../assets/worker_tools.png';
import serviceConstructionImg from '../assets/hero_construction.png';
import serviceRenoImg from '../assets/renovation_interior.png';
import servicePlumbingImg from '../assets/service_plumbing.png';
import serviceElectricalImg from '../assets/service_electrical.png';
import servicePaintingImg from '../assets/service_painting.png';
import serviceTilingImg from '../assets/service_tiling.png';

const Home = () => {
    const { openPopup } = usePopup();
    const [selectedService, setSelectedService] = useState(null);

    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const fadeInUp = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    };
    // Services Config
    const homeServices = [
        {
            id: 1,
            title: "Civil Construction",
            img: serviceConstructionImg,
            desc: "Expert civil works, structural building, and full-scale construction.",
            details: "We provide complete civil construction services including foundation, framing, roofing, and finishing. Our team ensures structural integrity and adheres to all safety regulations."
        },
        {
            id: 2,
            title: "Renovation",
            img: serviceRenoImg,
            desc: "Transforming interiors with modern designs and premium finish.",
            details: "Full home renovation services ranging from kitchen and bath remodels to complete structural changes. We modernize your space with the latest trends."
        },
        {
            id: 3,
            title: "Plumbing Services",
            img: servicePlumbingImg,
            desc: "Complete pipe installation, leak repairs, and drainage systems.",
            details: "Licensed plumbing services for residential and commercial properties. We handle leaks, pipe installation, water heater repair, and drainage solutions."
        },
        {
            id: 4,
            title: "Electrical Works",
            img: serviceElectricalImg,
            desc: "Certified wiring, lighting installation, and safety inspections.",
            details: "Professional electrical services including rewiring, panel upgrades, lighting installation, and troubleshooting. Safety is our top priority."
        },
        {
            id: 5,
            title: "Painting",
            img: servicePaintingImg,
            desc: "Interior and exterior painting with high-quality materials.",
            details: "Expert painting services for a fresh new look. We use premium low-VOC paints and ensure perfect surface preparation for long-lasting results."
        },
        {
            id: 6,
            title: "Tiling & Flooring",
            img: serviceTilingImg,
            desc: "Expert installation of tiles, marble, and wooden flooring.",
            details: "Precision installation of all types of flooring including ceramic, porcelain, marble, and hardwood. We ensure level surfaces and perfect grout lines."
        },
    ];

    return (
        <div className="overflow-x-hidden w-full">
            {/* HERRO SECTION */}
            <section className="relative h-screen bg-secondary flex items-center">
                <div
                    className="absolute inset-0 bg-cover bg-center z-0"
                    style={{ backgroundImage: `url(${heroImg})` }}
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-secondary/90 to-secondary/40"></div>
                </div>

                <div className="container mx-auto px-6 relative z-10 text-white">
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={fadeInUp}
                        className="max-w-4xl"
                    >
                        <div className="inline-block bg-primary text-secondary font-bold px-3 py-1 mb-6 text-sm uppercase tracking-widest rounded-sm">
                            Best Construction Company
                        </div>
                        <h1 className="text-5xl md:text-7xl font-bold font-roboto leading-tight mb-8">
                            YES BROTHER <br /> <span className="text-primary">THEKEDAR</span>
                        </h1>
                        <p className="text-xl mb-10 text-gray-200 leading-relaxed max-w-2xl border-l-4 border-primary pl-6">
                            Best Services in Shimla. Civil Contractor & Home Builder.
                            Available at Labor and Material Rates.
                        </p>
                        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
                            <Link to="/services" className="px-8 py-4 bg-primary text-secondary font-bold text-lg rounded hover:bg-yellow-400 transition hover:scale-105 active:scale-95 text-center flex items-center justify-center">
                                Explore Services
                            </Link>
                            <Link to="/contact" className="px-8 py-4 border-2 border-white text-white font-bold text-lg rounded hover:bg-white hover:text-secondary transition text-center flex items-center justify-center">
                                Contact Us
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ABOUT TEASER */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="lg:w-1/2 relative"
                        >
                            <img src={toolsImg} alt="Worker with tools" className="rounded-lg shadow-2xl w-full h-[500px] object-cover" />
                            <div className="absolute -bottom-10 -right-10 bg-primary p-8 rounded-lg shadow-xl hidden md:block">
                                <p className="text-4xl font-bold text-secondary font-roboto">25+</p>
                                <p className="text-secondary font-medium">Years Experience</p>
                            </div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="lg:w-1/2"
                        >
                            <h4 className="text-primary font-bold uppercase tracking-widest mb-2">Who We Are</h4>
                            <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-8 font-roboto leading-tight">We Build With Precision And Passion</h2>
                            <p className="text-gray-600 leading-relaxed mb-8 text-lg">
                                We are more than just builders; we are partners in your project's success.
                                Our team of certified professionals brings decades of experience to every job,
                                ensuring safety, quality, and on-time delivery for residential and commercial projects.
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                                {[
                                    "Certified & Insured",
                                    "Quality Materials",
                                    "Safety Standards",
                                    "On-Time Delivery",
                                    "Transparent Pricing",
                                    "Skilled Workforce"
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center space-x-3">
                                        <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                                            <svg className="w-3 h-3 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                                        </div>
                                        <span className="text-secondary font-medium">{item}</span>
                                    </div>
                                ))}
                            </div>
                            <Link to="/about" className="text-secondary font-bold text-lg flex items-center hover:text-primary transition-colors group">
                                Learn More About Us <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-2 transition-transform" />
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* SERVICES SECTION */}
            <section className="py-24 bg-secondary relative">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(#F9A825 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>

                <div className="container mx-auto px-6 relative z-10">
                    <div className="text-center mb-20">
                        <h4 className="text-primary font-bold uppercase tracking-widest mb-2">What We Do</h4>
                        <h2 className="text-4xl md:text-5xl font-bold text-white font-roboto">Our Core Services</h2>
                        <p className="text-gray-400 mt-4 max-w-2xl mx-auto">Click on any service to view details and book a consultation.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {homeServices.map((service, index) => (
                            <motion.div
                                key={service.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                onClick={() => setSelectedService(service)}
                                className="bg-[#3A3A3A] rounded-xl overflow-hidden cursor-pointer group hover:shadow-[0_0_25px_rgba(249,168,37,0.3)] transition-all duration-300 transform hover:-translate-y-2 border-2 border-transparent hover:border-primary"
                            >
                                <div className="h-64 overflow-hidden relative">
                                    <div className="absolute inset-0 bg-secondary/20 group-hover:bg-transparent transition-colors z-10"></div>
                                    <img src={service.img} alt={service.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                </div>
                                <div className="p-8 relative">
                                    <div className="absolute top-0 right-0 -mt-6 mr-6 bg-primary text-secondary p-3 rounded-full shadow-lg group-hover:rotate-12 transition-transform">
                                        <CheckCircle className="h-6 w-6" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors">{service.title}</h3>
                                    <p className="text-gray-400 leading-relaxed text-sm mb-4">{service.desc}</p>
                                    <span className="text-primary font-bold text-sm uppercase tracking-wider underline opacity-0 group-hover:opacity-100 transition-opacity">View Details</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* SERVICE DETAIL MODAL */}
            <AnimatePresence>
                {selectedService && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
                        onClick={() => setSelectedService(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 50 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 50 }}
                            className="bg-white rounded-2xl overflow-hidden max-w-4xl w-full shadow-2xl relative"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                onClick={() => setSelectedService(null)}
                                className="absolute top-4 right-4 bg-black/50 hover:bg-red-500 text-white p-2 rounded-full transition-colors z-20"
                            >
                                <X className="h-6 w-6" />
                            </button>
                            <div className="flex flex-col md:flex-row">
                                <div className="md:w-1/2 h-64 md:h-auto">
                                    <img src={selectedService.img} alt={selectedService.title} className="w-full h-full object-cover" />
                                </div>
                                <div className="md:w-1/2 p-10 flex flex-col justify-center">
                                    <h3 className="text-3xl font-bold text-secondary mb-4">{selectedService.title}</h3>
                                    <div className="w-20 h-1 bg-primary mb-6"></div>
                                    <p className="text-gray-600 leading-relaxed mb-8 text-lg">
                                        {selectedService.details}
                                    </p>
                                    <button
                                        onClick={() => {
                                            setSelectedService(null);
                                            openPopup();
                                        }}
                                        className="bg-primary text-secondary font-bold py-4 px-8 rounded hover:bg-yellow-400 transition shadow-lg uppercase tracking-widest text-center"
                                    >
                                        Book Now
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* LATEST PROJECTS - IMAGE GRID */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                        <div className="mb-6 md:mb-0">
                            <h4 className="text-primary font-bold uppercase tracking-widest mb-2">Our Portfolio</h4>
                            <h2 className="text-4xl font-bold text-secondary font-roboto">Latest Projects</h2>
                        </div>
                        <Link to="/features" className="px-6 py-3 border border-secondary text-secondary font-bold hover:bg-secondary hover:text-white transition rounded flex items-center">
                            View All Projects <ArrowRight className="ml-2 h-5 w-5" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[600px] md:h-[500px]">
                        <div className="md:col-span-2 h-full relative group overflow-hidden rounded-xl shadow-lg cursor-pointer">
                            <img src={renoImg} alt="Renovation" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                                <h3 className="text-3xl font-bold text-white mb-2">Modern Villa Renovation</h3>
                                <p className="text-primary font-bold uppercase text-sm">Interior Design</p>
                            </div>
                        </div>
                        <div className="h-full flex flex-col gap-6">
                            <div className="relative group overflow-hidden rounded-xl shadow-lg flex-1 cursor-pointer">
                                <img src={heroImg} alt="Construction" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                                    <h3 className="text-xl font-bold text-white">Commercial Tower</h3>
                                    <p className="text-primary font-bold uppercase text-xs">Architecture</p>
                                </div>
                            </div>
                            <div className="relative bg-primary rounded-xl shadow-lg flex-1 flex items-center justify-center p-6 text-center group cursor-pointer overflow-hidden">
                                <div className="absolute inset-0 bg-secondary/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500 rounded-xl"></div>
                                <div className="relative z-10">
                                    <h3 className="text-3xl font-bold text-secondary mb-2">150+</h3>
                                    <p className="text-secondary font-medium uppercase tracking-wide">Projects Completed</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 bg-primary relative overflow-hidden">
                <div className="container mx-auto px-6 text-center relative z-10">
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-6 font-roboto">Ready To Start Your Project?</h2>
                        <p className="text-xl text-secondary/80 mb-10 max-w-2xl mx-auto font-medium">
                            Contact us today for a free estimate. We are available for all your construction and maintenance needs.
                        </p>
                        <Link to="/contact" className="inline-block bg-secondary text-white px-12 py-5 rounded font-bold text-lg hover:bg-white hover:text-secondary transition shadow-2xl hover:-translate-y-1">
                            Get Free Quote
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Home;
