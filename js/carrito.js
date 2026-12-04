// carrito.js
// Este archivo se ejecuta en carrito.html y muestra/actualiza el contenido guardado.

const contenedorCarrito = document.getElementById("contenido-carrito");

function obtenerCarrito() {
  return JSON.parse(localStorage.getItem("carrito")) || [];
}

function guardarCarrito(carrito) {
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

function formatoPrecio(valor) {
  return valor.toLocaleString("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0
  });
}

function actualizarContador() {
  const carrito = obtenerCarrito();
  const cantidadTotal = carrito.reduce(function(total, producto) {
    return total + producto.cantidad;
  }, 0);

  const contador = document.getElementById("contador-carrito");
  if (contador) {
    contador.textContent = cantidadTotal;
  }
}

function mostrarCarrito() {
  const carrito = obtenerCarrito();
  actualizarContador();

  if (carrito.length === 0) {
    contenedorCarrito.innerHTML = `
      <div class="carrito-vacio">
        <i class="fa-solid fa-cart-shopping"></i>
        <h2>Tu carrito está vacío</h2>
        <p>Agregá productos desde nuestra página.</p>
        <a class="boton" href="index.html#productos">Ver productos</a>
      </div>
    `;
    return;
  }

  let filas = "";

  carrito.forEach(function(producto) {
    const subtotal = producto.precio * producto.cantidad;

    filas += `
      <article class="item-carrito">
        <img src="${producto.imagen}" alt="${producto.nombre}">
        <div class="item-carrito-info">
          <h3>${producto.nombre}</h3>
          <p>Precio unitario: ${formatoPrecio(producto.precio)}</p>
          <div class="controles-cantidad">
            <button type="button" class="btn-cantidad" data-accion="restar" data-id="${producto.id}" aria-label="Restar una unidad">−</button>
            <span>${producto.cantidad}</span>
            <button type="button" class="btn-cantidad" data-accion="sumar" data-id="${producto.id}" aria-label="Sumar una unidad">+</button>
          </div>
        </div>
        <div class="item-carrito-subtotal">
          <strong>${formatoPrecio(subtotal)}</strong>
          <button type="button" class="btn-eliminar" data-id="${producto.id}">
            <i class="fa-solid fa-trash"></i> Eliminar
          </button>
        </div>
      </article>
    `;
  });

  const total = carrito.reduce(function(acumulador, producto) {
    return acumulador + producto.precio * producto.cantidad;
  }, 0);

  const cantidadTotal = carrito.reduce(function(acumulador, producto) {
    return acumulador + producto.cantidad;
  }, 0);

  contenedorCarrito.innerHTML = `
    <section class="lista-carrito">
      ${filas}
    </section>
    <section class="resumen-carrito">
      <p>Unidades en el carrito: <strong>${cantidadTotal}</strong></p>
      <p class="total-carrito">Total: <strong>${formatoPrecio(total)}</strong></p>
      <div class="acciones-carrito">
        <a class="boton boton-secundario" href="index.html#productos">Seguir comprando</a>
        <button type="button" id="vaciar-carrito" class="btn-vaciar">Vaciar carrito</button>
        <button type="button" id="finalizar-compra" class="btn-finalizar">Simular compra</button>
      </div>
      <p id="mensaje-compra" class="mensaje-compra" aria-live="polite"></p>
    </section>
  `;

  agregarEventosCarrito();
}

function agregarEventosCarrito() {
  document.querySelectorAll(".btn-cantidad").forEach(function(boton) {
    boton.addEventListener("click", function() {
      const carrito = obtenerCarrito();
      const producto = carrito.find(function(item) {
        return item.id === boton.dataset.id;
      });

      if (!producto) return;

      if (boton.dataset.accion === "sumar") {
        producto.cantidad++;
      } else if (producto.cantidad > 1) {
        producto.cantidad--;
      }

      guardarCarrito(carrito);
      mostrarCarrito();
    });
  });

  document.querySelectorAll(".btn-eliminar").forEach(function(boton) {
    boton.addEventListener("click", function() {
      const carritoActualizado = obtenerCarrito().filter(function(producto) {
        return producto.id !== boton.dataset.id;
      });

      guardarCarrito(carritoActualizado);
      mostrarCarrito();
    });
  });

  document.getElementById("vaciar-carrito").addEventListener("click", function() {
    guardarCarrito([]);
    mostrarCarrito();
  });

  document.getElementById("finalizar-compra").addEventListener("click", function() {
    const mensaje = document.getElementById("mensaje-compra");
    mensaje.textContent = "Compra simulada correctamente. Esta práctica no realiza ningún cobro.";
  });
}

mostrarCarrito();
