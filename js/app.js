const formulario = document.querySelector("#form-nome");
const inputNome = document.querySelector("#input-nome");
const inputIdade = document.querySelector("#input-idade");
const inputNota1 = document.querySelector("#input-nota1");
const inputNota2 = document.querySelector("#input-nota2");
const inputNota3 = document.querySelector("#input-nota3");
const inputFaltas = document.querySelector("#input-faltas");
const mensagem = document.querySelector("#mensagem");


function validarCampos() {

    if (inputNome.value === "" || 
        Number(inputIdade.value) === 0 || 
        Number(inputNota1.value) === 0 || 
        Number(inputNota2.value) === 0 || 
        Number(inputNota3.value) === 0 || 
        Number(inputFaltas.value) === 0
    )  {
       return true;
    } 
}

function calcularMedia(nota1, nota2, nota3) {
    return (nota1 + nota2 + nota3) / 3;
}

function verificarSituacao(media) {

    if (media >= 7)
        return "Aprovado.";
    if (media <= 6.9)
        return "Recuperção";
    if (media <= 5)
        return "Reprovado";
}

function verificarFrequencia(faltas) {

    if (faltas <= 5)
        return "Frequência regular";
    if (faltas > 5)
        return "Frequência abaixo";
}

function mostrarResultado(nota1, nota2, nota3) {
    
    const media_nota = calcularMedia(nota1, nota2, nota3);
    const situacao = verificarSituacao(media_nota);
    const frequencia = verificarFrequencia(Number(inputFaltas.value));

    const resultado = "Nome: " + inputNome.value + 
        "\n Idade: " + Number(inputIdade.value) + 
        "\n Média: " + media_nota + 
        "\n Situação: " + situacao + 
        "\n Faltas: " + frequencia;

    return resultado;
    
}

function processarCadastro() {
    return mostrarResultado(
        Number(inputNota1.value),
        Number(inputNota2.value), 
        Number(inputNota3.value)
    );
}

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    
    if(validarCampos())
        alert("preencha todos os campos.");
    else 
        alert(processarCadastro());
});