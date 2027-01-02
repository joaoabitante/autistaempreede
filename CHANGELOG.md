# Changelog

## 2027-01-01 · Cinco vídeos em destaque

A capa do Autista Empreende TV permite escolher entre cinco vídeos por botões ou teclado, sem rotação automática.

## 2027-01-01 · Miniaturas do canal

O acervo mostra a imagem de cada publicação em 16:9 e a duração no canto inferior. As imagens são solicitadas pelo servidor e carregadas conforme a rolagem.

## 2027-01-01 · Autista Empreende TV

Acervo em /videos/ com pesquisa local, filtros, ordenação, destaque e cópia inicial de 89 vídeos. A Vercel consulta a playlist e o feed do canal. A Hostinger mantém cache local por uma hora.

## 2026-12-30 · Atualização editorial

- Acrescenta ao artigo sobre reforma tributária a nota datada sobre a cobrança de IBS e CBS a partir de março de 2027, com fonte oficial. Preserva a publicação original e a nota nas próximas regenerações do blog.

## 2026-12-29 · Documentação interna

- O `AGENTS.md` orienta a distinguir resultados verificados, hipóteses e pendências nas respostas ao usuário.

## 2026-12-29 · Identidade visual

- Atualiza o favicon e os ícones de atalho para facilitar a identificação em abas e favoritos.

## 2026-12-29 · Compartilhamento

- Atualiza a imagem de 1200 × 630 pixels e as descrições para Open Graph e X.

## 2026-12-29 · Interface

- Cores sólidas, revisão de legibilidade e orientação inicial para a tarefa principal.

Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/).

## [Não publicado]

## [3.0.2] — 2026-12-27
- Substitui URLs usadas como texto de link por descrições em três artigos. Atualiza o endereço do Mapa Tributário Global e mantém em texto as duas referências a projetos com links indisponíveis.

## [3.0.1] — 2026-12-27
- Permite ao Lighthouse consultar o robots.txt pelo caminho HTTPS oficial na CSP das 25 páginas. Mantém os bloqueios de scripts, objetos, formulários e origens externas em connect-src.

## [3.0.0] — 2026-12-27

- Restringe o acesso aos arquivos internos da hospedagem e à cópia antiga aninhada.

### Auditoria local
- Mantém a navegação completa do blog em telas estreitas e deixa margem nos destinos de teclado.
- Usa WebP na foto do autor, com carregamento tardio. Revalida HTML para manter estilos e CSP sincronizados.
- Restringe links importados, protege a serialização de JSON-LD e explicita o bloqueio de scripts. Atualiza quatro links para HTTPS.

### Prévia de identidade visual
- Alinha página inicial, ilustração, blog e imagem social aos azuis do logotipo nos dois temas. Atualiza hashes de CSS na política de segurança.
- Marca inspirada nos dois perfis e balões azuis da identidade anterior, ilustração vetorial, nova abertura, atalhos e imagem de compartilhamento.
- Aplica a identidade ao gerador do blog e às 23 edições, com temas claro e escuro.
- Restringe estilos aos hashes SHA-256 da página inicial e do blog na CSP e remove atributos de estilo.

- Oferece três atalhos por objetivo com foco de teclado visível.

### Corrigido
- Os três atalhos do topo ficavam quase ilegíveis no tema claro (azul-escuro sobre
  fundo escuro, contraste 1,87). Agora usam a cor de texto do fundo escuro nos dois
  temas.

## [2.2.3] — 2026-12-16
### Corrigido
- Em telas de até 1100 px, o botão “Menu” abre os oito links do cabeçalho com
  toque ou teclado, usando HTML nativo sem JavaScript.

## [2.2.2] — 2026-11-04
### Alterado
- Foto nova, com a camisa da Urban, no hero e em "Quem faz" (JPEG 400×400 embutido) e no
  cartão esquerdo da `og-image.png`, no lugar da logo.
- Linha do tempo com a fusão Grupo Caldeira OTC + Urban (19/10/2026) e a efetivação como
  Analista Financeiro na Urban (03/11/2026); cargo atual em "Quem faz".

## [2.2.1] — 2026-11-03
### Adicionado
- `.htaccess`: 301 de qualquer URL antiga em `/blog/` que não exista mais para `/blog/`.
  O domínio servia um modelo de escritório contábil ("Contabilidade em São Paulo",
  "Notícias Empresariais") que o Google ainda tem no índice; a versão 2.x nunca tinha
  sido enviada à Hostinger.

