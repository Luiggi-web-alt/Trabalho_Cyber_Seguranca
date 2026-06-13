// ============================================================
// theme.js - controles que aparecem em todas as paginas:
//   1. Trocar entre tema claro e escuro
//   2. Acessibilidade: aumentar o tamanho da fonte
// O navegador lembra a escolha (localStorage) para o tema nao
// sair quando o usuario muda de pagina.
// ============================================================

// Pega o body e os dois botoes do cabecalho
var corpo = document.body;
var botaoTema = document.getElementById("btn-theme");
var botaoFonte = document.getElementById("btn-a11y");

// Liga ou desliga o tema escuro e guarda a escolha
function trocarTema() {
  corpo.classList.toggle("escuro");
  localStorage.setItem("estilo", corpo.className);
}

// Liga ou desliga a fonte grande e guarda a escolha
function aumentarFonte() {
  corpo.classList.toggle("fonte-grande");
  localStorage.setItem("estilo", corpo.className);
}

// Liga os botoes aos cliques
botaoTema.addEventListener("click", trocarTema);
botaoFonte.addEventListener("click", aumentarFonte);

// Quando a pagina abre, coloca de volta as classes que estavam guardadas
var salvo = localStorage.getItem("estilo");
if (salvo) {
  corpo.className = salvo;
}