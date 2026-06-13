// ============================================================
// contato.js - comportamento do formulario de contato
// Quando o usuario clica em "Enviar", mostramos um aviso na tela.
// ============================================================

var formulario = document.getElementById("form-contato");

if (formulario) {
  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();        // impede o envio (ainda nao temos servidor)
    alert("Página em construção");  // mensagem exigida no trabalho
  });
}
