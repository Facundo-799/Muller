import { useState } from "react";
import { motion } from "framer-motion";

function Offers() {

    const [promocionActual, setPromocionActual] = useState(0);

    const promos = [
        {
            id: 1,
            title: "Oferta 1",
            description: "Descripción de la oferta 1",
            image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cHJvZHVjdHN8ZW58MHx8MHx8fDA%3D"
        },
        {
            id: 2,
            title: "Oferta 2",
            description: "Descripción de la oferta 2",
            image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cHJvZHVjdHN8ZW58MHx8MHx8fDA%3D"
        },
        {
            id: 3,
            title: "Oferta 3",
            description: "Descripción de la oferta 3",
            image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8cHJvZHVjdHN8ZW58MHx8MHx8fDA%3D"
        },
        {
            id: 4,
            title: "Oferta 4",
            description: "Descripción de la oferta 4",
            image: "https://images.unsplash.com/photo-1491933382434-500287f9b54b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fHByb2R1Y3RzfGVufDB8fDB8fHww"
        }
    ];

    const siguientePromocion = () => {
        if (promocionActual === promos.length - 1) {
            setPromocionActual(0);
        } else {
            setPromocionActual(promocionActual + 1);
        }
    };

    const promo = promos[promocionActual];

    return (
        <div className="Offers">
            <motion.h1
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
            >
                Ofertas
            </motion.h1>

            <div className="promos-slider">

                <div className="promo-card">
                    <img src={promo.image} alt={promo.title} />
                    <div className="promo-content">
                        <h2>{promo.title}</h2>
                        <p>{promo.description}</p>
                    </div>
                </div>

                {/* Flecha para pasar a la siguiente promo */}
                <button className="next-btn" onClick={siguientePromocion}>
                    <p>></p>
                </button>

            </div>
        </div >


    );
}

export default Offers;
