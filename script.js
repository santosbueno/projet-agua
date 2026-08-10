const perguntas = [

{
pergunta:"Qual é a porcentagem aproximada de água no corpo humano?",
alternativas:[
"20%",
"40%",
"70%",
"95%"
],
correta:2
},

{
pergunta:"Qual é o maior reservatório de água doce do planeta?",

alternativas:[
"Rios",
"Lagos",
"Geleiras",
"Oceanos"
],
correta:2
},

{
pergunta:"Qual atitude ajuda a economizar água?",

alternativas:[
"Escovar os dentes com a torneira aberta",
"Tomar banhos longos",
"Fechar a torneira ao escovar os dentes",
"Lavar calçadas diariamente"
],
correta:2
},

{
pergunta:"A água potável é:",

alternativas:[
"Água do mar",
"Água própria para beber",
"Água poluída",
"Água da chuva sem tratamento"
],
correta:1
}

];

const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const textoResultado = document.querySelector(".texto-resultado");

let perguntaAtual = 0;
let pontos = 0;

function mostrarPergunta(){

caixaAlternativas.innerHTML="";

let pergunta = perguntas[perguntaAtual];

caixaPerguntas.textContent = pergunta.pergunta;

pergunta.alternativas.forEach((alternativa,index)=>{

const botao = document.createElement("button");

botao.textContent = alternativa;

botao.onclick = ()=>resposta(index);

caixaAlternativas.appendChild(botao);

});

}

function resposta(indice){

if(indice===perguntas[perguntaAtual].correta){

pontos++;

}

perguntaAtual++;

if(perguntaAtual<perguntas.length){

mostrarPergunta();

}else{

mostrarResultado();

}

}

function mostrarResultado(){

caixaPerguntas.style.display="none";

caixaAlternativas.style.display="none";

textoResultado.innerHTML=

`Você acertou <strong>${pontos}</strong> de <strong>${perguntas.length}</strong> perguntas. 💧`;

}

mostrarPergunta();