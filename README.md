# Proteja Seus Dados - Cartilha de Seguranca da Informacao

Website feito para a disciplina de Desenvolvimento para Web (Web Lab) do ITEC/UPF.
Tema: Protecao de Dados / LGPD, baseado no Fasciculo de Protecao de Dados.

## Como abrir

E um site estatico: e so abrir o arquivo index.html no navegador (duplo clique).
Para as fontes e o icone de acessibilidade aparecerem, precisa de internet
(Google Fonts e Material Icons).

## Estrutura de pastas

```
proteja-seus-dados/
  index.html        -> Inicio
  content.html      -> Privacidade e Exposicao
  content2.html     -> Seguranca e LGPD
  seguranca.html    -> Gerador de Senhas
  sobre.html        -> Sobre o Grupo
  contato.html      -> Contato
  css/style.css     -> Todo o estilo do site
  js/theme.js       -> Tema escuro e tamanho da fonte
  js/gerador-senhas.js -> Cria a senha aleatoria
  js/contato.js     -> Aviso "Pagina em construcao" ao enviar
  assets/           -> Favicon e fotos de exemplo (TROCAR pelas reais)
```

## O que personalizar antes de entregar

1. sobre.html -> nomes, descricoes e FOTOS REAIS dos integrantes
   (trocar os arquivos assets/membroN.svg pelas fotos de verdade).
2. contato.html -> dados de contato reais, se quiser.

## Como o codigo funciona (resumo para a apresentacao)

- O site nao usa nada avancado: so HTML, CSS basico e JavaScript basico.
- Tema escuro: o JavaScript adiciona ou tira a classe "escuro" do <body>.
  No CSS, as regras "body.escuro ..." trocam as cores quando essa classe existe.
- Tamanho da fonte (acessibilidade): o JavaScript adiciona as classes
  "fonte-grande" ou "fonte-maior" no <body>, e o CSS aumenta o tamanho do texto.
- Gerador de senhas: junta os caracteres permitidos num texto e usa um laco "for"
  com Math.random() para sortear letra por letra ate completar o tamanho.
- Contato: usa evento.preventDefault() para nao recarregar a pagina e mostra um
  alert() com a mensagem pedida no trabalho.
```
