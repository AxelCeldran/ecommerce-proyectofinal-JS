//////////////////     CAPTURAS        ///////////////
const catalogo = document.getElementById("catalogo");
const itemsCarrito = document.getElementById("items-carrito");
const totalCarrito = document.getElementById("total");
const btnVaciarCarrito = document.getElementById("vaciar-carrito");
const btnFinalizarCompra = document.getElementById("finalizar-compra");
const btnOrdenar = document.getElementById("btn-ordenar");
const menuOrdenar = document.getElementById("menu-ordenar");
const botonesOrden = document.querySelectorAll("#menu-ordenar button");
const botonesFiltro = document.querySelectorAll("#filtros button");

//////////////////       VARIABLES  //   ARRAYS         ///////////////
let productos = [];
let carrito = [];
let filtroActivo = "todos";
let ordenActivo = "";

/////////////////////      LOCAL STORAGE          ///////////////////
//No recuerdo si esto lo vimos en clase, pero investigando vi que le aportaba mas profesionalismo al proyecto

const carritoGuardado = localStorage.getItem("carrito");

if (carritoGuardado) {

    carrito = JSON.parse(carritoGuardado);

}

renderizarCarrito();

////////////////////      FUNCIONES          //////////////////////////
function mostrarProductos(productos) {

    catalogo.innerHTML = "";

    productos.forEach((producto) => {

        let claseColor;

        if (producto.color === "Negro") {
            claseColor = "negro";
        } else {
            claseColor = "marron";
        }

        catalogo.innerHTML += `
            <div class="card-producto">

                <img src="${producto.imagen}" alt="${producto.nombre}">

                <div class="card-contenido">

                    <h3>${producto.nombre}</h3>

                    <p class="categoria">
                        ${producto.categoria}
                    </p>

                    <div class="color-indicador ${claseColor}"></div>

                    <p class="precio">
                        $${producto.precio}
                    </p>

                    <button
                        class="btn-agregar"
                        data-id="${producto.id}"
                    >
                        Agregar al carrito
                    </button>
                    
                </div>

            </div>
        `;
    });

    activarBotonesAgregar();

}

function activarBotonesAgregar() {

    const botonesAgregar = document.querySelectorAll(".btn-agregar");

    botonesAgregar.forEach((boton) => {

        boton.addEventListener("click", () => {

            const id = Number(boton.dataset.id);

            const productoEncontrado = productos.find(
                producto => producto.id === id
            );

            const productoEnCarrito = carrito.find(
                producto => producto.id === id
            );

            if(productoEnCarrito){

                productoEnCarrito.cantidad++;

            }else{
                
                carrito.push({
                    ...productoEncontrado,
                    cantidad: 1
                });

                Swal.fire({
                    icon: "success",
                    title: "Producto agregado",
                    timer: 1000,
                    showConfirmButton: false
                });

            }

            renderizarCarrito();

            guardarCarrito();

        });

    });

}

function activarBotonesEliminar() {

    const botonesEliminar = document.querySelectorAll(".btn-eliminar");

    botonesEliminar.forEach((boton) => {

        boton.addEventListener("click", () => {

            const id = Number(boton.dataset.id);

            const productoEnCarrito = carrito.find(
                producto => producto.id === id
            );

            productoEnCarrito.cantidad--;

            if(productoEnCarrito.cantidad === 0){
                carrito = carrito.filter(
                    producto => producto.id !== id
                );
            };

            renderizarCarrito();

            guardarCarrito();

        });

    });

}

function renderizarCarrito() {

    itemsCarrito.innerHTML = "";

    carrito.forEach((producto) => {

        itemsCarrito.innerHTML += `
            <div class="item-carrito">

                <span>
                    ${producto.nombre} x${producto.cantidad}
                </span>

                <button
                    class="btn-eliminar"
                    data-id="${producto.id}"
                >
                    X
                </button>

            </div>
        `;

    });

    const total = carrito.reduce((acumulador, producto) => {
        return acumulador + (producto.precio * producto.cantidad);
    }, 0);

    totalCarrito.textContent = total;

    activarBotonesEliminar();

}

