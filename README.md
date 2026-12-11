# Avaliação prática — Cadastro de aluno

Crie uma página HTML com um formulário de cadastro contendo exatamente estes
6 campos:

1. Nome do aluno;
2. Idade;
3. Nota da primeira prova;
4. Nota da segunda prova;
5. Nota da terceira prova;
6. Número de faltas.

Ao enviar o formulário, o JavaScript deverá capturar os dados, realizar os
cálculos e exibir o resultado final em um `alert()`.

## Estrutura dos arquivos

Organize o projeto da seguinte forma:

```text
test-devfull/
├── index.html
├── js/
│   └── app.js
└── css/
    └── style.css
```

Os nomes dos arquivos deverão ser exatamente:

- `index.html`: arquivo principal da página;
- `js/app.js`: arquivo obrigatório com todo o código JavaScript;
- `css/style.css`: arquivo opcional para estilizar a página.

No arquivo `index.html`, faça a ligação com o JavaScript usando:

```html
<script src="js/app.js"></script>
```

Caso utilize CSS, faça a ligação usando:

```html
<link rel="stylesheet" href="css/style.css" />
```

## Regras da avaliação

O programa deverá:

- impedir o recarregamento da página usando `preventDefault()`;
- capturar os elementos do HTML usando `querySelector()`;
- verificar se todos os campos foram preenchidos;
- converter os valores numéricos usando `Number()`;
- calcular a média das três notas;
- informar a situação do aluno:
  - média maior ou igual a 7: **Aprovado**;
  - média entre 5 e 6,9: **Recuperação**;
  - média menor que 5: **Reprovado**;
- informar a situação da frequência:
  - até 5 faltas: **Frequência regular**;
  - mais de 5 faltas: **Frequência baixa**;
- mostrar todas as informações em um `alert()`.

## Funções obrigatórias

O código deverá possuir as funções abaixo, com exatamente estes nomes:

### `validarCampos()`

Verifica se os campos obrigatórios foram preenchidos. Deve retornar `true` ou
`false`.

### `calcularMedia()`

Calcula a média das três notas e retorna o resultado.

### `verificarSituacao(media)`

Recebe a média como parâmetro e retorna `"Aprovado"`, `"Recuperação"` ou
`"Reprovado"`.

### `verificarFrequencia(faltas)`

Recebe o número de faltas como parâmetro e retorna `"Frequência regular"` ou
`"Frequência baixa"`.

### `mostrarResultado()`

Monta a mensagem final e exibe os dados do cadastro usando `alert()`.

### `processarCadastro()`

É a função principal. Deve validar os campos, chamar as outras funções e
organizar a execução do cadastro.

O evento de envio do formulário deverá chamar a função `processarCadastro()`.

## Exemplo de resultado

```text
Cadastro realizado!

Nome: Nathan
Idade: 19 anos
Média: 8.3
Situação: Aprovado
Faltas: 3
Frequência: Frequência regular
```

## Requisitos técnicos

Utilize no projeto:

- `querySelector()`;
- `addEventListener()`;
- `preventDefault()`;
- funções com parâmetros e retorno;
- variáveis com `const` e `let`;
- `Number()`;
- estruturas condicionais com `if` e `else`;
- operadores matemáticos e de comparação;
- `alert()`;
- `textContent` para exibir uma mensagem na página.

## Critérios de avaliação

- Estrutura HTML e formulário: **2 pontos**;
- Captura correta dos elementos: **1 ponto**;
- Validação dos campos: **1 ponto**;
- Cálculo da média: **2 pontos**;
- Uso correto das funções obrigatórias: **2 pontos**;
- Condicionais e classificação do aluno: **1 ponto**;
- Organização e funcionamento do código: **1 ponto**.
