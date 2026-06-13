// ============================================================
// gerador-senhas.js - versao simples
// Cria uma senha aleatoria misturando letras, numeros e simbolos.
// ============================================================

// Texto com todos os caracteres que a senha pode ter
var caracteres = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&*?";

// Pega os dois elementos da pagina pelo id
var saida = document.getElementById("pw-output");    // onde a senha aparece
var botao = document.getElementById("pw-generate");  // botao "gerar"

// Funcao que cria a senha
function gerarSenha() {
  var tamanho = 12;  // a senha vai ter 12 caracteres
  var senha = "";    // comeca vazia

  // Repete 12 vezes, sorteando 1 caractere por vez
  for (var i = 0; i < tamanho; i++) {
    var posicao = Math.floor(Math.random() * caracteres.length);
    senha = senha + caracteres[posicao];
  }

  // Mostra a senha na tela
  saida.textContent = senha;
}

// Quando clicar no botao, gera uma nova senha
botao.addEventListener("click", gerarSenha);

// Gera uma senha assim que a pagina abre
gerarSenha();
