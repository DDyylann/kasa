import { Routes, Route } from "react-router";
import Home from "../pages/Home/Home";
import About from "../pages/About/About";
import Housing from "../pages/Housing/Housing";
import NotFound from "../pages/NotFound/NotFound";

function Router() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/logement/:id" element={<Housing />} />
            <Route path="*" element={<NotFound />} />
        </Routes>
    );
}

export default Router;