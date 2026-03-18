// --- Agregar producto al carrito ---
function agregarAlCarrito(nombre, precio) {
  let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
  carrito.push({ nombre, precio });
  localStorage.setItem('carrito', JSON.stringify(carrito));
  alert(`${nombre} agregado al carrito 🛒`);
}

// --- Mostrar el carrito ---
function mostrarCarrito() {
  const carrito = JSON.parse(localStorage.getItem('carrito')) || [];
  const tabla = document.querySelector('#tabla-carrito tbody');
  const totalTexto = document.getElementById('total');
  
  if (!tabla) return; // Evita error si no existe la tabla

  tabla.innerHTML = '';
  let total = 0;

  carrito.forEach((item, index) => {
    const fila = `
      <tr>
        <td>${item.nombre}</td>
        <td>$${item.precio.toLocaleString()}</td>
        <td><button onclick="eliminarProducto(${index})">❌ Eliminar</button></td>
      </tr>`;
    tabla.innerHTML += fila;
    total += item.precio;
  });

  totalTexto.textContent = `Total a pagar: $${total.toLocaleString()}`;
}

// --- Eliminar producto individual ---
function eliminarProducto(indice) {
  let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
  carrito.splice(indice, 1);
  localStorage.setItem('carrito', JSON.stringify(carrito));
  mostrarCarrito();
}

// --- Vaciar carrito ---
function vaciarCarrito() {
  localStorage.removeItem('carrito');
  mostrarCarrito();
}

// --- Mostrar carrito si estamos en la página del carrito ---
document.addEventListener('DOMContentLoaded', mostrarCarrito);