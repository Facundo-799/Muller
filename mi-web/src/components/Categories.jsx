import bodega from "../assets/ChatGPT Image 25 nov 2025, 19_15_05.png";
import fiambretaria from "../assets/raffa-una-fiambreria.jpg";
import verduleria from "../assets/como-impacto-la-inflacion-en-las-verdulerias-portenas-1114624.jpg";
import { useState } from "react";


function Categories() {


    const [SeccionActual, setSeccionActual] = useState(0);

    const secciones = [
        {
            id: 1,
            title: "CONOCE NUESTRA",
            subtitle: "BODEGA",
            image: bodega,
        },
        {
            id: 2,
            title: "CONOCE NUESTRA",
            subtitle: "FIAMBRETERIA",
            image: fiambretaria,
        },
        {
            id: 3,
            title: "CONOCE NUESTRA",
            subtitle: "VERDULERIA",
            image: verduleria,
        }
    ];

    const siguienteSeccion = () => {
        if (SeccionActual == secciones.length - 1) {
            setSeccionActual(0);

        }
        else {
            setSeccionActual(SeccionActual + 1);
        }
    }



    return (
        <section>

            <div className="Seccion-slider">

                <img src={secciones[SeccionActual].image} />
                <h1 className="title">{secciones[SeccionActual].title}</h1>
                <h2 className="subtitle">{secciones[SeccionActual].subtitle}</h2>
                <button onClick={siguienteSeccion}>   SIGUIENTE </button>


            </div>


        </section>
    );
}

export default Categories;