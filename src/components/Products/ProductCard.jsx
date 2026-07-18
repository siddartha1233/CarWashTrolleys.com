import { Link } from "react-router-dom";
import "./ProductCard.css";

const ProductCard = ({ product }) => {
    return (
        <div className="product-card">

            <div className="product-card-image">
                Product Image
            </div>

            <div className="product-card-content">

                <h3>{product.name}</h3>

                <Link
                    to={`/products/${product.slug}`}
                    className="product-card-link"
                >
                    View Details →
                </Link>

            </div>

        </div>
    );
};

export default ProductCard;