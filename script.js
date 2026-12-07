
// Selecionando o formulário
const formulario = document.getElementById("formulario");

// Selecionando os campos
const telefone = document.getElementById("telefone");
const email = document.getElementById("email");
const cpf = document.getElementById("cpf");
const nascimento = document.getElementById("nascimento");

// Função para mostrar mensagens de erro
function mostrarErro(campo, mensagem) {
    document.getElementById("erro-" + campo).textContent = mensagem;
}

// Função para limpar as mensagens de erro
function limparErros() {
    const erros = document.querySelectorAll(".erro");

    erros.forEach(function(erro) {
        erro.textContent = "";
    });
}

// Verificar telefone
function validarTelefone(valor) {
    const numeros = valor.replace(/\D/g, "");

    return numeros.length === 10 || numeros.length === 11;
}

// Verificar e-mail
function validarEmail(valor) {
    const formato = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return formato.test(valor);
}

// Verificar CPF
function validarCPF(valor) {
    const numero = valor.replace(/\D/g, "");

    if (numero.length !== 11) {
        return false;
    }

    if (/^(\d)\1{10}$/.test(numero)) {
        return false;
    }

    let soma = 0;

    for (let i = 0; i < 9; i++) {
        soma += Number(numero[i]) * (10 - i);
    }

    let digito1 = (soma * 10) % 11;

    if (digito1 === 10) {
        digito1 = 0;
    }

    if (digito1 !== Number(numero[9])) {
        return false;
    }

    soma = 0;

    for (let i = 0; i < 10; i++) {
        soma += Number(numero[i]) * (11 - i);
    }

    let digito2 = (soma * 10) % 11;

    if (digito2 === 10) {
        digito2 = 0;
    }

    return digito2 === Number(numero[10]);
}

// Verificar data de nascimento
function validarNascimento(valor) {
    if (!valor) {
        return false;
    }

    const partes = valor.split("-");
    const ano = Number(partes[0]);
    const mes = Number(partes[1]);
    const dia = Number(partes[2]);

    const data = new Date(ano, mes - 1, dia);
    const hoje = new Date();

    hoje.setHours(0, 0, 0, 0);

    const dataValida =
        data.getFullYear() === ano &&
        data.getMonth() === mes - 1 &&
        data.getDate() === dia;

    return dataValida && data <= hoje;
}

// Quando o formulário for enviado
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    limparErros();

    let formularioValido = true;

    if (!validarTelefone(telefone.value)) {
        mostrarErro("telefone", "Insira um número de telefone válido.");
        formularioValido = false;
    }

    if (!validarEmail(email.value)) {
        mostrarErro("email", "Insira um e-mail válido.");
        formularioValido = false;
    }

    if (!validarCPF(cpf.value)) {
        mostrarErro("cpf", "Insira um CPF válido.");
        formularioValido = false;
    }

    if (!validarNascimento(nascimento.value)) {
        mostrarErro("nascimento", "Insira uma data válida e que não esteja no futuro.");
        formularioValido = false;
    }

    if (formularioValido) {
        alert("Todos os dados foram preenchidos corretamente!");
    }

});
