//array de productos
const productos = [
  { id: 1, nombre: "Hamburguesa", precio: 2500 },
  { id: 2, nombre: "Pizza", precio: 3000 },
  { id: 3, nombre: "Empanadas", precio: 1500 },
  { id: 4, nombre: "Gaseosa", precio: 1500 },
  { id: 5, nombre: "Tamales", precio: 3500 }
];

//variables globales
let carrito = [];
let total = 0;

// Selección de elementos del DOM
const menu = document.getElementById("menu");
const carritoLista = document.getElementById("carrito-lista");
const totalSpan = document.getElementById("total");
const finalizarBtn = document.getElementById("finalizar");

// Funciones para manejar localStorage
function guardarCarritoEnStorage() {
    localStorage.setItem('carrito', JSON.stringify(carrito));
    localStorage.setItem('total', total.toString());
}

function cargarCarritoDesdeStorage() {
    const carritoGuardado = localStorage.getItem('carrito');
    const totalGuardado = localStorage.getItem('total');
    
    if (carritoGuardado) {
        carrito = JSON.parse(carritoGuardado);
    }
    
    if (totalGuardado) {
        total = parseFloat(totalGuardado);
    }
}

function limpiarStorage() {
    localStorage.removeItem('carrito');
    localStorage.removeItem('total');
}

// Cargar datos al iniciar la página
document.addEventListener('DOMContentLoaded', () => {
    cargarCarritoDesdeStorage();
    actualizarCarrito();
});

// Mostrar productos en el html creando elementos
productos.forEach(producto => {
    const item = document.createElement("div");
    item.classList.add("producto");
    item.innerHTML = 
        `<h3>${producto.nombre}</h3>
        <p>Precio: $${producto.precio}</p>
        <button>Añadir al carrito</button>`;

    item.querySelector("button").addEventListener("click", () => {
        agregarAlCarrito(producto);
    });

    menu.appendChild(item);
});

function agregarAlCarrito(producto) {
    carrito.push(producto);
    total += producto.precio;
    guardarCarritoEnStorage(); // Guardar después de cada cambio
    actualizarCarrito();
}

function eliminarDelCarrito(i) {
    total -= carrito[i].precio;
    carrito.splice(i, 1);
    guardarCarritoEnStorage(); // Guardar después de cada cambio
    actualizarCarrito();
}

function actualizarCarrito() {
    carritoLista.innerHTML = "";
    carrito.forEach((item, i) => {
        const li = document.createElement("li");
        li.innerHTML = 
            `${item.nombre} - $${item.precio} 
            <button class="eliminar">Eliminar</button>`;

        li.querySelector(".eliminar").addEventListener("click", () => {
            eliminarDelCarrito(i);
        });

        carritoLista.appendChild(li);
    });

    totalSpan.textContent = total;
}

finalizarBtn.addEventListener("click", () => {
    if (carrito.length === 0) {
        alert("El carrito está vacío.");
    } else {
        alert(`Gracias por tu compra. Total: $${total}`);
        carrito = [];
        total = 0;
        limpiarStorage(); // Limpiar localStorage al finalizar compra
        actualizarCarrito();
    }
});


