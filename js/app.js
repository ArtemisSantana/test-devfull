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
    
    if (nome === "" || idade === "" || nota1 === "" || nota2 === "" || nota3 === "" || faltas === "") {
        mensagem.textContent = "preencha todos os campos.";
    return;
    } 
};

function calcularMedia(nota1, nota2, nota3) {
    return (nota1 + nota2 + nota3) / 3;
};

function verificarSituacao(media) {

    if (media >= 7) {
        return "Aprovado.";
     }
     if (media <= 6.9) {
        return "Recuperção";
     }
     if (media <= 5) {
        return "Reprovado";
     }
};

function verificarFrequencia(faltas) {

    if (faltas <= 5) {
        return "Frequência regular";
    }
    if (faltas > 5) {
        return "Frequência abaixo";
    }
};

function mostrarResultado() {
    
    const media_nota = calcularMedia(nota1, nota2, nota3);
    const situacao = verificarSituacao(media_nota);
    const frequencia = verificarFrequencia(faltas);

    const resultado = "Nome: " + nome + "\n Idade: " + idade + "\n Média: " + media_nota + "\n Situação: " + situacao + "\n Faltas: " + frequencia;
    

    return resultado;
    
};

function processarCadastro() {

    return mostrarResultado();


};

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    //validarCampos();
    alert(processarCadastro());

});