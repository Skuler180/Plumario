function mostrarAcciones(fila, registro) {
    fila.querySelector(".acciones").hidden = false;
    fila.querySelector(".editar").onclick = () => editarRegistro(registro);
    fila.querySelector(".revisar").hidden = registro.revisado;
    fila.querySelector(".revisar").onclick = () => revisarRegistro(registro.id);
    fila.querySelector(".eliminar").onclick = () => eliminarRegistro(registro.id);
}

function editarRegistro(registro) {
    if (!verificarSesion() || usuario !== "admin") return;
    especie.value = registro.uid;
    if (!especie.value) especie.add(new Option(registro.nombre, registro.uid, false, true));
    document.getElementById("guardar").disabled = false;
    idEdicion = registro.id;
    fecha.value = registro.fecha;
    lugar.value = registro.lugar;
    nota.value = registro.nota;
    document.getElementById("tituloFormulario").textContent = "Editar avistamiento";
    document.getElementById("cancelar").hidden = false;
    aviso.textContent = "";
    lugar.focus();
}

function revisarRegistro(id) {
    if (!verificarSesion() || usuario !== "admin") return;
    const registros = obtenerRegistros();
    const registro = registros.find(r => r.id === id);
    if (registro) {
        registro.revisado = true;
        guardarLista(registros);
    }
}

function eliminarRegistro(id) {
    if (!verificarSesion() || usuario !== "admin") return;
    if (!confirm("¿Eliminar este avistamiento?")) return;
    guardarLista(obtenerRegistros().filter(r => r.id !== id));
    if (idEdicion === id) limpiarFormulario();
    aviso.textContent = "Avistamiento eliminado.";
}
