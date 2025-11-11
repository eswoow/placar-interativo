let pontosCasa = 0;
let pontosVisit = 0;
let historico = [];
let pontuacaoMax = 0;

let intervaloTempo;
let segundosTotais = 0;
let jogoEmAndamento = false;

document.addEventListener("DOMContentLoaded", () => {
    const nomeComp = localStorage.getItem("nomeComp") || "Competição";
    const equipeCasa = localStorage.getItem("nomeEquipeCasa") || "Casa";
    const equipeVisit = localStorage.getItem("nomeEquipeVisit") || "Visitante";
    pontuacaoMax = parseInt(localStorage.getItem("pontuacaoMax")) || 0;

    document.title = `Placar de ${nomeComp}`;
    document.getElementById("nomeCompet").textContent = nomeComp;
    document.getElementById("equipCasaNome").textContent = equipeCasa;
    document.getElementById("equipVisitNome").textContent = equipeVisit;
});

function alterarPontuacao(equipe, valor) {
    const hora = new Date().toLocaleTimeString();
    let novaPontuacao;

    if (equipe === "casa") {
        pontosCasa += valor;
        if (pontosCasa < 0) pontosCasa = 0;
        if (pontuacaoMax && pontosCasa > pontuacaoMax) pontosCasa = pontuacaoMax;
        document.getElementById("pontosCasa").textContent = pontosCasa;
        novaPontuacao = pontosCasa;
    } else {
        pontosVisit += valor;
        if (pontosVisit < 0) pontosVisit = 0;
        if (pontuacaoMax && pontosVisit > pontuacaoMax) pontosVisit = pontuacaoMax;
        document.getElementById("pontosVisit").textContent = pontosVisit;
        novaPontuacao = pontosVisit;
    }

    registrarEvento(equipe, valor, novaPontuacao, hora);
}

function atualizarCronometro() {
    segundosTotais++;
    const minutos = Math.floor(segundosTotais / 60);
    const segundos = segundosTotais % 60;

    document.getElementById("tempo").textContent =
        `${minutos.toString().padStart(2, '0')}:${segundos.toString().padStart(2, '0')}`;
}

function iniciarJogo() {
    if (!jogoEmAndamento) {
        intervaloTempo = setInterval(atualizarCronometro, 1000);
        jogoEmAndamento = true;
        registrarMensagem("Jogo iniciado!");
    }
}

function pausarJogo() {
    if (jogoEmAndamento) {
        clearInterval(intervaloTempo);
        jogoEmAndamento = false;
        registrarMensagem("Jogo pausado.");
    }
}

function encerrarJogo() {
    if (confirm("Deseja encerrar o jogo?")) {
        clearInterval(intervaloTempo);
        jogoEmAndamento = false;
        registrarMensagem("Jogo encerrado!");
    }
}


function registrarEvento(equipe, valor, total, hora) {
    const nomeEquipe = (equipe === "casa")
        ? document.getElementById("equipCasaNome").textContent
        : document.getElementById("equipVisitNome").textContent;

    const texto = `${hora} — ${nomeEquipe} ${valor > 0 ? "marcou" : "perdeu"} ${Math.abs(valor)} ponto(s) (total: ${total})`;
    historico.push(texto);
    atualizarHistorico();
}

function registrarMensagem(mensagem) {
    const hora = new Date().toLocaleTimeString();
    historico.push(`${hora} — ${mensagem}`);
    atualizarHistorico();
}

function atualizarHistorico() {
    const lista = document.getElementById("listaHistorico");
    lista.innerHTML = "";
    historico.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        lista.appendChild(li);
    });
}


function resetPlacar() {
    if (confirm("Deseja realmente reiniciar o placar e o tempo?")) {
        pontosCasa = 0;
        pontosVisit = 0;
        segundosTotais = 0;
        clearInterval(intervaloTempo);
        jogoEmAndamento = false;
        historico = [];

        document.getElementById("pontosCasa").textContent = "0";
        document.getElementById("pontosVisit").textContent = "0";
        document.getElementById("tempo").textContent = "00:00";
        document.getElementById("listaHistorico").innerHTML = "<li>Placar reiniciado.</li>";
    }
}
