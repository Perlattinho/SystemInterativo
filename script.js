function saudacao() {
    let agora = new Date();
    let hora = agora.getHours();
    let mensagem = "";

    if (hora < 12) {
        mensagem = "Bom dia";
    } else if (hora < 18) {
        mensagem = "Boa tarde";
    } else {
        mensagem = "Boa noite";
    }
    document.getElementById("saudacao").innerText = mensagem;
}

function mostrarData() {
    let agora = new Date();
    
    let opcoes = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById("dataAtual").innerText = agora.toLocaleDateString('pt-BR', opcoes);
}


function atualizarRelogio() {
    let agora = new Date();
    let horario = agora.toLocaleTimeString('pt-BR');
    document.getElementById("relogio").innerText = "Hora atual: " + horario;
}


setInterval(atualizarRelogio, 1000);


function mostrarNome() {
    let nomeInput = document.getElementById("nome");
    let nome = nomeInput.value.trim(); 
    let resultado = document.getElementById("nomeFormatado");

    if (nome === "") {
        resultado.innerText = "Erro: Por favor, digite seu nome!";
        resultado.style.color = "red";
    } else {
        let nomeMaiusculo = nome.toUpperCase();
        resultado.innerText = `Olá, ${nomeMaiusculo}!`;
        resultado.style.color = "black";
    }
}


function limpar() {
    document.getElementById("nome").value = "";
    document.getElementById("nomeFormatado").innerText = "";
    document.getElementById("numeroSorteado").innerText = "";
}

function sortear() {
    let numero = Math.floor(Math.random() * 100) + 1;
    document.getElementById("numeroSorteado").innerHTML = `Número sorteado: ${numero}`;
}

function mudarCor() {
    const cores = ["#f0f0f0", "#e0f7fa", "#fff9c4", "#f8bbd0", "#d1c4e9"];
    const corAleatoria = cores[Math.floor(Math.random() * cores.length)];
    document.body.style.backgroundColor = corAleatoria;
}


saudacao();
mostrarData();
atualizarRelogio();