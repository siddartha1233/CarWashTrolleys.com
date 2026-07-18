import Hero from "../components/Home/Hero";
import ProductRange from "../components/Home/ProductRange";
import WhyChoose from "../components/Home/WhyChoose";
import Testimonials from "../components/Home/Testimonials";
import CTA from "../components/Home/CTA";

const Home = () => {
    return (
        <>
            <Hero />
            <ProductRange />
            <WhyChoose />
            <Testimonials />
            <CTA />
        </>
    );
};

export default Home;