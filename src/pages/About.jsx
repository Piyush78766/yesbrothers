import React from 'react';
import { Award, Users, Clock, Shield } from 'lucide-react';

const About = () => {
    return (
        <div className="bg-white">
            {/* Page Header */}
            <div className="bg-secondary text-white py-20">
                <div className="container mx-auto px-6 text-center">
                    <h1 className="text-5xl font-bold font-roboto mb-4">About Us</h1>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto">Building trust and quality structures for over 25 years.</p>
                </div>
            </div>

            <div className="container mx-auto px-6 py-20">
                <div className="flex flex-col md:flex-row gap-12 items-center">
                    <div className="md:w-1/2">
                        <h2 className="text-3xl font-bold text-secondary mb-6 font-roboto">Our Story</h2>
                        <p className="text-gray-600 mb-4 leading-relaxed">
                            Founded in 1998, ConstructOne began with a simple mission: to deliver high-quality construction services with integrity and transparency.
                            What started as a small team of dedicated renovation experts has grown into a full-service construction firm handling
                            complex industrial, commercial, and residential projects.
                        </p>
                        <p className="text-gray-600 mb-4 leading-relaxed">
                            We believe in the power of collaboration. We work closely with our clients, architects, and designers to ensure that every vision is
                            brought to life with precision. Our commitment to safety and sustainability sets us apart in the industry.
                        </p>
                    </div>
                    <div className="md:w-1/2 grid grid-cols-2 gap-6">
                        {[
                            { icon: Users, label: "Expert Team", value: "50+" },
                            { icon: Award, label: "Awards Won", value: "12" },
                            { icon: Clock, label: "Projects Done", value: "300+" },
                            { icon: Shield, label: "Years Active", value: "25" },
                        ].map((stat, i) => (
                            <div key={i} className="bg-gray-50 p-6 rounded-lg text-center border-b-4 border-primary">
                                <stat.icon className="h-10 w-10 text-primary mx-auto mb-3" />
                                <div className="text-3xl font-bold text-secondary mb-1">{stat.value}</div>
                                <div className="text-gray-500 text-sm uppercase">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
