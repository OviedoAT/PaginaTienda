const contenedor = document.getElementById("contenedor-categorias");
const buscador = document.getElementById("buscador");
const BASE_URL = "https://dummyjson.com";

const limpiarContenedor = () => {
    contenedor.innerHTML = "";
};

const obtenerCategorias = () =>
    fetch(`${BASE_URL}/products/categories`)
        .then(response => response.json());

const obtenerProductosPorCategoria = (categoria) =>
    fetch(`${BASE_URL}/products/category/${categoria.slug}`)
        .then(response => response.json())
        .then(data => ({
            nombreCategoria: categoria.name,
            productos: data.products.slice(0, 5)
        }));

const crearCardProducto = (producto) => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
        <img src="${producto.thumbnail}" alt="${producto.title}">
        <div class="card-body">
            <h3>${producto.title}</h3>
            <p class="precio">$${producto.price}</p>
            <p>Categoría: ${producto.category}</p>
            <p>Rating: ${producto.rating}</p>
        </div>
    `;

    card.addEventListener("click", () => {
        window.open(`detailProducto.html?id=${producto.id}`, "_blank");
    });

    return card;
};

const mostrarProductos = () => {
    limpiarContenedor();

    obtenerCategorias()
        .then(categorias =>
            Promise.all(categorias.map(obtenerProductosPorCategoria))
        )
        .then(resultados => {
            resultados.forEach(({ nombreCategoria, productos }) => {

                const seccion = document.createElement("section");
                seccion.classList.add("categoria");

                seccion.innerHTML = `
                    <h2>${nombreCategoria}</h2>
                    <div class="productos"></div>
                `;

                const contenedorProductos = seccion.querySelector(".productos");

                productos.forEach(producto => {
                    contenedorProductos.appendChild(crearCardProducto(producto));
                });

                contenedor.appendChild(seccion);
            });
        })
        .catch(error => console.error("Error:", error));
};

const mostrarCoincidencia = () => {
    const texto = buscador.value.trim();

    if (texto === "") {
        mostrarProductos();
        return;
    }

    limpiarContenedor();

    fetch(`${BASE_URL}/products/search?q=${texto}`)
        .then(response => response.json())
        .then(data => {
            const productos = data.products;

            const seccion = document.createElement("section");
            seccion.classList.add("categoria");

            seccion.innerHTML = `
                <h2>Resultados para: "${texto}"</h2>
                <div class="productos"></div>
            `;

            const contenedorProductos = seccion.querySelector(".productos");

            if (productos.length === 0) {
                contenedorProductos.innerHTML = "<p>No se encontraron productos.</p>";
            } else {
                productos.forEach(producto => {
                    contenedorProductos.appendChild(crearCardProducto(producto));
                });
            }

            contenedor.appendChild(seccion);
        })
        .catch(error => console.error("Error en búsqueda:", error));
};

mostrarProductos();