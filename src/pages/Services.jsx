import React from 'react';
import { Hammer, Home, Droplet, Zap, Ruler, Wrench, PaintBucket, Truck, HardHat } from 'lucide-react';

const Services = () => {
    const services = [
        { icon: Hammer, title: "General Construction", desc: "Expert civil works, structural building, and full-scale industrial construction projects." },
        { icon: Home, title: "House Renovation", desc: "Transforming interiors with premium tiling, painting, and modern flooring solutions." },
        { icon: Droplet, title: "Plumbing Services", desc: "Complete pipe installation, leak repairs, bathroom fittings, and advanced drainage systems." },
        { icon: Zap, title: "Electrical Works", desc: "Certified wiring, lighting installation, circuit repairs, generator installation, and safety inspections." },
        { icon: Ruler, title: "Architecture & Design", desc: "Detailed blueprint planning, 3D modeling, structural analysis, and permit consultation." },
        { icon: Wrench, title: "Maintenance", desc: "Scheduled repairs, professional cleaning, facility management, and emergency fixes." },
        { icon: PaintBucket, title: "Painting & Decor", desc: "Interior and exterior painting, wallpaper installation, and decorative finishing." },
        { icon: Truck, title: "Material Supply", desc: "Supply of high-grade construction materials including cement, steel, bricks, and sand." },
        { icon: HardHat, title: "Project Management", desc: "End-to-end project supervision, timeline management, and contractor coordination." },
    ];

    return (
        <div className="bg-gray-50 min-h-screen">
            <div className="bg-secondary text-white py-20">
                <div className="container mx-auto px-6 text-center">
                    <h1 className="text-5xl font-bold font-roboto mb-4">Our Services</h1>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto">Comprehensive solutions for every construction need.</p>
                </div>
            </div>

            <div className="container mx-auto px-6 py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <div key={index} className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 border-b-4 border-transparent hover:border-primary group">
                            <div className="w-16 h-16 bg-secondary text-primary rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-secondary transition-colors">
                                <service.icon className="h-8 w-8" />
                            </div>
                            <h3 className="text-2xl font-bold text-secondary mb-4">{service.title}</h3>
                            <p className="text-gray-600 leading-relaxed mb-6">{service.desc}</p>
                            <button className="text-primary font-bold uppercase text-sm tracking-wider hover:underline">Get a Quote</button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Services;
