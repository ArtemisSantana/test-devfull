const formulario = document.querySelector("#form-nome");
const inputNome = document.querySelector("#input-nome");
const inputIdade = document.querySelector("#input-idade");
const inputNota1 = document.querySelector("#input-nota1");
const inputNota2 = document.querySelector("#input-nota2");
const inputNota3 = document.querySelector("#input-nota3");
const inputFaltas = document.querySelector("#input-faltas");
const mensagem = document.querySelector("#mensagem");

const nome = inputNome.value;
const idade = Number(inputIdade.value);
const nota1 = Number(inputNota1.value);
const nota2 = Number(inputNota2.value);
const nota3 = Number(inputNota3.value);
const faltas = Number(inputFaltas.value);

function validarCampos() {
    
    if (nome === "" || data === "" || nota1 === "" || nota2 === "" || nota3 === "" || faltas === "") {
        mensagem.textContent = "preencha todos os campos.";
    return;
    } 
};

function calcularMedia(nota1, nota2, nota3) {
    return (nota1 + nota2 + nota3) / 3;
};

function verificarSituacao(media) {

    const sit = "";

    if (media >= 7) {
        sit = "Aprovado";
     }
     if (media <= 6.9) {
        sit = "Recuperção";
     }
     if (media <= 5) {
        sit = "Reprovado";
     }

     return sit;
};

function verificarFrequencia(faltas) {

    const fre = "";

    if (faltas <= 5) {
        fre = "Frequência regular";
    }
    if (faltas > 5) {
        fre = "Frequência abaixo";
    }
};

function mostrarResultado(nome, idade, media, faltas) {
    const verificarSituacao = verificarSituacao(media);
};

function processarCadastro() {
     validarCampos();
    const media = calcularMedia(nota1, nota2, nota3);
    const situacao = verificarSituacao(media);
    const frequencia = verificarFrequencia(faltas);

    mensagem.textContent = " Nome :" + nome + " Idade: " + idade + " Média: " + media + " Situação " + situacao + " Faltas: " + faltas + " Frequência " + frequencia;
    console.log(mensagem.value);
}

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    processarCadastro();

});