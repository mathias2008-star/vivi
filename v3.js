function mover(boton) {
    intentos++;
    if (intentos < 6) {
        boton.style.position = "absolute";
        boton.style.top = Math.random() * window.innerHeight + "px";
        boton.style.left = Math.random() * window.innerWidth + "px";

        document.getElementById("contador").innerText = "😅 Inténtelo con el botón SI";
    } else {
        boton.innerText = "Ya no 😅";
        boton.onclick = null;
    }
}