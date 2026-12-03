document.getElementById("login").onsubmit = function (evento) {
    evento.preventDefault();
    const usuario = document.getElementById("usuario").value.trim().toLowerCase();
    const clave = document.getElementById("clave").value;

    const esAdmin = usuario === "admin" && clave === "admin123";
    const esUsuario = usuario === "usuario" && clave === "aves123";
    if (esAdmin || esUsuario) {
        sessionStorage.setItem("plumario.sesion", usuario);
        window.location.href = "HTML/aves.html";
    } else {
        document.getElementById("mensaje").textContent = "Revisa tu usuario y contraseña.";
    }
};
