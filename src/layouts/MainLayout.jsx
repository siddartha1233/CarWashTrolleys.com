import { Outlet } from "react-router-dom";

import Navbar from "../components/Common/Navbar";
import Footer from "../components/Common/Footer";

const MainLayout = () => {
    return (
        <>
            <Navbar />

            <main className="main-content">
                <Outlet />
            </main>

            <Footer />
        </>
    );
};

export default MainLayout;