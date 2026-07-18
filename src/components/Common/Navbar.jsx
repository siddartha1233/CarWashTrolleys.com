import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";


import "./Navbar.css";

const Navbar = () => {

    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const toggleMenu = () => {
        setMenuOpen(!menuOpen);
    };

    const closeMenu = () => {
        setMenuOpen(false);
    };

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);



    return (
        <header className={`navbar ${scrolled ? "scrolled" : ""}`}>

            <div className="container">

                <div className="navbar-container">

                    {/* Logo */}

                    <Link
                        to="/"
                        className="navbar-logo"
                        onClick={closeMenu}
                    >
                        CarWash Trolleys
                    </Link>

                    {/* Desktop Navigation */}

                    <nav className="navbar-navigation">

                        <NavLink
                            to="/"
                            end
                            className={({ isActive }) =>
                                isActive ? "active" : ""
                            }
                        >
                            Home
                        </NavLink>

                        <NavLink
                            to="/products"
                            className={({ isActive }) =>
                                isActive ? "active" : ""
                            }
                        >
                            Products
                        </NavLink>

                        <NavLink
                            to="/about"
                            className={({ isActive }) =>
                                isActive ? "active" : ""
                            }
                        >
                            About
                        </NavLink>

                        <NavLink
                            to="/gallery"
                            className={({ isActive }) =>
                                isActive ? "active" : ""
                            }
                        >
                            Gallery
                        </NavLink>

                        <NavLink
                            to="/contact"
                            className={({ isActive }) =>
                                isActive ? "active" : ""
                            }
                        >
                            Contact
                        </NavLink>

                    </nav>

                    {/* Quote Button */}

                    <Link
                        to="/quote"
                        className="navbar-button"
                    >
                        Request Quote
                    </Link>

                    {/* Mobile Toggle */}

                    <button
                        className="navbar-toggle"
                        onClick={toggleMenu}
                    >
                        {menuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>

                </div>

            </div>

            {/* Mobile Menu */}

            <nav className={`navbar-mobile ${menuOpen ? "active" : ""}`}>

                <NavLink
                    to="/"
                    end
                    onClick={closeMenu}
                >
                    Home
                </NavLink>

                <NavLink
                    to="/products"
                    onClick={closeMenu}
                >
                    Products
                </NavLink>

                <NavLink
                    to="/about"
                    onClick={closeMenu}
                >
                    About
                </NavLink>

                <NavLink
                    to="/gallery"
                    onClick={closeMenu}
                >
                    Gallery
                </NavLink>

                <NavLink
                    to="/contact"
                    onClick={closeMenu}
                >
                    Contact
                </NavLink>

                <Link
                    to="/quote"
                    className="navbar-mobile-button"
                    onClick={closeMenu}
                >
                    Request Quote
                </Link>

            </nav>

        </header>
    );
};

export default Navbar;