## [2.2.0] — 2026-11-01
### Adicionado
- **Blog** em `/blog/` com 23 edições da newsletter "Autista Empreende" do LinkedIn
  (fev–set/2026), em quatro temas: Autismo, carreira e inclusão; Contabilidade,
  compliance e IA; Cripto e fintech; Vida, jogos e opinião. Cada artigo tem página
  própria com JSON-LD `BlogPosting`, link para o original no LinkedIn e "Continue lendo".
- Seção "Do blog" na página inicial (3 textos mais recentes sobre autismo e trabalho)
  e link "Blog" no menu.
- `tools/gerar_blog.py`: gera o blog a partir da exportação de artigos do LinkedIn.
- `sitemap.xml` com as 25 URLs; `llms.txt` com a lista de artigos.

### Não publicado (de propósito)
- "Carta aberta para o prefeito de São Paulo Ricardo Nunes": o texto traz CPF e
  endereço residencial do autor.
- 2 rascunhos não publicados e 12 artigos antigos (2016–2021) fora da newsletter.
- Imagens dos artigos (hospedadas no LinkedIn; quebrariam a regra de zero requisição externa).

## [2.1.0] — 2026-10-31
### Adicionado
- Seção **"Na mídia"** (podcast Carreira e Suas Vozes; matérias Gamers & Games e GeekPop
  News sobre o LAIC) e link "Na mídia" no menu.
- Seção **"Perguntas frequentes"** (MEI, cota PCD, intraempreendedorismo, privacidade,
  quem criou) com JSON-LD `FAQPage`.
- JSON-LD `WebSite`; `Organization` com `@id`, `alternateName`, `areaServed` e `knowsAbout`.
- `llms.txt`; `docs/na-midia.md` (levantamento de publicações) e `docs/plano-de-busca.md`.

### Alterado
- `<title>` e keywords com os termos de busca do público.
- `sitemap.xml` com `lastmod` 2026-10-31.

## [2.0.1] — 2026-10-31
### Alterado
- Hospedagem definida: **Hostinger**. `AGENTS.md` e `README.md` atualizados; o pacote
  de envio leva só os arquivos do site.

## [2.0.0] — 2026-10-31
### Alterado
- Redesenho completo, mais moderno: hero escuro em "aurora" azul com colagem da
  foto e da logo e selos (CRC-SP, Autista · PCD), faixa de números sobreposta,
  ferramentas em mosaico com o Simulador MEI em destaque, caminhos A/B, sete
  pontos em grade numerada e bloco de contato em destaque. Amarelo como cor de
  destaque, junto com os azuis da logo.

### Adicionado
- Seção **"A história por trás"**: linha do tempo de 2016 ao primeiro dia na
  Caldeira OTC (dados públicos do joao.abitante.net).
- "Quem faz" com cargo atual, formação (Ciências Contábeis, pós em Controladoria
  pela FECAP), especialidade (PLD/FT, AML, KYC/KYB) e link para o LinkedIn.
- LinkedIn no bloco de contato e no JSON-LD; card "Ecossistema" com as demais
  ferramentas do autor.

## [1.2.0] — 2026-10-07
### Adicionado
- `vercel.json` com os headers de segurança e passo a passo da Vercel no README.

## [1.1.0] — 2026-10-07
### Alterado
- Layout novo, mais moderno: cabeçalho fixo com desfoque, hero em duas colunas,
  cards de ferramentas com ícone, faixas escuras, sete pontos em grade e bloco de
  contato em destaque.
- Identidade do Autista Empreende aplicada: logo (duas pessoas conversando)
  redesenhada em SVG (`logo.svg`, também embutida na página e no favicon), paleta
  azul da marca e o lema "Interação e empreendedorismo".
- `og-image.png` refeita com a logo.
- Foto de João Carlos Bueno Abitante (a mesma do joao.abitante.net) no bloco
  "Quem faz", no lugar das iniciais, embutida na página (JPEG 400×400).

## [1.0.0] — 2026-10-07
### Adicionado
- Primeira versão do site: ferramentas (Simulador MEI, Parcelamento Federal,
  NeuroCompliance NR-1), empreender × intraempreender (sete pontos), para empresas
  (NR-1), quem faz e contato. Tema claro/escuro automático, sem animação, contraste AA.
- `.htaccess` para Hostinger com HTTPS, headers de segurança e cache.
- `og-image.png`, `robots.txt`, `sitemap.xml`.
