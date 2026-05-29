

function atualizarHora() {

    let agora = new Date();

    document.getElementById("hora").innerHTML =
        "⏰ " + agora.toLocaleTimeString("pt-BR");
}




setInterval(atualizarHora, 1000);

atualizarHora();



const body = document.body;
const temaBtn = document.getElementById("temaBtn");

let temaClaro = false;




temaBtn.addEventListener("click", function () {

    if (temaClaro) {

        body.style.background =
        "linear-gradient(135deg,#0f172a,#1e293b,#0f172a)";

        body.style.color = "white";

    } else {

        body.style.background =
        "linear-gradient(135deg,#ffffff,#dbeafe,#ffffff)";

        body.style.color = "#111";
    }

    temaClaro = !temaClaro;
});




const card = document.getElementById("card");
const texto = document.getElementById("textoCard");

card.addEventListener("mouseover", function () {

    card.classList.add("animar");

    texto.innerHTML =
    "🔥 Você encontrou um item lendário!";
});




card.addEventListener("mouseout", function () {

    card.classList.remove("animar");

    texto.innerHTML =
    "Passe o mouse sobre o personagem!";
});




const nome = document.getElementById("nome");

nome.addEventListener("focus", function () {

    nome.style.backgroundColor = "#fff8b0";

    texto.innerHTML =
    "✏️ Digite seu nickname gamer";
});




nome.addEventListener("blur", function () {

    nome.style.backgroundColor = "white";

    if (nome.value !== "") {

        document.getElementById("titulo").innerHTML =
        "🎮 Bem-vindo, " + nome.value + "!";
    }
});



const personagens = [

{
nome:"⚔️ Guerreiro",
img:"https://cdn-icons-png.flaticon.com/512/4140/4140047.png"
},

{
nome:"🧙 Mago",
img:"https://cdn-icons-png.flaticon.com/512/4140/4140048.png"
},

{
nome:"🏹 Arqueira",
img:"https://cdn-icons-png.flaticon.com/512/4140/4140051.png"
},

{
nome:"🛡️ Paladino",
img:"https://cdn-icons-png.flaticon.com/512/4140/4140061.png"
},

{
nome:"🐉 Caçador de Dragões",
img:"https://cdn-icons-png.flaticon.com/512/4140/4140057.png"
}

];

const trocarBtn = document.getElementById("trocarBtn");
const imagem = document.getElementById("imagem");

let indice = 0;




trocarBtn.addEventListener("click", function () {

    indice++;

    if(indice >= personagens.length){
        indice = 0;
    }

    imagem.src = personagens[indice].img;

    texto.innerHTML =
    "Personagem Atual: " +
    personagens[indice].nome;
});



trocarBtn.addEventListener("mousedown", function(){

    trocarBtn.style.transform =
    "scale(0.95)";
});



trocarBtn.addEventListener("mouseup", function(){

    trocarBtn.style.transform =
    "scale(1)";
});



let visitas = 0;

function atualizarVisitas(){

    visitas++;

    document.getElementById("contador").innerHTML =
    "👥 Visitantes Online: " + visitas;
}

setInterval(atualizarVisitas, 2000);