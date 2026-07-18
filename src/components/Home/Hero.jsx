import { Link } from "react-router-dom";

import "./Hero.css";

const Hero = () => {
    return (
        <section className="hero">
            <div className="container">

                <div className="hero-content">

                    <span className="hero-subtitle">
                        Manufactured for Professional Car Wash Operations
                    </span>

                    <h1 className="hero-title">
                        Fiberglass <br />
                        Car Wash <br />
                        Trolleys
                    </h1>

                    <p className="hero-description">
                        Designed for efficient car wash operations with lightweight
                        fiberglass construction, corrosion resistance, and
                        long-lasting performance.
                    </p>

                    <div className="hero-buttons">

                        <Link
                            to="/products"
                            className="hero-primary-button"
                        >
                            Explore Products
                        </Link>

                        <Link
                            to="/quote"
                            className="hero-secondary-button"
                        >
                            Request Quote
                        </Link>

                    </div>

                </div>

            </div>
        </section>
    );
};

export default Hero;