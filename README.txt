RASPADINHA VIRTUAL DO BEBÊ
==========================

Página de revelação do sexo do bebê: o convidado abre o envelope, raspa a
cartela e descobre se é menina ou menino, com nome, versículo e mensagem.

Resumo rápido:
  1. Edite js/config.js
  2. Teste no computador
  3. Publique e envie o link


1. PERSONALIZAR (js/config.js)
------------------------------
Abra js/config.js em um editor de texto (VS Code, Bloco de Notas etc.).
Altere só o texto entre aspas e mantenha as aspas.

  SEXO_DO_BEBE     "menina" ou "menino"   <- OBRIGATÓRIO
  NOME_MENINA      nome exibido se for menina
  NOME_MENINO      nome exibido se for menino
  VERSICULO        texto do versículo (sem aspas extras, elas são colocadas automaticamente)
  REFERENCIA       referência do versículo, ex.: Salmos 127:3
  MENSAGEM_MENINA  mensagem final se for menina
  MENSAGEM_MENINO  mensagem final se for menino

Exemplo:
  export const SEXO_DO_BEBE = "menina";

ATENÇÃO: se SEXO_DO_BEBE ficar como "CONFIGURAR" (ou com erro de digitação),
a página NÃO avisa na tela e revela "menino". Confira antes de publicar.

Dica: as mensagens vêm iguais para os dois. Revise a concordância
(ex.: "muito amada" para menina).


2. TESTAR NO COMPUTADOR
-----------------------
NÃO abra o index.html com duplo clique: a página usa módulos JavaScript,
e o navegador bloqueia isso fora de um servidor. Use uma das opções:

  - VS Code: instale a extensão "Live Server", clique com o botão direito
    no index.html e escolha "Open with Live Server".
  - Terminal, dentro da pasta do projeto:
        python3 -m http.server 8000
    e abra http://localhost:8000

Confira se:
  [ ] a raspadinha revela o sexo correto
  [ ] o nome, o versículo e a mensagem estão certos
  [ ] funciona no celular (teste também depois de publicar)


3. PUBLICAR E COMPARTILHAR
--------------------------
A página é estática e funciona em qualquer hospedagem estática
(Netlify Drop, GitHub Pages etc.).

Caminho mais simples (Netlify Drop):
  1. Acesse https://app.netlify.com/drop
  2. Arraste a pasta do projeto (ou um ZIP dela, se o site pedir).
  3. Copie o link gerado.
  4. Abra o link no celular e em uma janela anônima antes de enviar pelo WhatsApp.

Envie apenas estes itens, mantendo a estrutura de pastas:
  index.html
  assets/   (a arte de fundo fica em assets/images/fundo.jpg)
  css/
  js/

Não envie a pasta .qa (se existir): ela tem arquivos de teste e um perfil
de navegador, que não devem ficar públicos.


4. SOBRE O SEGREDO
------------------
Esta versão é estática: o sexo fica escrito no JavaScript publicado.
Quem souber inspecionar o código-fonte consegue descobrir o resultado antes de raspar.
Serve para uma brincadeira entre família e amigos, mas não garante sigilo rigoroso.
Para isso, seria preciso um servidor que só revele o resultado na hora.

Não coloque dados pessoais nem informações médicas na página.


ESTRUTURA DO PROJETO
--------------------
  index.html            página principal
  js/config.js          o único arquivo que precisa ser editado
  js/main.js            inicialização
  js/modules/           envelope, raspadinha, revelação e efeitos
  css/                  estilos e animações
  assets/images/        imagens
