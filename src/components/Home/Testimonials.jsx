import { Star } from "lucide-react";

import "./Testimonials.css";

const testimonials = [
    {
        id: 1,
        name: "Rajesh Kumar",
        company: "Professional Car Wash Center",
        review:
            "The fiberglass trolley is lightweight, durable, and perfect for our daily operations. Highly satisfied with the quality.",
    },
    {
        id: 2,
        name: "Amit Sharma",
        company: "Auto Detailing Studio",
        review:
            "Excellent build quality and easy to move around. It has made our detailing process much more efficient.",
    },
    {
        id: 3,
        name: "Mohammed Ali",
        company: "Vehicle Care Services",
        review:
            "Strong construction with a professional finish. The trolley performs reliably even with continuous daily use.",
    },
];

const Testimonials = () => {
    return (
        <section className="testimonials">
            <div className="container">

                <div className="section-header">

                    <span className="section-subtitle">
                        Testimonials
                    </span>

                    <h2 className="section-title">
                        What Our Customers Say
                    </h2>

                    <p className="section-description">
                        Hear what our customers have to say about the quality,
                        durability, and performance of our fiberglass car wash
                        trolleys.
                    </p>

                </div>

                <div className="testimonial-grid">

                    {testimonials.map((testimonial) => (
                        <div
                            className="testimonial-card"
                            key={testimonial.id}
                        >

                            <div className="testimonial-stars">

                                {[...Array(5)].map((_, index) => (
                                    <Star
                                        key={index}
                                        size={18}
                                        fill="currentColor"
                                    />
                                ))}

                            </div>

                            <p className="testimonial-review">
                                "{testimonial.review}"
                            </p>

                            <div className="testimonial-author">

                                <h3>{testimonial.name}</h3>

                                <span>{testimonial.company}</span>

                            </div>

                        </div>
                    ))}

                </div>

            </div>
        </section>
    );
};

export default Testimonials;