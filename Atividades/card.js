document.addEventListener("DOMContentLoaded", function () {

    const botao = document.getElementById("botaoTema");
    const body = document.body;
    const card = document.querySelector(".card");
    const skills = document.querySelectorAll(".habilidade");
    const contato = document.querySelector(".contato");

    botao.addEventListener("click", function () {

        body.classList.toggle("preto-body");
        card.classList.toggle("preto-card");
        contato.classList.toggle("preto-contato");

        skills.forEach(function(skill) {
            skill.classList.toggle("preto-habilidade");
        });

    });

});
