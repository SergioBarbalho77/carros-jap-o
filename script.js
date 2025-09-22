document.addEventListener("DOMContentLoaded", function() {
    const carros = document.querySelectorAll(".carro");

    carros.forEach(carro => {
        carro.addEventListener("mouseover", () => {
            carro.style.transform = "scale(1.05)";
            carro.style.transition = "transform 0.3s ease";
        });

        carro.addEventListener("mouseout", () => {
            carro.style.transform = "scale(1)";
        });
    });
});
