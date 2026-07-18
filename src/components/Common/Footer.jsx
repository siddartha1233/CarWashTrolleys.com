import { Link } from "react-router-dom";
import { MapPin, Phone, Mail } from "lucide-react";

import "./Footer.css";

const Footer = () => {
    return (
        <footer className="footer">

            <div className="container">

                <div className="footer-grid">

                    {/* Company */}

                    <div className="footer-column">

                        <h3 className="footer-logo">
                            Logo
                        </h3>

                        <p className="footer-text">
                            We manufacture fiberglass car wash trolleys designed
                            for durability, mobility, and everyday professional
                            use.
                        </p>

                    </div>

                    {/* Quick Links */}

                    <div className="footer-column">

                        <h4>Quick Links</h4>

                        <ul>

                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/products">Products</Link></li>
                            <li><Link to="/about">About</Link></li>
                            <li><Link to="/gallery">Gallery</Link></li>
                            <li><Link to="/contact">Contact</Link></li>

                        </ul>

                    </div>

                    {/* Products */}

                    <div className="footer-column">

                        <h4>Products</h4>

                        <ul>

                            <li><Link to="/products">Single Bucket Trolley</Link></li>
                            <li><Link to="/products">Double Bucket Trolley</Link></li>
                            <li><Link to="/products">Premium Car Wash Trolley</Link></li>

                        </ul>

                    </div>

                    {/* Contact */}

                    <div className="footer-column">

                        <h4>Contact</h4>

                        <ul className="footer-contact">

                            <li>
                                <MapPin size={18} />
                                Dubai, UAE
                            </li>

                            <li>
                                <Phone size={18} />
                                +971 XX XXX XXXX
                            </li>

                            <li>
                                <Mail size={18} />
                                info@example.com
                            </li>

                        </ul>

                    </div>

                </div>

                <div className="footer-bottom">

                    <p>
                        © {new Date().getFullYear()} Car Wash Trolleys. All Rights Reserved.
                    </p>

                    <div className="footer-bottom-links">

                        <Link to="/">Privacy Policy</Link>

                        <Link to="/">Terms & Conditions</Link>

                    </div>

                </div>

            </div>

        </footer>
    );
};

export default Footer;