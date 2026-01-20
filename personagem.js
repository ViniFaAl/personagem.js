import entradaDados from "readline-sync";

let personagem = ["Itadori", "Yuta", "Gojo"];
let posicao = 0;

console.log("=== Menu de Personagens ===");
console.log("1 - Mostrar personagem atual");
console.log("2 - Avançar para o próximo personagem");
console.log("3 - Voltar para o personagem anterior");

let opcao = entradaDados.questionInt("Escolha uma opcao de 1 ate 3: ");

switch (opcao) {
  case 1:
    console.log("Personagem atual: " + personagem[posicao]);
    break;

  case 2:
    if (posicao < personagem.length - 1) {
      posicao++;
      console.log("Próximo personagem: " + personagem[posicao]);
    } else {
      console.log("Você já está no último personagem!");
    }
    break;

  case 3:
    if (posicao > 0) {
      posicao--;
      console.log("Personagem anterior: " + personagem[posicao]);
    } else {
      console.log("Você já está no primeiro personagem!");
    }
    break;

  default:
    console.log("Opção inválida!");
}
