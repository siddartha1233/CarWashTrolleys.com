import "./ContactSection.css";
import {
    MapPin,
    Phone,
    Mail,
    Clock,
} from "lucide-react";

const ContactSection = () => {
    return (
        <section className="contact-section">
            <div className="container">
                <div className="contact-wrapper">

                    {/* Contact Info */}

                    <div className="contact-info">

                        <span>Get In Touch</span>

                        <h2>We're Here to Help</h2>

                        <p>
                            Have questions about our fiberglass car wash
                            trolleys? Contact our team for product details,
                            pricing, or custom requirements.
                        </p>

                        

                        <div className="info-item">
                            <Phone size={22} />
                            <div>
                                <h4>Phone</h4>
                                <p>+91 XXXXX XXXXX</p>
                            </div>
                        </div>

                        <div className="info-item">
                            <Mail size={22} />
                            <div>
                                <h4>Email</h4>
                                <p>info@carwashtrolleys.com</p>
                            </div>
                        </div>

                        <div className="info-item">
                            <Clock size={22} />
                            <div>
                                <h4>Business Hours</h4>
                                <p>Mon - Sat | 9:00 AM - 6:00 PM</p>
                            </div>
                        </div>

                    </div>

                    {/* Contact Form */}

                    <div className="contact-form">

                        <h3>Send Us a Message</h3>

                        <form>

                            <input
                                type="text"
                                placeholder="Full Name"
                            />

                            <input
                                type="email"
                                placeholder="Email Address"
                            />

                            <input
                                type="tel"
                                placeholder="Phone Number"
                            />

                            <input
                                type="text"
                                placeholder="Subject"
                            />

                            <textarea
                                rows="6"
                                placeholder="Your Message"
                            ></textarea>

                            <button type="submit">
                                Send Message
                            </button>

                        </form>

                    </div>

                </div>
            </div>
        </section>
    );
};

export default ContactSection;