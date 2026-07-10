// 1. Creamos Fx con array de 5 productos adentro
function generarProductos() {
    const productos = [
        { id: 1, name: "Auriculares Pro", description: "Sonido envolvente activo", precio: 15500, img: "auricular.webp" },
        { id: 2, name: "Aceite Natura", description: "Aceite Girasol sin TACC", precio: 12500, img: "aceite.webp" },
        { id: 3, name: "Silla Gamer", description: "Ergonómica y reclinable", precio: 135000, img: "sillagamer.webp" },
        { id: 4, name: "Teclado Mecánico", description: "Retroiluminado RGB", precio: 45000, img: "TecladoMecanico.webp" }, 
        { id: 5, name: "Mouse Vertical", description: "Inalámbrico ergonómico", precio: 28000, img: "MouseVertical.webp" }   
    ];
    return productos;
}

// 2. Definición de la oferta del día
const productoOferta = { 
    id: 6, 
    name: "Monitor Curvo 24'", 
    description: "Oferta del Día - 144Hz Full HD", 
    precio: 195000,
    img: "MonitorCurvo24.webp" 
};

// 3. Unimos los catálogos
const catalogoOriginal = generarProductos();
const catalogoActualizado = [...catalogoOriginal, productoOferta];

// 5. Inyección dinámica en la interfaz web
const contenedor = document.getElementById("contenedor-productos");

// 6. Recorremos nuestro catálogo (Agregamos atributos data- al botón)
catalogoActualizado.forEach(({ id, name, description, precio, img }) => {
    const tarjetaHTML = `
        <article class="card">
            <img src="${img}" alt="${name}" class="card__img">
            <div class="card__content">
                <h3 class="card__title">${name}</h3>
                <p class="card__description">${description}</p>
                <p class="card__price">$${precio.toLocaleString('es-AR')}</p>
                <button class="card__btn agregar-carrito" data-id="${id}" data-nombre="${name}" data-precio="${precio}">
                    Agregar al carrito <i class="fas fa-shopping-cart"></i>
                </button>
            </div>
        </article>
    `;
    contenedor.innerHTML += tarjetaHTML;
});

// ---------------- LÓGICA DEL CARRITO DE COMPRAS ----------------

// Escuchamos la carga del HTML para renderizar el carrito guardado
document.addEventListener('DOMContentLoaded', function() {
    cargarCarrito();
    configurarEventos();
});

function configurarEventos() {
    // Capturamos los botones recién inyectados
    var botonesAgregar = document.getElementsByClassName('agregar-carrito');
    for (var i = 0; i < botonesAgregar.length; i++) {
        botonesAgregar[i].addEventListener('click', agregarProducto);
    }

    // Evento vaciar carrito
    document.getElementById('vaciar-carrito').addEventListener('click', function() {
        localStorage.removeItem('carrito');
        cargarCarrito();
    });
}

function agregarProducto(event) {
    // Buscamos el botón clickeado de forma segura
    var boton = event.target.closest('.agregar-carrito');
    
    var producto = {
        id: boton.getAttribute('data-id'),
        nombre: boton.getAttribute('data-nombre'),
        precio: boton.getAttribute('data-precio')
    };
    
    var carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    carrito.push(producto);
    localStorage.setItem('carrito', JSON.stringify(carrito));
    cargarCarrito();
}

function cargarCarrito() {
    var listaCarrito = document.getElementById('lista-carrito');
    listaCarrito.innerHTML = '';
    
    var carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    
    for (var i = 0; i < carrito.length; i++) {
        var producto = carrito[i];
        var li = document.createElement('li');
        // Parseamos el precio a número para que vuelva a verse lindo con formato local
        var precioNum = Number(producto.precio);
        li.innerHTML = `<span>${producto.nombre}</span> <strong>$${precioNum.toLocaleString('es-AR')}</strong>`;
        listaCarrito.appendChild(li);
    }
}

