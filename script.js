// FOTOS DEL ÁLBUM
let photos = [
    "fotos/foto1.jpg",
    "fotos/foto2.jpg",
    "fotos/foto3.jpg",
    "fotos/foto4.jpg"
];

let currentPage = 0;

// Elementos
const left = document.getElementById("pageLeft");
const right = document.getElementById("pageRight");

// Animación de las páginas
function animatePages() {
    left.style.animation = "pageTurn 0.6s ease";
    right.style.animation = "pageTurn 0.6s ease";

    setTimeout(() => {
        left.style.animation = "";
        right.style.animation = "";
    }, 600);
}

// Mostrar páginas
function renderBook() {
    left.innerHTML = `<img src="${photos[currentPage]}" />`;

    right.innerHTML = photos[currentPage + 1]
        ? `<img src="${photos[currentPage + 1]}" />`
        : `<div style="display:flex;justify-content:center;align-items:center;height:100%;font-size:2rem;color:#c22173;">❤️</div>`;
}

renderBook();

// Botón siguiente
document.getElementById("nextBtn").onclick = () => {
    if (currentPage < photos.length - 2) {
        currentPage += 2;
        renderBook();
        animatePages();
    }
};

// Botón anterior
document.getElementById("prevBtn").onclick = () => {
    if (currentPage > 0) {
        currentPage -= 2;
        renderBook();
        animatePages();
    }
};

// Agregar nuevas fotos desde el dispositivo
document.getElementById("addPhotoBtn").onclick = () => {
    const fileInput = document.getElementById("photoFile");

    if (fileInput.files.length === 0) {
        alert("Selecciona una foto primero");
        return;
    }

    const file = fileInput.files[0];
    const url = URL.createObjectURL(file);

    photos.push(url);
    fileInput.value = "";

    renderBook();
    animatePages();

    alert("Foto agregada al álbum ❤️");
};

// Mariposas animadas
function createButterfly() {
    const b = document.createElement("div");
    b.classList.add("butterfly");
    b.style.left = Math.random() * 100 + "vw";
    b.style.animationDuration = (7 + Math.random() * 4) + "s";
    document.getElementById("butterflies-container").appendChild(b);

    setTimeout(() => b.remove(), 12000);
}

setInterval(createButterfly, 900);

// Corazones flotando
function createHeart() {
    const h = document.createElement("div");
    h.classList.add("heart");
    h.innerHTML = "❤️";
    h.style.left = Math.random() * 100 + "vw";
    h.style.animationDuration = (2 + Math.random() * 2) + "s";

    document.body.appendChild(h);
    setTimeout(() => h.remove(), 4000);
}

setInterval(createHeart, 1500);
