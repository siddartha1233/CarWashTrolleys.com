import { Link } from "react-router-dom";

import "./CTA.css";

const CTA = () => {
    return (
        <section className="cta">
            <div className="container">

                <div className="cta-content">

                    <span className="section-subtitle">
                        Get Started
                    </span>

                    <h2 className="cta-title">
                        Looking for the Right
                        <br />
                        Fiberglass Car Wash Trolley?
                    </h2>

                    <p className="cta-description">
                        Whether you need a standard model or a custom solution,
                        we're here to help you find the right fiberglass trolley
                        for your business.
                    </p>

                    <div className="cta-buttons">

                        <Link
                            to="/quote"
                            className="cta-primary-button"
                        >
                            Request a Quote
                        </Link>

                        <Link
                            to="/contact"
                            className="cta-secondary-button"
                        >
                            Contact Us
                        </Link>

                    </div>

                </div>

            </div>
        </section>
    );
};

export default CTA;