// productos.js
// Este archivo se ejecuta en index.html y administra los botones "Agregar al carrito".

const botonesAgregar = document.querySelectorAll(".btn-agregar");

botonesAgregar.forEach(function(boton) {
  boton.addEventListener("click", function() {
    const tarjeta = boton.closest(".card");

    // Leemos los datos de la tarjeta existente. No duplicamos el catálogo.
    const producto = {
      id: tarjeta.dataset.id,
      nombre: tarjeta.querySelector("h3").textContent,
      precio: Number(tarjeta.dataset.precio),
      imagen: tarjeta.querySelector("img").getAttribute("src"),
      cantidad: 1
    };

    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    // Si el producto ya está en el carrito, aumentamos su cantidad.
    const productoEnCarrito = carrito.find(function(item) {
      return item.id === producto.id;
    });

    if (productoEnCarrito) {
      productoEnCarrito.cantidad++;
    } else {
      carrito.push(producto);
    }

    localStorage.setItem("carrito", JSON.stringify(carrito));
    actualizarContador();

    boton.innerHTML = '<i class="fa-solid fa-check"></i> Agregado';
    setTimeout(function() {
      boton.innerHTML = '<i class="fa-solid fa-cart-plus"></i> Agregar al carrito';
    }, 900);
  });
});

function actualizarContador() {
  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  const cantidadTotal = carrito.reduce(function(total, producto) {
    return total + producto.cantidad;
  }, 0);

  const contador = document.getElementById("contador-carrito");
  if (contador) {
    contador.textContent = cantidadTotal;
  }
}

actualizarContador();
