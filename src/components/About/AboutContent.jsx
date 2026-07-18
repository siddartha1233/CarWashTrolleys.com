import "./AboutContent.css";


const AboutContent = () => {
    return (
        <section className="about-content">
            <div className="container">
                <div className="about-content-wrapper">

                    <div className="about-image">
                        <img
                            
                            alt="Fiberglass Car Wash Trolley"
                        />
                    </div>

                    <div className="about-text">
                        <span>Who We Are</span>

                        <h2>
                            Manufacturing Reliable Fiberglass Solutions
                        </h2>

                        <p>
                            We are dedicated to manufacturing high-quality
                            fiberglass car wash trolleys that combine durability,
                            lightweight construction, and practical design. Our
                            products are built to meet the everyday demands of
                            professional car wash businesses.
                        </p>

                        <p>
                            With a strong focus on quality craftsmanship and
                            customer satisfaction, we strive to deliver products
                            that improve efficiency while maintaining long-term
                            reliability.
                        </p>

                        <ul>
                            <li>Premium Fiberglass Construction</li>
                            <li>Lightweight & Durable Design</li>
                            <li>Custom Manufacturing Options</li>
                            <li>Reliable Customer Support</li>
                        </ul>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default AboutContent;