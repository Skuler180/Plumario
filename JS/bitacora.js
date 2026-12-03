const claveBitacora = "plumario.avistamientos";
const formulario = document.getElementById("formulario");
const fecha = document.getElementById("fecha");
const lugar = document.getElementById("lugar");
const nota = document.getElementById("nota");
const aviso = document.getElementById("aviso");
let idEdicion = null;

function obtenerRegistros() {
    return JSON.parse(localStorage.getItem(claveBitacora) || "[]");
}

function guardarLista(registros) {
    localStorage.setItem(claveBitacora, JSON.stringify(registros));
    mostrarRegistros();
}

function limpiarFormulario() {
    idEdicion = null;
    formulario.reset();
    document.getElementById("guardar").disabled = !especie.value;
    const hoy = new Date();
    fecha.valueAsNumber = Date.UTC(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
    fecha.max = fecha.value;
    document.getElementById("tituloFormulario").textContent = "Registrar avistamiento";
    document.getElementById("cancelar").hidden = true;
    aviso.textContent = "";
}

function mostrarRegistros() {
    const lista = document.getElementById("registros");
    lista.replaceChildren();
    for (const registro of obtenerRegistros()) {
        if (usuario !== "admin" && registro.autor !== usuario) continue;
        const fila = document.getElementById("registro").content.cloneNode(true);
        fila.querySelector("h3").textContent = registro.nombre;
        fila.querySelector(".datos").textContent = registro.fecha + " · " + registro.lugar + " · " + registro.autor;
        fila.querySelector(".nota").textContent = registro.nota;
        fila.querySelector(".revision").textContent = registro.revisado ? "Revisado" : "Pendiente de revisión";
        if (usuario === "admin") mostrarAcciones(fila, registro);
        lista.append(fila);
    }
    if (!lista.children.length) lista.textContent = "Todavía no hay avistamientos.";
}

formulario.onsubmit = function (evento) {
    evento.preventDefault();
    if (!verificarSesion() || (idEdicion && usuario !== "admin")) return;
    if (!especie.value || !lugar.value.trim()) {
        aviso.textContent = "Selecciona un ave y escribe el lugar.";
        return;
    }
    try {
        const registros = obtenerRegistros();
        let registro;
        if (idEdicion) {
            registro = registros.find(r => r.id === idEdicion);
            if (!registro) throw new Error("Registro eliminado");
        } else {
            registro = { id: crypto.randomUUID(), autor: usuario, revisado: false };
            registros.push(registro);
        }
        registro.uid = especie.value;
        registro.nombre = especie.selectedOptions[0].text;
        registro.fecha = fecha.value;
        registro.lugar = lugar.value.trim();
        registro.nota = nota.value.trim();
        guardarLista(registros);
        limpiarFormulario();
        aviso.textContent = "Avistamiento guardado.";
    } catch {
        aviso.textContent = "No se pudo guardar el registro en este navegador.";
    }
};
