const usuario = sessionStorage.getItem("plumario.sesion");
const especie = document.getElementById("especie");
let aves = [];
let limite = 8;

function verificarSesion() {
    const actual = sessionStorage.getItem("plumario.sesion");
    if (actual === usuario && (actual === "usuario" || actual === "admin")) return true;
    window.location.replace("../index.html");
    return false;
}

function salir() {
    sessionStorage.removeItem("plumario.sesion");
    window.location.replace("../index.html");
}

async function cargarAves() {
    const estado = document.getElementById("estado");
    document.getElementById("reintentar").hidden = true;
    estado.textContent = "Consultando NinjasCL…";
    try {
        const respuesta = await fetch("https://aves.ninjas.cl/api/birds");
        if (!respuesta.ok) throw new Error("Falló la consulta");
        aves = await respuesta.json();
        llenarEspecies();
        mostrarTarjetas();
    } catch {
        estado.textContent = "No se pudo cargar el catálogo. Revisa tu conexión.";
        document.getElementById("reintentar").hidden = false;
    }
}

// El formulario tiene su propia lista. Buscar en el catálogo no cambia una edición.
function llenarEspecies() {
    const anterior = especie.selectedOptions[0];
    especie.replaceChildren(new Option("Selecciona un ave", ""));
    for (const ave of aves) especie.add(new Option(ave.name.spanish, ave.uid));
    if (anterior && anterior.value) {
        especie.value = anterior.value;
        if (!especie.value) especie.add(new Option(anterior.text, anterior.value, false, true));
    }
    document.getElementById("guardar").disabled = !especie.value;
}

function buscarAves() {
    limite = 8;
    if (aves.length) mostrarTarjetas();
}

function verMas() {
    limite += 8;
    mostrarTarjetas();
}

function mostrarTarjetas() {
    const busqueda = document.getElementById("buscar").value.trim().toLowerCase();
    const filtradas = aves.filter(ave =>
        (ave.name.spanish + " " + ave.name.latin).toLowerCase().includes(busqueda));
    const tarjetas = document.getElementById("tarjetas");
    tarjetas.replaceChildren();
    for (const ave of filtradas.slice(0, limite)) {
        const tarjeta = document.getElementById("tarjetaAve").content.cloneNode(true);
        const foto = tarjeta.querySelector("img");
        const avisoFoto = tarjeta.querySelector(".ratio span");
        foto.onerror = () => { foto.hidden = true; avisoFoto.hidden = false; };
        foto.alt = ave.name.spanish;
        foto.src = ave.images.main;
        tarjeta.querySelector("h3").textContent = ave.name.spanish;
        tarjeta.querySelector("i").textContent = ave.name.latin;
        tarjeta.querySelector('[lang="en"]').textContent = ave.name.english;
        tarjeta.querySelector("button").onclick = () => {
            limpiarFormulario();
            especie.value = ave.uid;
            document.getElementById("guardar").disabled = false;
            document.getElementById("zonaFormulario").scrollIntoView();
            lugar.focus({ preventScroll: true });
        };
        tarjetas.append(tarjeta);
    }
    document.getElementById("estado").textContent = filtradas.length
        ? "Mostrando " + tarjetas.children.length + " de " + filtradas.length + " especies"
        : "No se encontraron aves con ese nombre.";
    document.getElementById("mas").hidden = filtradas.length <= limite;
}

especie.onchange = () => { document.getElementById("guardar").disabled = !especie.value; };

// pageshow comprueba la sesión también cuando se usa el botón Atrás del navegador.
window.addEventListener("pageshow", verificarSesion);

window.addEventListener("DOMContentLoaded", function () {
    if (!verificarSesion()) return;
    document.getElementById("rol").textContent = usuario === "admin" ? "Administrador" : "Usuario";
    if (usuario === "admin") document.getElementById("tituloBitacora").textContent = "Bitácora general";
    limpiarFormulario();
    mostrarRegistros();
    cargarAves();
});
