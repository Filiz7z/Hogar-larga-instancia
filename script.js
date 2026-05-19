
document.addEventListener("DOMContentLoaded", () => {
    console.log("Mi Web App cargada correctamente 🚀");
});


function solicitarServicio(servicio) {
    alert("Has solicitado el servicio de: " + servicio);
}



document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});


window.onload = () => {
    console.log("Bienvenido al sistema de servicios 🧓💙");
};