# Autista Empreende

Repositório: https://github.com/joaoabitante/autistaempreede

Site da iniciativa **Autista Empreende**, de João Carlos Bueno Abitante
(Contador CRC-SP 320961/O-4, autista PCD). Domínio: **https://autistaempreende.com.br/**
(canonical, OpenGraph e sitemap já apontam para ele).

Página única, autocontida: HTML + CSS, **sem JavaScript**, sem fonte web, sem CDN,
sem analytics. A página não inicia conexões externas. A diretiva connect-src permite somente o caminho HTTPS do robots.txt oficial para a leitura por ferramentas de auditoria.

## Autista Empreende TV
A página inicial continua sem JavaScript. A seção /videos/ usa JS local para busca, filtros e consulta ao próprio domínio. Publicar também a pasta videos/ inteira, inclusive o .htaccess interno e os arquivos dados.php e capa.php (PHP 8 com cURL). Na Vercel, a rota equivalente aponta para api/videos.js. As miniaturas passam por capa.php ou api/capa.js, sem enviar dados do visitante ao YouTube. A função consulta os metadados públicos do YouTube, sem repassar dados do visitante. A lista inicial em tv.js atende falhas de conexão. Em ambas as hospedagens, validar a página e /videos/dados.php após a publicação. Não enviar api/ à Hostinger.

## Arquivos
- `index.html` — o site inteiro.
- `og-image.png` — imagem de compartilhamento (1200×630).
- `logo.svg` — logo redesenhada em vetor (a página já traz a logo embutida; este arquivo é para reuso).
- `.htaccess` — HTTPS obrigatório, sem `www`, headers de segurança (CSP, HSTS,
  nosniff, no-referrer, DENY) e cache. Arquivo oculto: confira se ele subiu.
- `vercel.json` — reserva, caso o site um dia vá para a Vercel (não vai para a Hostinger).
- `robots.txt`, `sitemap.xml`, `llms.txt` — indexação (buscadores e assistentes de IA).
- `blog/` — blog gerado a partir da newsletter do LinkedIn (não editar à mão; ver abaixo).
- `tools/gerar_blog.py` — gerador do blog.
- `docs/na-midia.md` — onde o projeto já foi citado; `docs/plano-de-busca.md` — divulgação.

## Publicar na Hostinger (hospedagem oficial)
Enviar só os arquivos do site: `index.html`, `og-image.png`, `logo.svg`,
`robots.txt`, `sitemap.xml`, `llms.txt`, `.htaccess` e a pasta `blog/`. Os demais `.md` e o `vercel.json` ficam só no GitHub.

1. hPanel → **Sites** → `autistaempreende.com.br` → **Gerenciador de Arquivos**.
2. Abrir `public_html` e enviar **o conteúdo** desta pasta (não a pasta em si),
   incluindo o `.htaccess`. Se usar o `.zip`, enviar e clicar em **Extrair**.
3. Ativar o SSL gratuito em **Segurança → SSL** antes de testar (o `.htaccess`
   redireciona tudo para HTTPS).
4. Testar: https://autistaempreende.com.br/ e https://www.autistaempreende.com.br/
   (deve redirecionar para o sem `www`).

## Princípios de design
- Baixa estimulação: sem animação, paleta calma, contraste AA nos dois temas (claro/escuro automático).
- Texto direto, fonte grande, linhas curtas, link "pular para o conteúdo" e foco visível.
- Só cita ferramentas que existem e estão no ar.

## Atualizar o blog (edição nova na newsletter)
1. LinkedIn → Configurações → Privacidade de dados → Obter uma cópia dos seus dados → **Artigos**.
2. Extrair o zip numa pasta fora do repositório.
3. `python3 -I tools/gerar_blog.py <pasta>/Articles/Articles .`
4. Conferir se a edição nova não traz dado pessoal (CPF, endereço, telefone). Se trouxer,
   colocar o título em `EXCLUIR` no gerador. Edição nova cai no tema "vida" até ser
   mapeada em `TEMA_POR_TITULO`.
5. Atualizar `sitemap.xml`, `llms.txt` e a seção "Do blog" da página inicial; commit.

## Estilos e segurança
Os blocos de estilo da página inicial e do blog são autorizados por SHA-256. Ao mudar o CSS, atualize os hashes com python tools/atualizar_csp.py depois de gerar as páginas. Teste as páginas em HTTP local com os cabeçalhos da hospedagem antes da publicação.
