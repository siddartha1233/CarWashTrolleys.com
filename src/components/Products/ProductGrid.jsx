import ProductCard from "./ProductCard.jsx";

import "./ProductGrid.css";

const products = [
    { id: 1, name: "Single Bucket Trolley", slug: "single-bucket-trolley" },
    { id: 2, name: "Double Bucket Trolley", slug: "double-bucket-trolley" },
    { id: 3, name: "Premium Car Wash Trolley", slug: "premium-car-wash-trolley" },
    { id: 4, name: "Detailing Trolley", slug: "detailing-trolley" },
    { id: 5, name: "Utility Cleaning Trolley", slug: "utility-cleaning-trolley" },
    { id: 6, name: "Custom Fiberglass Trolley", slug: "custom-fiberglass-trolley" },
];

const ProductGrid = () => {
    return (
        <section className="products-grid-section">

            <div className="container">

                <div className="products-grid">

                    {products.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                        />
                    ))}

                </div>

            </div>

        </section>
    );
};

export default ProductGrid;