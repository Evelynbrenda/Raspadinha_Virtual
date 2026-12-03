RASPADINHA VIRTUAL DO BEBÊ — COMO CONFIGURAR

1. Extraia o ZIP.
2. Abra js/config.js em um editor de texto (por exemplo, VS Code ou Bloco de Notas).
3. Procure esta linha:
   const SEXO_DO_BEBE = "CONFIGURAR";
4. Troque CONFIGURAR por "menina" ou "menino", mantendo as aspas.
   Exemplo: const SEXO_DO_BEBE = "menina";
5. Mantenha a estrutura de pastas (assets/, css/, js/) junto do index.html; a arte da página fica em assets/images/fundo.jpg.
6. Salve o arquivo. Para testar no computador, NÃO abra o index.html com duplo clique
   (a página usa módulos JavaScript e o navegador bloqueia isso fora de um servidor).
   Use uma destas opções:
   - VS Code: instale a extensão "Live Server", clique com o botão direito no index.html e escolha "Open with Live Server".
   - Terminal, dentro da pasta do projeto: python3 -m http.server 8000  e abra http://localhost:8000
   Depois de publicado (Netlify, GitHub Pages), funciona normalmente pelo link.
7. Só publique/compartilhe depois de confirmar que a raspadinha revela a opção correta.

PARA GERAR UM LINK COMPARTILHÁVEL
- A página é estática e pode ser hospedada em um serviço de hospedagem estática, como Netlify Drop ou GitHub Pages.
- Para o caminho mais simples, entre em https://app.netlify.com/drop e envie a pasta extraída (se o serviço solicitar, compacte os arquivos em ZIP). Siga as instruções mostradas pelo próprio serviço e copie o link gerado.
- Teste o link no celular e em uma janela anônima antes de enviar pelo WhatsApp.

IMPORTANTE SOBRE O SEGREDO
Esta versão é um protótipo estático: o sexo fica escrito no JavaScript do site publicado e uma pessoa tecnicamente experiente pode inspecionar o código. Não é adequada se você precisa de sigilo rigoroso contra quem tentar procurar o código-fonte. Para isso, seria necessário um backend que só revele o resultado no momento certo.
Não inclua dados pessoais nem informações médicas na página.
