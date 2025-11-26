import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import logo from "../assets/Gemini_Generated_Image_ua1plvua1plvua1p.png";

function Navbar() {
    return (
        <nav className="navbar">
            <div className="logo">
                <img src={logo} alt="Logo" />
            </div>
            <motion.input
                className="navbar-input"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                placeholder="Buscar..."
            />
            <ul className="navbar-links">
                <li><Link to="/">Perfil</Link></li>
                <li><Link to="/">Carrito</Link></li>
            </ul>
        </nav>
    );
}

export default Navbar;
