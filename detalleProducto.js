const contenedor = document.getElementById("detalle-producto");
const BASE_URL = "https://dummyjson.com";

const obtenerIdProducto = () => {
    const params = new URLSearchParams(window.location.search);
    return params.get("id");
};

const obtenerProducto = (id) =>
    fetch(`${BASE_URL}/products/${id}`)
        .then(response => response.json());

const obtenerComentarios = (id) =>
    fetch(`${BASE_URL}/products/${id}`)
        .then(response => response.json())
        .then(data => data.reviews || []);

const mostrarProducto = (producto, comentarios) => {

    const cardProducto = document.createElement("div");
    cardProducto.classList.add("card-producto");

    cardProducto.innerHTML = `
        <h2>${producto.title}</h2>
        <img src="${producto.thumbnail}" alt="${producto.title}">
        <p><strong>Precio:</strong> $${producto.price}</p>
        <p><strong>Categoría:</strong> ${producto.category}</p>
        <p><strong>Rating:</strong> ⭐ ${producto.rating}</p>
        <p><strong>Descripción:</strong> ${producto.description}</p>
    `;

    const seccionComentarios = document.createElement("div");
    seccionComentarios.classList.add("seccion-comentarios");

    seccionComentarios.innerHTML = `
        <h3>Comentarios</h3>
        <div id="comentarios"></div>
    `;

    const contenedorComentarios = seccionComentarios.querySelector("#comentarios");

    if (comentarios.length === 0) {
        contenedorComentarios.innerHTML = "<p>No hay comentarios.</p>";
    } else {
        comentarios.forEach(comentario => {
            const divComentario = document.createElement("div");
            divComentario.classList.add("comentario");

            divComentario.innerHTML = `
                <div class="rating">${comentario.rating}</div>
                <div class="texto">"${comentario.comment}"</div>
                <div class="autor">– ${comentario.reviewerName}</div>
            `;

            contenedorComentarios.appendChild(divComentario);
        });
    }

    contenedor.appendChild(cardProducto);
    contenedor.appendChild(seccionComentarios);
};

const iniciar = () => {
    const id = obtenerIdProducto();

    Promise.all([
        obtenerProducto(id),
        obtenerComentarios(id)
    ])
        .then(([producto, comentarios]) => {
            mostrarProducto(producto, comentarios);
        })
        .catch(error => console.error("Error:", error));
};

iniciar();
