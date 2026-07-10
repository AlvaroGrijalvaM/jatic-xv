// Mostrar el botón cuando se hace scroll hacia abajo
window.onscroll = function () {
    const btn = document.getElementById("btn-top");
    if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
        btn.style.display = "block";
    } else {
        btn.style.display = "none";
    }
};

// Función para volver al inicio
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}