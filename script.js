
document.addEventListener("DOMContentLoaded", function () {

    // REPRODUCTOR DE MÚSICA

    const audio = document.getElementById("audio");

    window.reproducir = function (cancion) {

        if (!audio) {
            console.error("No se encontró el reproductor de audio");
            return;
        }

        if (
            audio.src.endsWith(cancion) &&
            !audio.paused
        ) {
            audio.pause();
            return;
        }

        audio.src = cancion;
        audio.load();

        audio.play().catch(error => {
            console.error("Error reproduciendo canción:", error);
        });
    };


    // FOTOGRAFÍAS Y FRASES

    const recuerdos = [

        { imagen: "img1.jpeg", frase: "Tu sonrisa es mi lugar favorito." },
        { imagen: "img2.jpeg", frase: "Aquí escribe tu frase especial." },
        { imagen: "img3.jpeg", frase: "Aquí escribe tu frase especial." },
        { imagen: "img4.jpeg", frase: "Aquí escribe tu frase especial." },
        { imagen: "img5.jpeg", frase: "Aquí escribe tu frase especial." },
        { imagen: "img6.jpeg", frase: "Aquí escribe tu frase especial." },
        { imagen: "img7.jpeg", frase: "Aquí escribe tu frase especial." },
        { imagen: "img8.jpeg", frase: "Aquí escribe tu frase especial." },
        { imagen: "img9.jpeg", frase: "Aquí escribe tu frase especial." },
        { imagen: "img10.jpeg", frase: "Aquí escribe tu frase especial." },
        { imagen: "img11.jpeg", frase: "Aquí escribe tu frase especial." },
        { imagen: "img12.jpeg", frase: "Aquí escribe tu frase especial." },
        { imagen: "img13.jpeg", frase: "Aquí escribe tu frase especial." },
        { imagen: "img14.jpeg", frase: "Aquí escribe tu frase especial." },
        { imagen: "img15.jpeg", frase: "Aquí escribe tu frase especial." },
        { imagen: "img16.jpeg", frase: "Aquí escribe tu frase especial." },
        { imagen: "img17.jpeg", frase: "Aquí escribe tu frase especial." },
        { imagen: "img18.jpeg", frase: "Aquí escribe tu frase especial." }

    ];


    // BUSCAR CONTENEDOR

    const contenedorFotos = document.getElementById("galeria-fotos");

    if (!contenedorFotos) {
        console.error("No existe el elemento galeria-fotos");
        return;
    }


    // CREAR LAS 18 FOTOGRAFÍAS

    recuerdos.forEach((recuerdo, indice) => {

        const tarjeta = document.createElement("div");
        tarjeta.className = "foto-card";

        const imagen = document.createElement("img");

        imagen.src = recuerdo.imagen;
        imagen.alt = "Nuestro recuerdo " + (indice + 1);
        imagen.loading = "lazy";

        imagen.onerror = function () {
            console.error("No se pudo encontrar: " + recuerdo.imagen);
            imagen.alt = "No se encontró " + recuerdo.imagen;
        };

        const frase = document.createElement("p");
        frase.textContent = recuerdo.frase;

        tarjeta.appendChild(imagen);
        tarjeta.appendChild(frase);

        contenedorFotos.appendChild(tarjeta);

    });

});
