# AGENTS.md — Autista Empreende

> Contexto para qualquer assistente de IA (Claude Code, Codex, Cursor, Gemini CLI…).
> Autor: João Carlos Bueno Abitante (Contador CRC-SP 320961/O-4).

## Identidade
- **Projeto:** site da iniciativa Autista Empreende — "Interação e empreendedorismo".
- **Repo:** github.com/joaoabitante/autistaempreede
- **Domínio:** autistaempreende.com.br · **Hospedagem:** Hostinger (`public_html`, headers no `.htaccess`)
- **Stack:** site estático, página única (`index.html`), sem JavaScript.

## Como trabalhar
- Leia o `README.md` e o `CHANGELOG.md` antes de qualquer mudança.
- O **GitHub é a única fonte da verdade**; a Hostinger recebe só os arquivos do site
  (`index.html`, `og-image.png`, `logo.svg`, `robots.txt`, `sitemap.xml`, `llms.txt`, `.htaccess` e a pasta `blog/`).
- Nunca edite arquivos direto no Gerenciador de Arquivos da Hostinger: mude aqui e reenvie.
- Commits atômicos (`feat:`, `fix:`, `chore:`, `seo:`) e `CHANGELOG.md` atualizado a cada entrega.
- Nunca commite segredo.

## Blog
- `blog/` é gerado por `tools/gerar_blog.py` a partir da exportação do LinkedIn; não edite as páginas à mão.
- Nunca publique edição com dado pessoal (CPF, endereço, telefone pessoal). A carta ao prefeito de SP fica fora por isso.

## Princípios não-negociáveis
- **Privacidade/LGPD:** zero coleta de dado pessoal, zero requisição de rede em runtime, zero tracker; `referrer: no-referrer`.
- **Dependências:** autocontido, sem CDN, sem fonte web, sem framework. Imagens embutidas em data URI.
- **Público autista:** baixa estimulação (sem animação chamativa), texto direto, fonte grande, contraste AA nos temas claro e escuro, foco visível.
- **Linguagem:** pt-BR direto e concreto; nunca prometer ferramenta ou serviço que não existe.
- **SEO e segurança:** meta tags, OpenGraph, canonical e JSON-LD; headers no `.htaccess` (o `vercel.json` fica só como reserva) (CSP, HSTS, nosniff, no-referrer, DENY).

## Interface e aceitação de tecnologia

- Comece pelo TAM de Davis (1989). Deixe claro o que a pessoa consegue fazer, qual é o primeiro passo e como reconhecer o resultado.
- Use cores sólidas, tipografia legível ligada à identidade do projeto e rótulos curtos em português. Evite degradês decorativos, fontes genéricas repetidas entre marcas e jargão. Preserve escalas de dados e ilustrações funcionais.
- Aplique TAM2, TAM3 e UTAUT conforme o contexto. Mostre a utilidade para o trabalho real, reduza o esforço de aprendizado e ofereça ajuda no ponto de dúvida. Explique o tratamento de dados quando relevante.
- Teste a tarefa principal no celular e no computador, com teclado, foco visível, contraste e mensagens de erro que indiquem como corrigir.

## Como responder ao usuário

- Responda em português brasileiro, com linguagem direta, natural e tecnicamente precisa. Ajuste o nível de detalhe à pergunta.
- Comece pelo resultado ou pela decisão que o usuário precisa tomar. Corte elogios automáticos, frases promocionais, jargão desnecessário, emojis decorativos e repetições.
- Diferencie o que você verificou, o que o usuário informou e o que ainda é hipótese. Se houver dúvida relevante, diga qual evidência falta.
- Ao declarar uma tarefa concluída, indique a evidência mais útil, como o arquivo alterado, o teste executado ou o resultado observado. Distinga proposta, implementação, publicação e validação.
- Delimite o alcance de testes e auditorias. Informe o que ficou pendente e o impacto dessa limitação. Não generalize uma verificação parcial para o sistema inteiro.
- Antes de enviar, retire o que não muda a compreensão ou a decisão do usuário. Preserve ressalvas importantes, mesmo em respostas curtas.