function guardarCarrito() {

    localStorage.setItem(
        "carrito",
        JSON.stringify(carrito)
    );

}

function aplicarFiltrosYOrden() {

    let resultado = [...productos];

    if (filtroActivo === "hombre") {

        resultado = resultado.filter(
            producto => producto.categoria === "hombre"
        );

    }else if (filtroActivo === "mujer"){

        resultado = resultado.filter(
            producto => producto.categoria === "mujer"
        );

    }else if (filtroActivo === "negro"){

        resultado = resultado.filter(
            producto => producto.color === "Negro"
        );

    }else if (filtroActivo === "marron"){

        resultado = resultado.filter(
            producto => producto.color === "Marrón"
        );

    }

    if (ordenActivo === "az") {

        resultado.sort(
            (a, b) => a.nombre.localeCompare(b.nombre)
        );

    }else if (ordenActivo === "za") {

        resultado.sort(
            (a, b) => b.nombre.localeCompare(a.nombre)
        );

    }else if (ordenActivo === "precio-menor") {

        resultado.sort(
            (a, b) => a.precio - b.precio
        );

    }else if (ordenActivo === "precio-mayor") {

        resultado.sort(
            (a, b) => b.precio - a.precio
        );

    }

    mostrarProductos(resultado);

}

//////////////////        BOTONES        //////////////////

btnVaciarCarrito.addEventListener("click", () => {

    Swal.fire({
        title: "¿Vaciar carrito?",
        text: "Se eliminarán todos los productos.",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Sí, vaciar",
        cancelButtonText: "Cancelar"
    }).then((resultado) => {

        if (resultado.isConfirmed) {

            carrito = [];

            renderizarCarrito();

            guardarCarrito();

            Swal.fire({
                icon: "success",
                title: "Carrito vaciado",
                timer: 1500,
                showConfirmButton: false
            });

        }

    });

});

btnFinalizarCompra.addEventListener("click", () => {
    if (carrito.length === 0) {

        Swal.fire({
            icon: "warning",
            title: "Carrito vacío",
            text: "Agregá al menos un producto."
        });

        return;
    }

    Swal.fire({
        icon: "success",
        title: "Compra realizada",
        text: "Gracias por elegir ANNA."
    });

    carrito = [];

    renderizarCarrito();

    guardarCarrito();

});

btnOrdenar.addEventListener("click", () => {

    if (menuOrdenar.style.display === "block") {

        menuOrdenar.style.display = "none";

    }else{

        menuOrdenar.style.display = "block";

    }

});

botonesOrden.forEach((boton) => {

    boton.addEventListener("click", () => {

        const orden = boton.dataset.orden;

        if(orden === "az"){

            ordenActivo = "az";
            aplicarFiltrosYOrden();

        }else if(orden === "za"){

            ordenActivo = "za";
            aplicarFiltrosYOrden();

        }else if(orden === "precio-menor"){

            ordenActivo = "precio-menor";
            aplicarFiltrosYOrden();

        }else if(orden === "precio-mayor"){

            ordenActivo = "precio-mayor";
            aplicarFiltrosYOrden();

        }

    });

});

botonesFiltro.forEach((boton) => {
    
    boton.addEventListener("click", () => {
        
        const filtro = boton.dataset.filtro;

        if (filtro === "hombre") {

            filtroActivo = "hombre";
            aplicarFiltrosYOrden();

        }else if(filtro === "mujer"){
            
            filtroActivo = "mujer";
            aplicarFiltrosYOrden();

        }else if(filtro === "negro"){

            filtroActivo = "negro";
            aplicarFiltrosYOrden();

        }else if(filtro === "marron"){

            filtroActivo = "marron";
            aplicarFiltrosYOrden();

        }else if(filtro === "todos"){

            filtroActivo = "todos";
            aplicarFiltrosYOrden();

        }

    });

});

/////////////////////        FETCH           //////////////////////
fetch("./data/productos.json")
    .then((respuesta) => respuesta.json())
    .then((datos) => {

        productos = datos;

        mostrarProductos(productos);

});


