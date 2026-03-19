const container = document.querySelector(".container");
const registerBtn = document.querySelector(".register__btn");
const loginBtn = document.querySelector(".login__btn");

const nome = document.getElementById('nome');
const email = document.getElementById('email');
const senha = document.getElementById('senha');
const senhaConfirmar = document.getElementById('senhaConfirmar')
const idade = document.getElementById('idade');
const cpf = document.getElementById('cpf');
const form = document.getElementById('formulario');
const msgError = document.getElementsByClassName('msgError')[0];

registerBtn.addEventListener("click", () => {
  container.classList.add("active");
});

loginBtn.addEventListener("click", () => {
  container.classList.remove("active");
});

cpf.addEventListener("input", (event) => {
    let cpfCheck =  event.target.value.replace(/\D/g, "");
    if(cpfCheck.length > 11) cpfCheck = cpfCheck.slice(0, 11);
    cpfCheck = cpfCheck.replace(/(\d{3})(\d)/, "$1.$2");
    cpfCheck = cpfCheck.replace(/(\d{3})(\d)/, "$1.$2");
    cpfCheck = cpfCheck.replace(/(\d{3})(\d{1,2})$/, "$1-$2");
   
    event.target.value = cpfCheck;
})

idade.addEventListener("input", (event) => {
    let idadeCheck = event.target.value.replace(/\D/g, "");
    if(idadeCheck.length > 3) idadeCheck = idadeCheck.slice(0, 3);
    event.target.value = idadeCheck;
})

const checkNome = () => {
    const regex = /^[a-zA-ZÀ-ÿ\s]+$/;
    const valido = nome.value.length >= 3 && regex.test(nome.value);
    exibirErro(nome, valido, '')

    return valido;
}

const checkEmail = () => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const valido = regex.test(email.value);
    exibirErro(email, valido, '');

    return valido;
}

const checkSenha = () => {
    const regex = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{10,}$/
    const valido = regex.test(senha.value);
    exibirErro(senha, valido, '');

    return valido;
}

const checkConfirmarSenha = () => {
    const valido = senhaConfirmar.value === senha.value && senhaConfirmar.value !== "";
    exibirErro(senhaConfirmar, valido, '');

    return valido;
}

const checkIdade = () => {
    const regex = parseInt(idade.value);
    const valido = regex >= 18 && regex <= 120;
    exibirErro(idade, valido, '');

    return valido;
}

const checkCpf = () => {
    const valido = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/.test(cpf.value);
    exibirErro(cpf, valido, '');
   
    return valido;
}

function exibirErro(input, condicao, mensagem){
    let erroMensagem = input.nextElementSibling;

    if(condicao){
        input.style.borderColor = "green";
         if (erroMensagem && erroMensagem.classList.contains('msg-erro')) erroMensagem.innerText = "";
    }else{
        input.style.borderColor = "red";
        if (erroMensagem && erroMensagem.classList.contains('msg-erro')) {
             erroMensagem.innerText = mensagem;
             erroMensagem.style.color = "red";
         }
    }
}

const validarTudo = () => {
    const formValido = checkNome() && checkEmail() && checkSenha() && checkConfirmarSenha() && checkIdade() && checkCpf();
    return formValido
}

[nome, email, senha, senhaConfirmar, idade, cpf].forEach(item => {
    item.addEventListener("input", validarTudo);
});

const createDisplayMsgError = (mensagem) => {
    msgError.textContent = mensagem;
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    if(!checkNome()){
        createDisplayMsgError('Nome inválido')
        msgError.style.color = 'red'
        return
    }else{
        createDisplayMsgError('')
    }

     if(!checkEmail()){
        createDisplayMsgError('Email inválido')
        msgError.style.color = 'red'
        return
    }else{
        createDisplayMsgError('')
    }

    if(!checkSenha()){
        createDisplayMsgError('Senha inválida \n Deve conter ao minimo: 1 Numero, 1 letra e 1 caracter especial')
        msgError.style.color = 'red'
        return
    }else{
        createDisplayMsgError('')
    }

    if(!checkConfirmarSenha()){
        createDisplayMsgError('As senhas não são iguais')
        msgError.style.color = 'red'
        return
    }else{
        createDisplayMsgError('')
    }

    if(!checkIdade()){
        createDisplayMsgError('Essa idade não pode ser processada')
        msgError.style.color = 'red'
        return
    }

    if(!checkCpf()){
        createDisplayMsgError('Cpf está incompleto')
        msgError.style.color = 'red'
        return
    }else{
        createDisplayMsgError('')
    }

    if(!validarTudo()){
        return
    }

    console.log("Teste envio de formulário")
})

window.addEventListener("keydown", () => {
    if(!validarTudo()){
        return
    }

    console.log("Teste envio de formulário")
})