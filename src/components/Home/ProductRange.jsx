import { Link } from "react-router-dom";
import "./ProductRange.css";

const products = [
    {
        id: 1,
        name: "Single Bucket Trolley",
        slug: "single-bucket-trolley",
    },
    {
        id: 2,
        name: "Double Bucket Trolley",
        slug: "double-bucket-trolley",
    },
    {
        id: 3,
        name: "Premium Detailing Trolley",
        slug: "premium-detailing-trolley",
    },
];

const ProductRange = () => {
    return (
        <section className="product-range">
            <div className="container">

                <div className="section-header">

                    <span className="section-subtitle">
                        Our Products
                    </span>

                    <h2 className="section-title">
                        Our Product Range
                    </h2>

                    <p className="section-description">
                        Explore our range of fiberglass car wash trolleys designed
                        for everyday professional use.
                    </p>

                </div>

                <div className="product-grid">

                    {products.map((product) => (
                        <div
                            className="product-card"
                            key={product.id}
                        >

                            <div className="product-image">
                                Product Image
                            </div>

                            <div className="product-content">

                                <h3>{product.name}</h3>

                                <Link
                                    to={`/products/${product.slug}`}
                                    className="product-link"
                                >
                                    View Details →
                                </Link>

                            </div>

                        </div>
                    ))}

                </div>

                <div className="product-footer">

                    <Link
                        to="/products"
                        className="product-button"
                    >
                        View All Products
                    </Link>

                </div>

            </div>
        </section>
    );
};

export default ProductRange;