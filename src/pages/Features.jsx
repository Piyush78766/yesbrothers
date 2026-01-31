import React from 'react';
import { CheckCircle } from 'lucide-react';

const Features = () => {
    return (
        <div className="bg-white">
            <div className="bg-secondary text-white py-20">
                <div className="container mx-auto px-6 text-center">
                    <h1 className="text-5xl font-bold font-roboto mb-4">Our Features</h1>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto">Why leading companies and homeowners choose ConstructOne.</p>
                </div>
            </div>

            <div className="container mx-auto px-6 py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                    <div>
                        <h2 className="text-3xl font-bold text-secondary mb-8 font-roboto">The ConstructOne Advantage</h2>
                        <div className="space-y-6">
                            {[
                                "Innovative Technologies: We use the latest construction tech for precision.",
                                "Sustainable Practices: Eco-friendly materials and waste reduction.",
                                "Safety First: Rigorous safety protocols for all workers and sites.",
                                "Customer Centric: Dedicated support manager for every project.",
                                "Transparent Contracts: No hidden costs or last-minute surprises."
                            ].map((item, i) => (
                                <div key={i} className="flex items-start">
                                    <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                                    <p className="ml-4 text-gray-700 text-lg">{item}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="bg-gray-100 p-8 rounded-xl border-l-8 border-primary">
                        <h3 className="text-2xl font-bold text-secondary mb-4">Our Process</h3>
                        <ul className="relative border-l-2 border-gray-300 ml-4 space-y-8 py-4">
                            {[
                                { step: "01", title: "Consultation", desc: "We discuss your vision, requirements, and budget." },
                                { step: "02", title: "Planning & Design", desc: "Creating blueprints and project timelines." },
                                { step: "03", title: "Construction", desc: "Our teams execute the work with regular updates." },
                                { step: "04", title: "Quality Check", desc: "Rigorous inspection before handover." },
                                { step: "05", title: "Handover", desc: "You get the keys to your new space." }
                            ].map((stage, i) => (
                                <li key={i} className="ml-8 relative">
                                    <span className="absolute -left-[41px] top-0 bg-primary text-secondary font-bold w-8 h-8 rounded-full flex items-center justify-center border-4 border-white">
                                        {i + 1}
                                    </span>
                                    <h4 className="text-xl font-bold text-secondary">{stage.title}</h4>
                                    <p className="text-gray-600">{stage.desc}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Features;
