document.getElementById("btnLogin").addEventListener("click", function () {
  const usuario = document.getElementById("usuario").value.trim();
  const password = document.getElementById("password").value.trim();
  const mensajeError = document.getElementById("mensajeError");

  // Usuarios de prueba (puedes cambiarlos o conectar a un backend luego)
  const usuarios = [
    { usuario: "cliente1", password: "12345", nombre: "Carlos Pérez" },
    { usuario: "cliente2", password: "abcde", nombre: "María Gómez" },
  ];

  // Busca si el usuario y contraseña coinciden
  const cliente = usuarios.find(
    (u) => u.usuario === usuario && u.password === password
  );

  if (cliente) {
    // Guarda los datos del usuario logueado
    localStorage.setItem("clienteActivo", JSON.stringify(cliente));

    // ✅ Redirige a la página principal (index.html)
    window.location.href = "index.html";
  } else {
    // Muestra mensaje de error si las credenciales no coinciden
    mensajeError.classList.remove("d-none");
  }
});