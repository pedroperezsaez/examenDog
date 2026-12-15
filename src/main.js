import "./style.css";

const apiKey = import.meta.env.VITE_API_KEY;
const lista = document.getElementById("lista");
const buscador = document.getElementById("buscador");
const cantidad = document.getElementById("cantidad");
const orden = document.getElementById("orden");

async function obtenerRazas(nombre = "") {
  lista.innerHTML = "";

  let url =
    "https://api.thedogapi.com/v1/breeds?limit=" +
    cantidad.value +
    "&page=" +
    pagina +
    "&order=" +
    orden.value;

  if (nombre != "") {
    url =
      "https://api.thedogapi.com/v1/breeds/search?q=" +
      nombre +
      "&limit=" +
      cantidad.value +
      "&page=" +
      pagina +
      "&order=" +
      orden.value;
  }

  const resspuesta = await fetch(url, {
    headers: {
      "x-api-key": apiKey,
    },
  });

  const razas = await resspuesta.json();

  for (const raza of razas) {
    lista.innerHTML += `
        <li>
            <p>${raza.name}</p>
            <img src="${raza.image.url}" alt="${"perro"}" width="200">
        </li>
    `;
  }
}
const anterior = document.getElementById("anterior");
let pagina = 0;
obtenerRazas();

buscador.addEventListener("input", function () {
  obtenerRazas(buscador.value);
});
cantidad.addEventListener("input", function () {
  obtenerRazas(buscador.value);
});

const siguiente = document.getElementById("siguiente");
siguiente.addEventListener("click", function () {
  pagina++;
  obtenerRazas(buscador.value);
});

anterior.addEventListener("click", function () {
  if (pagina > 0) {
    pagina--;
    obtenerRazas(buscador.value);
  }
});
orden.addEventListener("change", function () {
  pagina = 0;
  obtenerRazas(buscador.value);
});
