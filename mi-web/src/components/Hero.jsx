import muller from "../assets/Gemini_Generated_Image_scyx9qscyx9qscyx-removebg-preview.png";
import { motion } from "framer-motion";
function Hero() {
    return (
        <div className="Hero">
            <video className="video-Hero" src="https://www.pexels.com/es-es/download/video/4309734/" alt="Video fondo1" autoPlay loop muted></video>

            <div className="HeroContent">

                <motion.h1 initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}>MULLER</motion.h1>

                <motion.h2 initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}>HERMANOS</motion.h2>

                <motion.p initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}>Supermercado</motion.p>
            </div>

            <img className="muller-fto" src={muller} alt="" />
        </div>
    );
}

export default Hero;