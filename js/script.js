var menuTempo = false;

function concluirPrep(){
    const nomeComp = document.getElementById("nomeCompeticao").value;
    const nomeEquipeCasa = document.getElementById("equipeCasa").value;
    const nomeEquipeVisit = document.getElementById("equipeVisit").value;
    const tempo = document.getElementById("interv").value;
    // tempo
    const partes = document.getElementById("partes").value;
    const tempoCadaParte = document.getElementById("tempoCadaParte").value
    // misc
    const pontuacaoMax = document.getElementById("tempoCadaParte").value;

    // salvar
    localStorage.setItem("nomeComp", nomeComp);
    localStorage.setItem("nomeEquipeCasa", nomeEquipeCasa);
    localStorage.setItem("nomeEquipeVisit", nomeEquipeVisit);
    if (tempo === true){
        localStorage.setItem("partes", partes)
        localStorage.setItem("TempoCadaParte", tempoCadaParte);
    }
    localStorage.setItem("pontuacaoMax", pontuacaoMax);
    window.location.href = "html/placar.html";
}
function tempoConfig(){
    const divTempo = document.getElementById("div-tempo");
    menuTempo = !menuTempo;

    if (menuTempo === false){
        divTempo.style.display = "none";
    }else{
        divTempo.style.display = "block";
    }
}
function onLoad(){
    localStorage.clear();
}