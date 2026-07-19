import "./GalleryGrid.css";

const images = [
    "https://placehold.co/600x600?text=Gallery+1",
    "https://placehold.co/600x600?text=Gallery+2",
    "https://placehold.co/600x600?text=Gallery+3",
    "https://placehold.co/600x600?text=Gallery+4",
    "https://placehold.co/600x600?text=Gallery+5",
    "https://placehold.co/600x600?text=Gallery+6",
];

const GalleryGrid = () => {
    return (
        <section className="gallery-grid">
            <div className="container">
                <div className="gallery-wrapper">
                    {images.map((image, index) => (
                        <div className="gallery-card" key={index}>
                            <img
                                src={image}
                                alt={`Gallery ${index + 1}`}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default GalleryGrid;