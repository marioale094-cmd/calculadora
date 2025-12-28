let pantalla = document.getElementById("pantalla");
let expresion = "";

function agregar(valor) {
    if (pantalla.innerText === "0") {
        expresion = valor;
    } else {
        expresion += valor;
    }
    pantalla.innerText = expresion;
}

function limpiar() {
    expresion = "";
    pantalla.innerText = "0";
}

function borrar() {
    expresion = expresion.slice(0, -1);
    pantalla.innerText = expresion || "0";
}

function calcular() {
    try {
        expresion = eval(expresion).toString();
        pantalla.innerText = expresion;
    } catch {
        pantalla.innerText = "Error";
        expresion = "";
    }
}
