

const temperatura = 32;
const clima = "sem chuva";
let climaAtual = prompt("Como está o clima hoje? (sem chuva ou chovendo)");
let temperaturaAtual = prompt("Qual a temperatura atual?");

if(temperaturaAtual == 32){
   alert("O tempo está perfeito para sair hoje!")
}else if(climaAtual == "sem chuva"){
    alert("Otempo está perfeito para sair hoje!")
}else if (temperaturaAtual < 32){
    alert("Melhor esperar por uma temperatura mais agradável, certo?")
}else if(climaAtual == "chovendo"){
   alert("Hoje o tempo não está muito bom para um passeio.")
}