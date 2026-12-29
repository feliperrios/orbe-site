# Site da Orbe (orbehub.app)

Site estático (HTML, CSS e JS puros, sem build). Hospedado no Cloudflare Pages, ligado ao GitHub: cada push publica sozinho.

- `index.html`: a página
- `style.css`: o visual (base neutra em grafite e branco; cada card usa a cor do seu app e o verde é do FitFlow)
- `script.js`: troca de idioma (PT/EN, botão do globo) e abre o vídeo do produto pelo botão do card (Compras, Meu Chef e Escritório ainda não têm vídeo). Os cards empilhados são `<details>`: abrem e fecham sem script. Os textos em inglês ficam no topo deste arquivo
- `assets/`: vídeos de apresentação dos apps (PT e EN), capas. Os dados de cada produto (vídeo, link, textos da janela) ficam no objeto PRODUCTS do script.js
- `_headers`: segurança (CSP, HSTS) e cache no Cloudflare. Mudou o `<script>` dentro do `index.html`? Atualize o `sha256` da CSP, senão ele é bloqueado
- `privacidade.html`: política de privacidade do site (PT/EN)
- `assets/fontes/`: Sora, Inter e Space Grotesk (licença OFL), servidas pelo próprio site
- `favicon.svg`: ícone da aba
- `404.html`: página de endereço errado (o Cloudflare mostra sozinho)
- `robots.txt` e `sitemap.xml`: para o Google. Página nova no site entra no `sitemap.xml`
- `assets/compartilhar.png`: imagem que aparece ao mandar o link no WhatsApp (1200 x 630)

## Configuração no Cloudflare Pages (uma vez só)
- Framework preset: None
- Build command: (vazio)
- Build output directory: `/`
- Domínios: `orbehub.app` e `www.orbehub.app` (o www redireciona para o principal)
- Contagem de visitas: Workers & Pages > o projeto > Metrics > Web Analytics > Enable. O Cloudflare põe o script sozinho na próxima publicação; a CSP já libera
