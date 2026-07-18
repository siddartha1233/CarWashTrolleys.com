import {
    ShieldCheck,
    Droplets,
    Feather,
    Wrench,
    Clock3,
    Recycle,
} from "lucide-react";

import "./WhyChoose.css";

const features = [
    {
        icon: <ShieldCheck size={34} />,
        title: "Durable",
        description: "Built for everyday professional use and long service life.",
    },
    {
        icon: <Droplets size={34} />,
        title: "Corrosion Resistant",
        description: "Does not rust or corrode, even in wet environments.",
    },
    {
        icon: <Feather size={34} />,
        title: "Lightweight",
        description: "Easy to move without compromising strength.",
    },
    {
        icon: <Wrench size={34} />,
        title: "Low Maintenance",
        description: "Simple to clean and requires minimal upkeep.",
    },
    {
        icon: <Clock3 size={34} />,
        title: "Long Lasting",
        description: "Designed to deliver reliable performance for years.",
    },
    {
        icon: <Recycle size={34} />,
        title: "Weather Resistant",
        description: "Performs well in indoor and outdoor environments.",
    },
];

const WhyChoose = () => {
    return (
        <section className="why-choose">
            <div className="container">

                <div className="section-header">
                    <span className="section-subtitle">
                        Why Fiberglass
                    </span>

                    <h2 className="section-title">
                        Why Choose Fiberglass
                    </h2>

                    <p className="section-description">
                        Fiberglass offers the ideal combination of durability,
                        lightweight construction, and corrosion resistance for
                        professional car wash operations.
                    </p>
                </div>

                <div className="why-grid">

                    {features.map((feature, index) => (
                        <div
                            className="why-card"
                            key={index}
                        >
                            <div className="why-icon">
                                {feature.icon}
                            </div>

                            <h3>{feature.title}</h3>

                            <p>{feature.description}</p>
                        </div>
                    ))}

                </div>

            </div>
        </section>
    );
};

export default WhyChoose;