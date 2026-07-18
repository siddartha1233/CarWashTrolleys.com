import "./WhyChooseUs.css";
import {
    Award,
    Wrench,
    Headset,
    Truck,
} from "lucide-react";

const features = [
    {
        icon: <Award size={40} />,
        title: "Premium Quality",
        description:
            "Every trolley is manufactured using high-quality fiberglass for long-lasting durability and performance.",
    },
    {
        icon: <Wrench size={40} />,
        title: "Custom Solutions",
        description:
            "We offer customization options to meet the unique needs of different businesses and applications.",
    },
    {
        icon: <Headset size={40} />,
        title: "Reliable Support",
        description:
            "Our team is committed to providing excellent customer service before and after every purchase.",
    },
    {
        icon: <Truck size={40} />,
        title: "On-Time Delivery",
        description:
            "Efficient manufacturing and timely delivery ensure your business keeps moving without delays.",
    },
];

const WhyChooseUs = () => {
    return (
        <section className="why-us">
            <div className="container">

                <div className="section-heading">
                    <span>Why Choose Us</span>

                    <h2>
                        Trusted Manufacturing Partner
                    </h2>

                    <p>
                        We combine quality craftsmanship, dependable service,
                        and customer-focused solutions to deliver products you
                        can rely on.
                    </p>
                </div>

                <div className="why-us-grid">
                    {features.map((feature, index) => (
                        <div className="why-us-card" key={index}>
                            <div className="why-us-icon">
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

export default WhyChooseUs;