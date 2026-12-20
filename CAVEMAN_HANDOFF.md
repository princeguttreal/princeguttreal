# CAVEMAN HANDOFF v1

APP: PRINCE' GUTT
WORKSTREAM: Site institucional / portfólio profissional
STATE: Visual premium anterior restaurado; removido pseudo-elemento de logo sobreposto; publicação pendente de confirmação
MODE: WATCH
CANONICAL SOURCE: GitHub — princeguttreal/princeguttreal
BRANCH: main

RESTORE:
- O usuário rejeitou o redesign editorial monocromático e pediu retorno ao visual anterior.
- Restaurados index.html, styles.css e script.js exatamente do commit-base 1a5d036a17f5dfc324a7aafc2a67619346264b35.
- Recuperada a identidade escura premium com cobre/dourado, logomarca no hero, composição de esfera/ondas e interações 3D.
- Preservados os serviços, preços, portfólio, equipamentos, conteúdo comercial e contatos da versão-base.
- Nenhum conteúdo de ÁLBUM ZERO / WELCOME TO RJ foi adicionado.
- A restauração foi agrupada em um único commit para evitar workflows concorrentes.

VERIFY:
- HEAD anterior: ed1f32b69d704301373bb9a21b454ff4947f3187
- Commit-base visual restaurado: 1a5d036a17f5dfc324a7aafc2a67619346264b35
- Workflow anterior 46311268281 concluiu com success no HEAD anterior, mas publicou a versão rejeitada.
- A restauração precisa de novo workflow GitHub Pages; não declarar publicação concluída até verificar o run do novo HEAD.
- Inspeção visual em navegador não foi executada; não afirmar QA visual.
- Não usar Vercel como destino.

INVARIANTS:
- Trabalhar diretamente no GitHub, branch main.
- Preservar PRINCE' GUTT, conteúdo comercial e links reais.
- Não reintroduzir feed automático do Instagram.
- Não inserir nem promover ÁLBUM ZERO / WELCOME TO RJ sem autorização.
- Não inventar fotos, créditos, datas, resultados ou validação visual.
- Não usar Vercel como destino de publicação.

FIX EXTRA LOGO:
- Removido o uso de logo-site.webp.webp como imagem de fundo do pseudo-elemento .section-kicker:before, que era um elemento decorativo adicional; o marcador das seções permanece como traço metálico fino.
- Mantidas as logos intencionais do cabeçalho e do núcleo 3D do hero.
- CSS commit a ser verificado após publicação.

NEXT:
1. Verificar o novo workflow GitHub Pages e confirmar build + deploy.
2. Solicitar conferência visual desktop/mobile e ajustar apenas com referência objetiva, se necessário.
3. Manter a identidade escura premium/cobre/dourado; não fazer redesigns não solicitados.

VERIFY-FIRST:
Antes de nova alteração, consultar HEAD, branches, PRs/issues e workflows. Estado remoto > handoff > memória > conversa.


MOBILE EXPERIENCE UPDATE:
- Refinamento mobile aplicado em CSS/JS, preservando a identidade escura premium e os detalhes cobre/dourado.
- Menu mobile em tela cheia, com transição lateral, links grandes e entrada escalonada; scroll do fundo bloqueado enquanto aberto.
- Hero reorganizado para leitura vertical, tipografia fluida, CTA de largura total e arte 3D reposicionada para não competir com o texto.
- Espaçamentos, tamanhos, cards, listas de serviços, portfólio e contatos ajustados para toque e telas estreitas.
- CTA fixo de orçamento via WhatsApp aparece após a saída do hero e se oculta quando a seção de contato entra em cena.
- Safe areas e preferência de movimento reduzido consideradas.
- Sem mudanças de conteúdo, preços ou versão desktop.
- Aguardando workflow GitHub Pages do commit mobile; sem alegação de inspeção visual em navegador.

- Correção de seletores do menu mobile: os links são filhos dos grupos .nav-left/.nav-right; a animação e o layout agora miram explicitamente essa estrutura real do HTML.


## FINAL REVIEW — LOGO + MOBILE + STATIC AUDIT
- HEAD de partida: c64f15d64661a1190cdb789aafc1101c39c7bd62; branch main; nenhuma PR aberta.
- Último workflow anterior 46547080599 concluiu build e deploy com sucesso.
- Encontrado e corrigido: o HTML da home não continha a composição .hero-art/.art-core/.hero-logo, apesar de o CSS 3D estar preservado. A logo oficial logo-site.webp.webp agora está integrada ao núcleo da esfera no hero.
- Corrigido o logotipo do cabeçalho: removido span textual que herdava dimensões de selo quadrado; substituído pela imagem oficial com dimensões responsivas. Mantido o logotipo do rodapé.
- Corrigido menu mobile: grupos de links agora empilhados verticalmente, menu com rolagem interna, sem bloquear gestos de toque; ícone alterna para fechar, foco vai ao primeiro link e retorna ao botão, Escape fecha e resize acima de 800px limpa o estado.
- Reorganizado hero mobile em fluxo vertical para separar texto, CTA e esfera/logo; reduz risco de sobreposição e preserva a marca visível.
- Fontes DM Sans e Space Grotesk agora são carregadas explicitamente, conforme tokens tipográficos existentes no CSS.
- Links externos target=_blank normalizados para rel=noopener noreferrer.
- Corrigida numeração sequencial dos títulos de seção (01–09).
- Auditoria estática anterior às correções: 16 IDs únicos, zero destinos internos ausentes, zero imagens sem alt, CSS com chaves balanceadas; detectados hero sem composição, menu mobile sem flex-direction column e touch-action:none no body.
- Não foram alterados serviços, preços, portfolio, contactos nem conteúdo de ÁLBUM ZERO / WELCOME TO RJ.
- Sem inspeção visual real em navegador; validar workflow de Pages e, se possível, pedir screenshot mobile/desktop para QA visual final.


- Pós-deploy, conferência de cascata CSS encontrou mais dois pontos herdados da estrutura de navegação com wrappers: grupos .nav-group não tinham layout horizontal explícito no desktop e a logo do cabeçalho estava limitada a uma caixa de 52x52. Corrigido: grupos horizontais com espaçamento fluido em desktop/tablet e empilhamento vertical em mobile; logo de cabeçalho agora usa proporção natural com limites responsivos, sem corte/compressão.
- Workflow da revisão principal 46547984139 concluiu build e deploy com success para o commit 30277f188d87385a2dd83f36d1312acf79a0412a.


## COMMERCIAL QUALITY PASS — IN PROGRESS
- User explicitly rejected the previous visual quality and requested a complete professional/commercial revision.
- Reworked hero messaging around business outcomes, with a single project-focused WhatsApp CTA.
- Rebuilt hero layout as a real desktop grid and mobile vertical flow; decorative 3D brand sphere now occupies its own layout space and cannot overlap copy.
- Applied a consistent dark graphite / warm brass visual system, refined typography, stronger contrast, restrained borders and clearer CTA hierarchy.
- Preserved all service sections, prices, portfolio items, contact details and music links; no ÁLBUM ZERO / WELCOME TO RJ content.
- Static and deployment verification still required after commit. No claim of visual browser QA.
- Next: audit all sections and links, verify GitHub Pages Actions, then request screenshots only if a genuine device-rendered visual check remains unavailable.


## LOGO POSITIONING FIX — 2026-11-30
- User specifically requested correction of the logo in the homepage hero and navigation/header.
- Header logo sizing now uses natural image proportions, explicit width:auto, 58px desktop / 52px mobile (48px on very narrow screens), with responsive max-width and consistent left alignment.
- Removed the previous 360-degree hover rotation from the header logo; replaced it with a restrained lift and subtle shadow.
- Hero logo is centered in the core with no left-offset compensation, larger 82% fit, contain sizing, and centered object positioning.
- Mobile hero artwork is explicitly kept in its own flow below the copy to prevent collision with the lead paragraph.
- Both positions use the same official logo asset. Verify GitHub Actions deployment before claiming publication. Visual device QA remains separate.


## MÚSICA AUTORAL — YOUTUBE EMBEDS — 2026-11-30
- Replaced the 13 click-through thumbnail links in #autoral with inline responsive YouTube iframe previews.
- Preserved the exact 13 video IDs, si query values, and requested start offsets from the user.
- Each iframe uses loading="lazy", a descriptive title, strict-origin-when-cross-origin referrer policy, allowfullscreen, and a 16:9 responsive container.
- Preserved the AUTORAL 01–13 visual index and existing track-card copy/links below the player.
- Scoped the replacement strictly to #autoral; similarly styled cards in other portfolio sections were not changed.
- Verify HTML count, exact embed IDs/start offsets, CSS balance and GitHub Actions build/deploy before claiming live.


## MÚSICA AUTORAL — TÍTULOS OFICIAIS — 2026-12-01
- Updated the 13 visible track titles in the #autoral cards using the exact names and featured-artist credits supplied by the user.
- Updated each embedded YouTube iframe title for accessibility/context to match its track name.
- Preserved video IDs, si parameters, start offsets, card order, links, and all other portfolio content.
- HTML checks must confirm all 13 exact titles and matching iframe labels before declaring complete.


## AUTOPLAY — MÚSICA AUTORAL — 2026-12-01
- Os 13 embeds da seção #autoral agora carregam somente quando entram na área visível (IntersectionObserver), reduzindo carregamento inicial.
- Ao entrar em tela, o vídeo inicia automaticamente sem áudio (mute=1), com controles nativos do YouTube para o visitante ativar o som.
- Apenas um player fica ativo por vez; ao sair da área visível ou ao trocar de faixa, o player anterior recebe pauseVideo.
- Ao ocultar a aba, o player ativo é pausado.
- Navegadores sem IntersectionObserver mantêm fallback de reprodução manual.
- Autoplay com áudio não é garantido: navegadores bloqueiam esse comportamento por política de reprodução automática.
- Preservados IDs, títulos, offsets start, ordem, cards e links externos das 13 faixas.


## AUTOPLAY RACE-CONDITION GUARD — 2026-12-01
- Follow-up static review found a loading race: a player could finish loading after it had left the viewport and receive a late play command.
- The iframe load handler now checks that the frame is still the active/visible selection before sending mute/play commands.
- This preserves one-active-player behavior when scrolling quickly between cards and prevents delayed off-screen playback.
- GitHub Pages build/deploy must be re-verified for this follow-up commit. Browser/device visual QA is still not claimed.


## HERO LOGO ISOLATION — 2026-12-01
- User reported a stray/overlapping logo above the hero headline word “ENTREGAS”.
- Added an explicit desktop grid placement for the hero copy (column 1) and decorative brand sphere (column 2), preventing the sphere/logo from entering the headline's text area.
- Kept the mobile hero in its existing stacked flow and explicitly reset grid placement there.
- No HTML, logo asset, services, pricing, or portfolio content changed.
- Verify GitHub Pages build/deploy before claiming publication. Browser/device visual QA remains unclaimed.


## FULL SITE QA — HERO BRAND ISOLATION — 2026-12-02
- Screenshot review confirms an unintended small logo appears over the left hero headline; expected composition is header logo at upper-left and the large logo only inside the right-side hero sphere.
- Current hero markup has no intended logo child inside .hero-copy; the visible stray is treated as a cascade/pseudo/legacy-style collision and explicitly suppressed within #inicio .hero-copy.
- The only visible hero logo is constrained to #inicio .hero-art .art-core .hero-logo.
- Reasserted a stable desktop two-column grid, with hero copy in column 1, sphere in column 2, and hero footer spanning both columns.
- Reasserted a single, explicit header-logo anchor position and responsive sizing.
- Mobile hero is deliberately stacked; header logo remains anchored left and the sphere follows the copy without overlap.
- Added a stylesheet cache-busting version in index.html so browsers request the corrected CSS.
- Static review notes: the stylesheet contains several generations of appended overrides; this pass adds a final scoped layer rather than deleting historical styling without visual regression tooling. A full browser/device QA pass remains necessary for pixel-level spacing and animation feel.
- No service, pricing, portfolio, contact, music title, video ID, or external destination was intentionally changed.


## SIGA RESUME — HEADER STRUCTURE + HERO LOGO ISOLATION — 2026-12-02
- Verified branch main at b8b588289c875002792ef50ed6514444c3fd1bcf; no open PRs; latest GitHub Pages run 46910038399 completed build and deploy successfully.
- Source HTML contains exactly two intended logo image elements: one inside the header brand anchor and one inside #inicio .hero-art .art-core. No logo image exists in .hero-copy markup.
- Existing CSS had contradictory late overrides: desktop grid placement for the header brand was later overridden by absolute positioning; nav positioning was also repeatedly redefined. This is a credible source of the header mark appearing outside its intended header alignment.
- Added a final structural header grid: brand occupies left column, navigation centered, menu toggle right; tablet/mobile collapse to brand + toggle with nav dropdown.
- Explicitly suppress pseudo-elements and logo/background artifacts within #inicio .hero-copy while retaining the single logo in the right-side sphere.
- Preserved HTML content, logo assets, services, pricing, portfolio, contact details, and music embeds.
- CSS remains historically layered; this is a scoped stabilization, not a full stylesheet refactor. Browser visual regression at desktop/tablet/mobile remains required and is not claimed.


## SIGA — MOBILE HERO STRAY LOGO — 2026-12-02
- User screenshot shows the stray small mark overlapping the hero headline in a narrow/mobile viewport; the main desktop header alignment is now corrected.
- Current HTML contains exactly two logo images: the header .brand-logo and the large .hero-art .hero-logo. The hero-copy contains no logo image node.
- CSS inspection shows the hero-art sphere is intentionally repositioned for mobile at several historical breakpoints. Its logo can therefore appear as a small isolated mark over/near the copy when narrow-layout overrides interact.
- Hide the decorative .hero-art sphere entirely at <=800px. Keep the large sphere/logo on desktop in the right hero column, as requested.
- Also constrain mobile H1 to the available width with normal wrapping to address the headline clipping visible in the screenshot.
- No desktop hero composition, header logo, service copy, pricing, portfolio, contact, or music embeds changed.
- Build/deploy and real-device visual validation still required; do not claim visual confirmation until user checks the deployed page or browser QA becomes available.


## SIGA — SINGLE LOGO POLICY — 2026-12-02
- User explicitly requested removing every logo except the logo in the top navigation bar.
- Current HTML had three logo image nodes: header .brand-logo, hero .hero-logo inside the right-side sphere, and footer .brand-logo.footer-logo.
- Removed the hero sphere logo image and footer logo image from index.html; retained only the header .brand-logo.
- Added defensive CSS to suppress any remaining hero/footer logo image variants.
- Kept the decorative hero sphere/orbit artwork itself; only its logo mark is removed. Header logo remains untouched.
- Preserve all services, prices, portfolio, contact details, and music embeds.
- Build/deploy required; after deployment, verify the page visually at desktop and mobile.


## SIGA — SATURN HERO LOGO RESTORED — 2026-12-02
- User requested the official logo centered inside the Saturn-like hero sphere, with fluid, symmetrical animation.
- Restored the official logo asset inside .hero-art .art-core; retained the header logo and kept footer logos suppressed.
- Centered the logo using absolute inset + auto margins, contain sizing and a stable transform; the mark does not rotate or warp.
- Replaced asymmetric orbital drift with two continuous, opposing 360-degree orbit loops at different durations for smooth, balanced motion.
- Added a restrained luminosity pulse to the centered mark; respected prefers-reduced-motion.
- Preserved the prior mobile decision to hide the desktop hero sphere at <=800px so it cannot collide with the mobile headline. The logo is visible inside the sphere on desktop/tablet layouts above that breakpoint.
- No service, price, portfolio, contact, music embed or other brand asset was changed.
- CSS cache-buster advanced to `20261202-saturn-logo` so browsers request the new orbital/logo rules.
- Verify GitHub Pages Actions build/deploy after this commit. Do not claim visual browser QA; user confirmation remains required.


## SIGA — SATURN LOGO CENTRAL + ÓRBITAS SIMÉTRICAS — 2026-12-02
- Confirmado o logo oficial dentro do núcleo circular .art-core, além da marca preservada no cabeçalho; logos do rodapé continuam suprimidas.
- Reforçado o centro geométrico do logo com posicionamento absoluto em 50%/50%, translate(-50%,-50%), object-fit:contain e dimensões proporcionais ao núcleo.
- Núcleo circular mantido com proporção 1:1 e sem flutuação/deslocamento, para que a marca permaneça estável enquanto os anéis se movem.
- Dois anéis orbitais giram suavemente em sentidos opostos, com duração idêntica de 34 segundos e eixos inclinados complementares; movimento linear contínuo sem acelerações ou solavancos.
- Mantida a regra prefers-reduced-motion e a decisão anterior de ocultar a esfera no mobile estreito para evitar colisão com o título.
- Nenhum conteúdo de serviços, preços, portfólio, contatos ou vídeos foi alterado.
- Cache-buster do CSS atualizado para 20261202-saturn-symmetry.
- Confirmar GitHub Actions build/deploy; validação visual em navegador continua dependendo de conferência no site publicado.


## HERO — CENTRALIZAÇÃO NA COLUNA DIREITA — 2026-12-02
- Causa identificada no CSS: a arte do hero estava com `justify-self:end`, alinhando o bloco à borda direita da segunda coluna em vez de centralizá-lo no espaço disponível.
- Regras posteriores também ocultavam `.hero-art` em telas até 800px, contrariando o requisito de manter a identidade visual visível em tablets e smartphones.
- Atualizada a grade desktop para manter duas colunas flexíveis e centralizar geometricamente o bloco de arte na coluna 2, sem alterar conteúdo, estilos ou posicionamento da coluna esquerda.
- Núcleo circular e órbitas agora compartilham o mesmo centro matemático dentro do contêiner quadrado; a logo permanece centralizada no núcleo e as animações orbitais existentes são preservadas.
- Em telas até 800px, a arte volta a aparecer em fluxo vertical, centralizada no próprio espaço abaixo do texto; largura proporcional em telas estreitas.
- Atualizado o cache-buster do CSS no index.html.
- Verificações estáticas: seletores e breakpoints responsivos presentes; estrutura HTML da hero preservada; nenhum conteúdo/CTA da coluna esquerda alterado.
- Limitação de QA: não foi possível executar navegador/Playwright nem receber uma captura anexada nesta solicitação. Portanto, não declarar inspeção visual real nem testes visuais concluídos; solicitar screenshot desktop e mobile para confirmação visual final.


## MÚSICA AUTORAL — FAIXA 14 DISPLAY — 2026-12-02
- Adicionada a faixa AUTORAL 14: “DISPLAY (Part. Xande Maltez)” ao final da grade #autoral, após SHAWTY (AUTORAL 13).
- Prévia incorporada no player responsivo existente usando o vídeo YouTube 6ZThBlURSOg e início em 00:07, preservando o parâmetro si fornecido.
- Mantido o comportamento padrão da seção: carregamento lazy, autoplay silencioso quando visível, um player ativo por vez e controles do YouTube para ativar áudio.
- Link externo “OUVIR MÚSICA” abre o vídeo original.
- Atualizado o cache-buster do CSS para solicitar a versão atual da página.
- Não foram alteradas as outras 13 faixas, serviços, preços, portfólio ou contatos.
- Verificar HTML e GitHub Actions build/deploy para este commit; QA visual em navegador não foi executado.


## DESTAQUE DO LANÇAMENTO DISPLAY — 2026-12-03
- Criado bloco de destaque no início da seção #autoral, antes da grade completa de músicas.
- DISPLAY (Part. Xande Maltez) recebe selo visível “LANÇAMENTO MAIS RECENTE”, player responsivo com prévia iniciando em 00:07, título em grande escala e CTA direto para ouvir no YouTube.
- O player usa a mesma classe de controle de reprodução da seção autoral: carrega ao entrar na área visível, inicia sem áudio e pausa os outros players quando necessário.
- Mantida a faixa AUTORAL 14 na grade original; o destaque funciona como vitrine adicional, sem remover nem substituir a posição da faixa no catálogo.
- Estilo alinhado à identidade escura com acabamento dourado/cobre, hierarquia forte e layout adaptado para mobile.
- Cache-buster de styles.css atualizado para 20261203-display-feature.
- QA estático a realizar após commits; QA visual real não executado por falta de navegador/Playwright e screenshot.


## CTA PRINCIPAL — CORES INVERTIDAS — 2026-12-03
- Invertidas as cores do botão principal “Conversar sobre meu projeto” na hero: fundo escuro, texto e contorno em dourado, com hover no mesmo contraste.
- Alteração escopada ao CTA da hero (#inicio .hero-actions), sem mudar outros botões do site.
- Atualizado cache-buster de styles.css para 20261203-hero-cta-inverted.
- Verificar commit e GitHub Actions; não declarar inspeção visual em navegador, pois não há browser/Playwright disponível nesta sessão.


## ORIGINAL MUSIC RECLASSIFICATION — TRACKS 33–40
- Movidas as faixas 33 a 40 da seção “Produção Musical” para “Música Autoral”.
- Preservados os links do YouTube, thumbnails e títulos existentes (Trabalho 33–40).
- Na seção autoral, receberam a numeração sequencial AUTORAL 15 a AUTORAL 22, após as 14 faixas anteriores.
- A seção de Produção Musical ficou com 33 cards: faixas 01–32 e a antiga faixa 41, renumerada como 33 / 33 para manter a sequência visual da seção; o título de origem “Trabalho 41” foi preservado.
- Validação estática: 22 cards autorais, 33 cards na produção; nenhuma das faixas 33–40 permaneceu na seção de produção.
- Commit do HTML: 29ab6e9c8ef55fa8c89ffe1b37389f8362810e5d.
- Aguardar e verificar o workflow GitHub Pages deste commit antes de declarar publicação concluída. QA visual em navegador não executado.


## ORGANIC AMBIENT LIGHT — SITE ATMOSPHERE
- Adicionada camada de iluminação orgânica em todas as seções (.section::before/::after), com formas amplas e difusas em movimento lento.
- Paleta: areia/bege mineral (#C8B4A3, #D6C6B8), cobre, vermelho queimado e laranja quente, sobre o grafite/preto existente.
- Movimento em duas velocidades (28s e 36s), blur suave, opacidade controlada e sem interferir em cliques/conteúdo.
- Ajustes para mobile com blur e animação mais lentos; respeita prefers-reduced-motion.
- Cache-buster atualizado em index.html para styles.css?v=20261203-organic-light.
- Commits CSS/HTML: 889e24004bb89ae65023acf77f691942b81aae6f / 41fd22828c31deb68a42247be398b0b9a9c43748.
- QA estático realizado; QA visual em navegador não disponível nesta execução.


## MUSIC PRODUCTION — REMOVE TRACK 32
- Removido o card “Trabalho 32” da seção Produção Musical, conforme solicitado.
- Os demais links, capas e títulos foram preservados.
- Sequência visual da seção recalculada para 32 itens (01–32); o antigo Trabalho 41 ocupa agora a posição 32/32, mantendo seu título original.
- Validação estática: 32 cards restantes; Trabalho 32 ausente; índices sequenciais 01/32 a 32/32.
- Commit do HTML: 15ca3a4c9d92c584ac7dc809220a207307987437.


## MUSIC PRODUCTION — RENAME FINAL CARD
- O card que antes se chamava “Trabalho 41”, agora na posição 32/32 após a remoção da antiga faixa 32, foi renomeado para “Trabalho 32”.
- Atualizados também os textos auxiliares acessíveis do card (faixa/vídeo 32); link e thumbnail preservados.
- Seção permanece com 32 cards.
- Commit do HTML: 0ebb4da0766705f14b94de08bb5aca07bab59b99.


## SECTION TRANSITIONS — COLOR FADE INSTEAD OF DIVIDER LINES
- Removed top/bottom separator borders from content sections and the footer.
- Added subtle inset color fades at section edges, using the existing warm gold and copper palette; kept the organic ambient lighting intact.
- Preserved borders used inside cards, service lists, navigation, and content components; only page/section separators were changed.
- CSS commit: 1508e81f94ca34f72a241d7515025d48de2da1b9.
- Stylesheet cache-buster HTML commit: 741646eeb1678367088632e5b80486a75efb5d4c.


## PERFORMANCE PASS — FLUID VIEWING
- Deferred the site JavaScript bundle so HTML/CSS and above-the-fold content can render before interaction code executes.
- Added high fetch priority and asynchronous decoding to the two visible brand marks.
- Added preconnect hints for Google Fonts origins.
- Enabled off-screen section rendering deferral with `content-visibility:auto` and intrinsic size hints.
- Reduced GPU-heavy ambient effects: disabled the second blurred pseudo-layer, removed continuous blur/filter animation from the remaining organic light layer, and retained the warm palette and soft color gradients.
- Kept YouTube embeds lazy/data-src based; players are not eagerly initialized as a group.
- CSS cache-buster: `styles.css?v=20261203-fluid-performance`.
- CSS commit: 7da8dd2fe03a8f75824e7892e69ae0ceff5a967f.
- HTML commits: db5fc1fe22c6c0fe2e833c964488c8e70ab51759 and 36e11bf3b57dd3df9aad998e7518256d63b5dfa7.
- Validation: source-level checks only; no browser-based visual/performance audit available in this run.


## ORIGINAL MUSIC — OFFICIAL TITLES FOR WORKS 33–40
- Updated the existing AUTORAL 15–22 cards to show the official titles and collaborator credits for works 33–40.
- Work 33 — IMPERADOR (Prince' Gutt × SKILO22 × Jovem Ben).
- Work 34 — PRETO MILLIONÁRIO (Prince' Gutt × SKILO22).
- Work 35 — FAZ O PIX (Prince' Gutt × SKILO22).
- Work 36 — FUCK! (Prince' Gutt × SKILO22).
- Work 37 — HOT WHEELS (Prince' Gutt × SKILO22).
- Work 38 — REALEZA (Prince' Gutt × SKILO22 × ELITO).
- Work 39 — ELIXIR (Prince' Gutt × SKILO22 × ELITO).
- Work 40 — DIA DE BAILE (Prince' Gutt × SKILO22 × Jovem Ben × Vitin, The Creator).
- Preserved the existing YouTube URLs, thumbnails, card order and AUTORAL 15–22 sequence; only display titles and collaborator-credit lines were changed.
- Static validation confirmed all eight titles in their expected cards.
- HTML commit: b75535195ea3bbd3f9bd4a401efa516085caf4b9.
- Await GitHub Pages workflow for this HTML commit before claiming publication is complete. Browser visual QA was not available in this run.


## HERO SATURN — CENTERED BRAND MARK
- Refined only the logo inside the Saturn-like hero core; the header/navigation logo remains unchanged.
- Centered the hero mark on both axes with explicit 50% positioning behavior and enlarged it for stronger legibility: 88% of the core on desktop, 86% on mobile.
- Preserved the existing orbit, sphere, warm lighting, and reduced-motion behavior.
- CSS commit: ac15c9387707cb3e2727b6b486f5bfae9404e01a.
- HTML cache-buster commit: c5aa911f56527e1ef63deda9d05df08325ee624c.
- Static source change completed; browser visual QA was not available in this run.


## SATURN — EXPLICIT GEOMETRIC CENTERING FIX
- User reported that the Saturn logo still appeared visually asymmetric after the prior centering pass.
- Identified multiple historical positioning overrides for the hero core/logo; appended a final deterministic rule to supersede them.
- The core is explicitly anchored to the hero-art center; the logo image box is anchored at left:50% / top:50% with translate(-50%,-50%), with inset reset to auto and zero margins.
- Logo box set to 78% of the core to preserve breathing room while keeping the mark centered.
- CSS commit: a987866877679880703600ebeb467db061cdfc8d.
- HTML cache-buster commit: bdf714112cbc4a93af632b05d181b27456873b81.
- Source-level positioning corrected. Browser visual QA remains unavailable; use a fresh screenshot to fine-tune optical centering if the image artwork itself contains uneven transparent margins.


## SATURN — REMOVE CENTRAL LOGO
- Removed the logo image element from .art-core in index.html and added a defensive CSS hide rule.
- Preserved Saturn/orbit artwork, hero layout, and the separate header navigation logo.
- HTML commit: f317faf5f613c84e3a2e18a79711d9001df3df00
- CSS commit: e4ce3d641cf40ad678619469d14fb779c24a2df7
- Browser visual QA not available; verify GitHub Pages Actions before claiming publication.


## 2027 EXPERIENCE — RESTRAINED 3D CARD INTERACTION — 2026-12-14
- Added pointer-driven 3D tilt to case studies, original music cards, music pricing cards, digital project cards and Instagram cards on desktop fine-pointer devices.
- Interaction is capped to subtle 4–5 degree rotation, resets on pointer leave, and uses requestAnimationFrame to avoid updating on every raw pointer event.
- Disabled the effect for coarse/touch pointers and prefers-reduced-motion users; no new external library or dependency.
- Updated stylesheet cache-buster to 20261214-immersive-3d.
- Preserved the single header logo, existing copy, service prices, portfolio entries, contact information and music embeds.
- Static validation: exactly one logo image reference in HTML; 1 H1; all 15 existing YouTube iframe elements retained; balanced CSS braces; interaction script contains reduced-motion and coarse-pointer guards.
- Browser visual QA and Lighthouse/Core Web Vitals remain pending; do not claim visual/performance scores without a real browser run.
- Commit: pending.


## REPOSITORY AUDIT — 2026-12-14
- Audited public repository `princeguttreal/princeguttreal`, branch `main`, starting HEAD `dacfad61aee886f0dada6aef7c7d923eb74858aa`.
- Latest GitHub Pages run at audit start: run 49220046453, conclusion `success`, for commit `dacfad61aee886f0dada6aef7c7d923eb74858aa`.
- HTML static checks: one H1; exactly one logo image reference (header only); 41 image elements and all have alt attributes; 15 iframe elements retained; 17 IDs with no duplicates; all 128 internal fragment links resolve; no target=_blank external anchors missing `rel=noopener`.
- SEO: title, meta description, viewport and Open Graph metadata present. Canonical URL and JSON-LD structured data are absent; assess and add only after confirming preferred canonical URL and schema content.
- CSS: 2,170 lines, 105 media-query blocks, 21 keyframes; braces balanced; `prefers-reduced-motion` support present. Accumulated legacy overrides and repeated media-query regions remain a maintainability concern; no broad cleanup performed because visual regression testing is unavailable.
- JavaScript: 242 lines; 6 IntersectionObserver references; no `eval` or `console.error`; 2 `innerHTML` uses create fixed, developer-authored UI strings (scroll progress and mobile CTA), not user-supplied content. Runtime console and browser behavior not verified.
- Content/pricing/media preserved; no assets deleted and no commercial copy changed.
- Documentation correction: README now correctly states that the sole logo is displayed exclusively in the top navigation/header.
- Pending human/browser QA: desktop/tablet/mobile visual symmetry and overflow; live internal/external asset reachability; console/network errors; keyboard navigation/focus; screen-reader behavior; Lighthouse/Core Web Vitals; 3D hover behavior and mobile CTA visibility. No browser visual QA or Lighthouse score is claimed.
- This audit did not alter HTML, CSS, JavaScript, prices, portfolio entries, music tracks, embeds or media assets.
- Audit documentation commit: pending.


## EDITORIAL CINEMA REDESIGN — ONE-PAGE EXPERIENCE — 2026-12-14
- User approved keeping a single-page website with section navigation and requested a visual direction inspired by a premium dark editorial/interior-studio portfolio reference.
- Added a final, scoped art-direction layer to styles.css: restrained graphite/black palette, warm mineral/copper accent, oversized editorial typography, cinematic hero with a masked photographic headline using the existing DISPLAY YouTube artwork, transparent-to-blurred fixed navigation, quieter section transitions, larger project canvases, refined cards, and responsive layouts.
- Preserved the existing single-page information architecture and all anchor IDs/navigation destinations.
- Preserved existing HTML copy, service/pricing details, all project/event entries, music catalog, YouTube iframe URLs and autoplay behavior, external links, contact details, and the single header logo. No project photos or team bios were invented.
- The hero uses the existing DISPLAY video thumbnail as a cinematic still/text mask; no actual background video source was supplied, so this is not represented as a video-through-text implementation.
- Updated the stylesheet cache-buster to `20261214-editorial-cinema`.
- Validation performed at source level only: HTML content was not rewritten beyond the CSS version query; the new stylesheet block includes desktop/tablet/mobile breakpoints and reduced-motion handling. No browser visual QA, screenshot review, Lighthouse or live asset check is claimed.
- Commit: pending.
- Next verification: wait for GitHub Pages Actions success, then inspect the published desktop and mobile layouts in a real browser; tune image crop/hero composition from screenshots if needed.


## AUDITORIA DIÁRIA — 2026-12-15
- Repositório público: `princeguttreal/princeguttreal`, branch `main`.
- Estado inicial verificado: HEAD `0966061149b46d5b10098b13da8eecb5b3af65e3` — `Redesign site with cinematic editorial art direction`.
- Último GitHub Pages Actions antes desta auditoria: run 49343811595, conclusão `success`, associado ao mesmo HEAD. Nenhum PR aberto foi encontrado.
- Arquivos inspecionados: `index.html`, `styles.css`, `script.js`, `README.md` e este handoff.
- HTML — verificações estáticas: 1 logo em imagem no HTML (marca do cabeçalho); 41 imagens, todas com atributo `alt`; 15 iframes; 1 H1; 17 IDs sem duplicidade; 14 links de fragmento interno e todos os destinos existem; 113 links externos com `target="_blank"`, todos com `rel` contendo `noopener`.
- Catálogo autoral: o HTML atualmente contém cards numerados AUTORAL 01 a AUTORAL 22. Isso diverge da referência de 14 faixas mencionada na especificação desta auditoria. Não foi removido, renumerado ou alterado nenhum card: a divergência fica registrada para decisão humana, preservando o conteúdo publicado.
- SEO: title, meta description, viewport e Open Graph estão presentes. Não há canonical nem JSON-LD; não foram adicionados porque a URL canônica e os dados estruturados precisam de confirmação.
- CSS: 2.469 linhas, 109 blocos `@media`, 21 keyframes; contagem de chaves balanceada e suporte a `prefers-reduced-motion`. Há concentração de media queries e provável sobreposição histórica de regras; sem navegador e teste de regressão visual, nenhuma consolidação foi feita.
- JavaScript: 242 linhas; 6 referências a IntersectionObserver; nenhum `eval` ou `console.error`; 2 atribuições a `innerHTML` identificadas, sem evidência estática de conteúdo controlado por usuário. O comportamento em runtime não foi executado.
- Segurança de links externos: todos os 113 anchors externos com nova aba incluem `noopener`; nenhum ajuste necessário.
- Correções de código: nenhuma. Não foram encontrados problemas isolados de baixo risco que justificassem alterar HTML/CSS/JS sem browser; preços, conteúdo comercial, portfólio, mídias e arquivos de assets permaneceram intactos.
- Pendências humanas/browser: verificar overflow real em larguras móveis/tablet/desktop; navegação e foco por teclado; leitor de tela; erros de console e rede; carregamento/alcance de imagens e embeds externos; performance/Lighthouse/Core Web Vitals; recorte e comportamento visual do hero e dos cards; confirmar se o catálogo autoral deve permanecer com 22 itens ou se a referência de 14 ainda é a desejada.
- Limitação: não havia navegador real/Playwright nesta execução. Nenhuma inspeção visual, teste de console, medição de performance ou validação de layout em runtime é declarada.
- Resultado: auditoria estática concluída; sem alteração de código. Esta atualização documental registra achados e pendências, sem refatoração ou mudança de identidade.
- SHA do commit desta atualização documental: pendente.


## MOBILE REFINEMENT — EDITORIAL CINEMA — 2026-12-15
- Corrigida a camada mobile após a direção editorial: cabeçalho fixo e compacto, menu suspenso com área rolável e alvos de toque maiores, bloqueio do scroll de fundo quando o menu está aberto.
- Recomposta a hero para telas pequenas: tipografia fluida, título limitado à largura disponível, CTA principal em largura total, texto auxiliar mais legível e recorte/contraste da imagem ajustados.
- Reorganizadas as seções e grades para uma coluna em telas estreitas; catálogo musical em duas colunas quando há espaço e uma coluna em aparelhos muito estreitos; cards e créditos com quebra de texto segura.
- Ajustados contato, rodapé, CTA flutuante de WhatsApp com safe-area e botão voltar ao topo para não competirem entre si.
- Mantidos conteúdo, preços, portfólio, links, vídeos, IDs das seções e a única logo no cabeçalho.
- Atualizado cache-buster para styles.css?v=20261215-mobile-refinement.
- Validação: alterações limitadas a CSS responsivo, cache-buster e documentação. Não foi possível executar browser/Playwright nesta sessão; a publicação será confirmada pelo GitHub Actions, mas inspeção visual real em dispositivos continua pendente.
- Commit: será registrado após a gravação do commit.


## DAILY AUDIT — 2026-12-16
- Branch: `main`; HEAD auditado: `291cc2674e31327bb980962bab28ed8ccb4855e9` (`Refine mobile editorial layout and navigation`).
- Estado do repositório: público, branch padrão `main`; arquivos centrais presentes (`index.html`, `styles.css`, `script.js`, logo e este handoff).
- GitHub Actions mais recente no HEAD auditado: Pages build/deployment run [49685275583](https://github.com/princeguttreal/princeguttreal/actions/runs/49685275583), concluído em 2026-12-16 00:39 UTC; jobs `build`, `report-build-status` e `deploy` concluídos com `success`.
- Auditoria estática HTML: 17 IDs únicos; 14 destinos internos verificados, nenhum destino ausente; 41 imagens com atributo `alt`; 113 links externos com `target="_blank"`, todos com `noopener` ou `noreferrer`.
- Marca: uma única tag de imagem de logo no cabeçalho; a segunda referência textual ao arquivo é o favicon. Nenhuma ocorrência de logo no hero/rodapé detectada por seletores/nomenclatura de logo.
- Música: destaque DISPLAY marcado como AUTORAL 14 e cartões numerados AUTORAL 01–14. Não alterar nem reordenar o catálogo.
- CSS: 140.268 caracteres; chaves balanceadas. Foram identificadas 113 media queries e agrupamentos de breakpoints repetidos em blocos separados. Isso pode representar cascata/overrides intencionais; nenhuma consolidação automática foi feita por risco de regressão responsiva.
- JavaScript: 10.748 caracteres; inspeção estática do menu, fechamento por Escape, restauração de foco, IntersectionObserver e tratamento de movimento reduzido. Não houve runtime de navegador/DevTools disponível; erros reais de console, overflow visual e comportamento em dispositivos não foram certificados.
- SEO: title, description, Open Graph, idioma e viewport presentes. Recomenda-se avaliar canonical e dados estruturados em revisão separada, sem inserir URLs ou metadados presumidos.
- Correções de código: nenhuma. Não foram identificados defeitos isolados com evidência suficiente para justificar alteração segura nesta execução.
- Validações: HTML/links/imagens/IDs e balanço de chaves CSS aprovados por análise estática; jobs de build/deploy do HEAD aprovado. Sintaxe JS não executada em runtime local e QA visual não realizado.
- Pendências humanas: revisar em navegador real a navegação/overflow em larguras móveis e desktop; avaliar a consolidação das media queries e melhorias adicionais de SEO sem alterar identidade/conteúdo.
- SHA de referência auditado: `291cc2674e31327bb980962bab28ed8ccb4855e9`. Este registro é documental; nenhuma alteração de HTML/CSS/JS ou conteúdo comercial foi feita.


## REVISÃO COMERCIAL + MOBILE-FIRST — 2026-12-16
- Base: branch main, HEAD inicial 6e25664685d96c4e8584556604ed91d5f2fe52f8.
- Preços alinhados: Operação de Áudio a partir de R$ 400; gravação R$ 300; beat R$ 400; mixagem/masterização R$ 500; site R$ 400; apps/dashboards R$ 400; manutenção R$ 150/mês; gestão de redes sociais R$ 200/mês; mentoria de direitos autorais/monetização R$ 200/mês; produção completa R$ 1.200; Videomaker Mobile R$ 299,98. Removido o plano anual.
- PARTY destacado como próximo lançamento (Prince' Gutt feat. Jovem Ben & SKILO22), sem inventar data, link de áudio ou imagem dos artistas.
- Sistema responsivo final com container, grade fluida, cabeçalho/menu, hero, cards, catálogo, briefing, safe-area e CTA móvel; breakpoints 1050, 800, 560 e 380 px (cobrindo 360, 390 e 430 px).
- YouTube: removido autoplay por IntersectionObserver; 15 players autorais substituídos por previews com thumbnails lazy; iframe só é criado após clique/toque.
- SEO: canonical Vercel, Open Graph completo, Twitter Card, robots e JSON-LD Person/WebSite com perfis públicos existentes.
- Acessibilidade: skip link, foco visível, alvos de toque, labels e campos de briefing com estilo legível.
- Performance: players não inicializados antes da interação; imagens com loading lazy/decoding async quando aplicável; sem bibliotecas externas novas.
- Preservados catálogo, projetos, links, contatos, mídias e logo do cabeçalho.
- Limitação: Chromium local sem resolução DNS externa; não foi possível abrir a produção nesta sessão. QA visual em 360/390/430, tablet e desktop permanece pendente.
- Deploy esperado via integração Vercel-GitHub; verificar check Vercel no SHA novo.
- Commit: pendente.


## AJUSTE FINAL DO BRIEFING + REGISTRO DE PUBLICAÇÃO — 2026-12-16
- Removida opção duplicada de Gestão de redes sociais no seletor de briefing.
- Reservado espaço inferior no mobile para a CTA flutuante, evitando que o rodapé fique sob o botão.
- Validação estática do commit principal f500bb7636b3bcaaf7b6a43dc8dc286abf885e07: 20 IDs únicos; 16 âncoras internas sem destino ausente; 41 imagens com alt (40 lazy); 116 links externos com target blank, todos com noopener/noreferrer; 15 iframes autorais mantidos em data-src sem src inicial; nenhum autoplay antigo; preços oficiais conferidos; plano anual ausente; JSON-LD parseado como JSON válido; CSS com chaves balanceadas.
- Vercel check do commit f500bb7636b3bcaaf7b6a43dc8dc286abf885e07: success — Deployment has completed. Painel: https://vercel.com/prince-gutt/princeguttreal/vV8ny8mb9TCwMRQodqukmUZW6BSS.
- O domínio de produção não pôde ser aberto pelo Chromium local desta sessão por falha de resolução DNS. Portanto, não há declaração de inspeção visual real nem aprovação dos viewports 360/390/430, tablet ou desktop. Essa é a pendência de QA que resta antes de considerar a revisão concluída.
- Commit principal: f500bb7636b3bcaaf7b6a43dc8dc286abf885e07 — “Revisão mobile-first, preços e destaque PARTY”.
- Commit desta anotação e correção do briefing: 44b891e052de910eb468f12041c5be46d94ef452.


## ALINHAMENTO DO CATÁLOGO WHATSAPP BUSINESS — 2026-12-16
- Fonte oficial: catálogo WhatsApp Business informado pelo proprietário, com 5 coleções e 9 itens.
- Reorganizada a seção Serviços para espelhar as coleções PROD MUSICAL (3 itens), PROD FONOGRÁFICA (1), SOLUÇÕES DE T.I. (2), SONORIZAÇÃO (1) e SOCIAL MEDIA (1); Videomaker Mobile fica separado, sem coleção.
- Reproduzidos literalmente os nomes, preços e descrições dos 9 itens do catálogo, inclusive pontuação, emojis e textos extensos.
- Briefing de WhatsApp atualizado com os itens e preços exatos, agrupados pelas mesmas coleções; incluídos também Videomaker Mobile e os dois serviços oficiais ainda fora do catálogo.
- Removidos os serviços antigos que não constam na lista oficial, incluindo subdivisões operacionais de PA/FOH, monitores, montagem, microfonação, roadie e textos genéricos de desenvolvimento/marketing.
- Removida a seção duplicada de preços de produção musical para evitar valores e descrições concorrentes; os itens oficiais passam a existir em uma única área de catálogo.
- Removido qualquer plano anual e o preço de R$ 2.000 associado a ele.
- Mantidos como exceções oficiais do site: Manutenção mensal de site — R$ 150,00/mês; Produção completa — R$ 1.200,00. Ambos aparecem marcados como pendentes de inclusão no WhatsApp Business e não recebem descrição inventada.
- Videomaker Mobile — R$ 299,98 mantido sem coleção, com descrição exatamente igual à fornecida.
- Adicionado schema.org ProfessionalService/OfferCatalog com os mesmos cinco grupos, nomes, valores e descrições; itens fora de coleção e exceções discriminados separadamente.
- Mantidos o layout escuro premium/cobre, links de WhatsApp, estrutura de navegação e demais conteúdos do site. Nova camada CSS responsiva para cartões e coleções, com breakpoint mobile em 620 px.
- Validação estática pós-commit pendente: conferir todas as ocorrências de preços, ausência de plano anual, JSON-LD válido, IDs/links e sintaxe JavaScript/CSS.
- QA visual real e inspeção da produção em navegador ainda dependem de ambiente com acesso externo; não declarar inspeção visual sem evidência.
- Commit: pendente.


## VALIDAÇÃO DO ALINHAMENTO DO CATÁLOGO — 2026-12-16
- HEAD de código validado antes deste registro: a8be2dc743ff1eacddbc668f3d969fd9335077d8.
- Validação estática do HTML: 11 cartões de serviço (8 itens nas cinco coleções, 1 item sem coleção e 2 exceções pendentes); cinco grupos com contagem 3/1/2/1/1; nomes e preços conferidos nos cartões e opções do briefing.
- Descrições: oito descrições oficiais comparadas literalmente nos cartões e no JSON-LD após normalização de entidades HTML; oito descrições idênticas também conferidas no schema.org.
- Metadados: JSON-LD parseado com sucesso; cinco OfferCatalogs e oito itens catalogados; Videomaker Mobile e as duas exceções listados separadamente em makesOffer.
- Valores encontrados: R$ 500,00; R$ 400,00; R$ 300,00; R$ 200,00/mês; R$ 299,98; R$ 150,00/mês; R$ 1.200,00. Nenhuma ocorrência de plano anual ou R$ 2.000 no HTML publicado.
- Removidos textos antigos de PA/FOH, monitores, roadie, marketing genérico e mentoria com preço antigo; removida a antiga seção de preços duplicados de produção musical.
- Integridade estática: 23 IDs sem duplicidade; 14 links internos sem destino ausente; 41 imagens, todas com alt; nenhum link target=_blank sem noopener/noreferrer; CSS com chaves balanceadas; regras responsivas da nova grade presentes.
- GitHub Actions run 49797022784 concluiu com success no HEAD a8be2dc743ff1eacddbc668f3d969fd9335077d8.
- Check Vercel no mesmo HEAD: success — Deployment has completed. URL do deployment: https://vercel.com/prince-gutt/princeguttreal/2W7REa7wxiiZ9LojTN9yV9PEgfhR.
- Limitação de validação: produção e painel Vercel retornaram indisponíveis ao navegador/fetch desta sessão. O deploy está confirmado pelo check do Vercel e o código passou nas verificações estáticas, mas não foi possível fazer inspeção visual real, testar console ou medir Lighthouse/Core Web Vitals.
- Divergência comercial restante: Manutenção mensal de site — R$ 150,00/mês e Produção completa — R$ 1.200,00 seguem oficiais no site e precisam ser adicionados manualmente ao catálogo WhatsApp Business para espelhamento integral.
- Commit do registro de validação: pendente.


## AUDITORIA AUTOMATIZADA — 2026-12-17
- Branch auditada: main. HEAD de partida: 173a83e904af18757deb08b4e833ac1886a02fc6 (commit de 2026-12-16 12:31:41Z).
- GitHub Actions mais recente no início desta auditoria: run 49797242937, workflow "pages build and deployment", conclusão success, associado exatamente ao HEAD 173a83e904af18757deb08b4e833ac1886a02fc6. Run anterior 49797022784 também success.
- Arquivos auditados: index.html (blob 69a209a1cfcb981994efdf081f8918c0cd5e9642), styles.css (blob c9a3153e9169a51b3f8ca4942935bc8754874dfb) e script.js (blob 89579efa592799890eac7ae25bba861ba0947837).
- HTML: 23 IDs únicos; 14 âncoras internas sem destino ausente; 41 imagens, todas com alt; uma única imagem de logo no cabeçalho (.brand-logo); nenhum nó de logo no hero; nenhum destino interno quebrado identificado.
- Links externos: 117 âncoras com target=_blank; zero sem rel contendo noopener e noreferrer.
- JavaScript: parse sintático via new Function passou; verificações estáticas confirmam suporte a Escape no menu e estado aria-expanded. Não foi possível executar no browser nem observar console.
- CSS: 1560 chaves de abertura e 1560 de fechamento. Há 115 blocos @media; repetição significativa de breakpoints e regras de movimento reduzido (28 blocos max-width 800px; 25 blocos prefers-reduced-motion; 11 blocos max-width 520px). Mantido sem consolidação por risco de alterar a cascata e o layout sem regressão visual.
- SEO: JSON-LD parseado com sucesso. Não encontrados rel=canonical, og:image nem twitter:card no HTML atual; registrar como melhoria pendente, sem inventar imagem/canonical ou alterar domínio.
- Assets: referências locais relativas no HTML não apresentaram caminhos adicionais além dos arquivos locais principais; recursos externos e imagens CSS não foram validados por requisição HTTP nesta execução.
- Identidade e conteúdo: nenhuma alteração em HTML/CSS/JS; nenhum preço, descrição, serviço, portfólio, faixa ou mídia alterado. Regra de logo conferida: somente a marca no cabeçalho.
- Navegador real indisponível: sem QA visual desktop/mobile, medição de overflow, console, Lighthouse/Core Web Vitals ou teste de links externos em rede. Esses itens permanecem pendentes.
- Correções de código: nenhuma necessária de baixo risco demonstrável nesta execução. Nenhuma refatoração de CSS aplicada.
- Commit desta anotação: pendente de criação; executar workflow pós-commit antes de qualquer declaração de nova publicação.


## AUDITORIA AUTOMATIZADA — 2026-12-18
- Branch auditada: main. HEAD de partida: a280a2a25ff848f698b379d2053f2a1cbfcc6e4d.
- Último GitHub Actions no início da execução: run 49966332873 (pages build and deployment), conclusão success, associado exatamente ao HEAD a280a2a25ff848f698b379d2053f2a1cbfcc6e4d.
- Arquivos auditados: index.html (blob 69a209a1cfcb981994efdf081f8918c0cd5e9642), styles.css (blob c9a3153e9169a51b3f8ca4942935bc8754874dfb) e script.js (blob 89579efa592799890eac7ae25bba861ba0947837).
- HTML: 23 IDs; duplicados: 0; âncoras internas únicas: 7; destinos ausentes: 0; imagens: 41; imagens sem alt: 0.
- Logomarca: verificação das tags img e classes de logo; a logo do cabeçalho é a única marca visual confirmada pelo HTML. O favicon usa o mesmo arquivo de imagem, mas não é uma segunda logo no layout. Regras CSS .hero-logo permanecem históricas; sem elemento de imagem correspondente no HTML. Não inserir logo no hero/rodapé.
- Links target=_blank: 117; sem rel seguro (noopener/noreferrer): 0.
- JavaScript: validação sintática V8 via new Function: passed.
- CSS: 1560 chaves de abertura / 1560 de fechamento; 115 blocos @media, incluindo 36 para max-width 800px e 30 para prefers-reduced-motion. Repetição de media queries permanece como dívida técnica; sem browser visual não consolidar a cascata.
- SEO: canonical=false; og:image=false; twitter:card=false; blocos JSON-LD=1. Ausência de metadados permanece pendente; não inventar domínio ou imagem.
- Sem navegador real nesta execução: console, overflow, navegação mobile em dispositivo, Lighthouse/Core Web Vitals, acessibilidade interativa e disponibilidade HTTP dos assets externos não foram verificados.
- Nenhuma correção de código aplicada: nenhuma falha isolada e segura foi demonstrada. Nenhum conteúdo, preço, mídia, faixa ou asset foi alterado.
- Commit desta atualização documental: registrado nesta execução; confirmar Actions do novo SHA antes de qualquer alegação de nova publicação.


## CORREÇÃO DE PRODUÇÃO — PARTY, FACADE YOUTUBE E RESPONSIVIDADE — 2026-12-19
- Branch: main. HEAD inicial: db41badd7b8ed33abbb213c387c0c56f04098d26.
- PARTY: inserida seção de próximo lançamento após o hero, com PRINCE' GUTT feat. JOVEM BEN & SKILO22; sem data nem link externo de lançamento inventados; CTA aponta para contato interno.
- DISPLAY: removida a afirmação "lançamento mais recente"; reclassificado como registro audiovisual da faixa autoral 14. Removido o selo superior redundante do player.
- YouTube: os 15 iframes (destaque + autorais 01–14) permanecem sem src inicial e com data-src. Script cria miniatura/facade e só substitui por iframe depois de clique/tap; removidos autoplay e mute dos parâmetros e da permissão allow; eliminado o IntersectionObserver que chamava playVideo.
- Serviços: mantidos os nomes, valores e coleções do catálogo oficial, além de Manutenção mensal de site (R$ 150,00/mês) e Produção completa (R$ 1.200,00). Retiradas as frases internas de pendência e o optgroup de bastidor; serviços complementares receberam descrições comerciais curtas e CTA.
- Portfólio musical: removidos 17 títulos-placeholder "Trabalho 01–18"; sem inventar nomes das obras ainda não identificadas. Miniaturas ajustadas para preencher o quadro sem letterboxing.
- Layout: menu consolidado em um grupo de navegação com gaps uniformes; scroll-padding e scroll-margin nas âncoras; reforço mobile para 360–430px no hero, PARTY, catálogo, miniaturas, grade digital, formulário e CTA flutuante; espaços entre seções reduzidos.
- SEO/compartilhamento: canonical, Open Graph (type/site_name/url/image/alt), Twitter Card e favicon; imagem usa o arquivo de marca já existente no projeto.
- QA estático no HEAD de código 1a2a9940e17dab1c4d238567acda43dea962bcb5: 25 IDs sem duplicidade; 15 âncoras internas sem destino ausente; 41 imagens com alt; 15 iframes, zero src inicial e 15 data-src; nenhum autoplay no HTML/JS; zero texto de bastidor nos serviços; nenhum plano anual/R$ 2.000; sete valores de serviço conferidos; número WhatsApp único/correto; 117 links target=_blank sem rel inseguro: zero; 17 placeholders removidos; JavaScript parseado com new Function; CSS com 1664 chaves balanceadas; JSON-LD válido.
- Script.js: um único carregamento defer após correção de duplicidade.
- Limitações: ambiente da sessão sem resolução DNS externa; urllib/curl não conseguem acessar princeguttreal.vercel.app e a ferramenta web também retornou URL inacessível. Não foi possível executar Chromium no domínio publicado, inspecionar console/rede, verificar HTTP real dos assets/links, Lighthouse/Core Web Vitals ou fazer capturas visuais nos viewports 360, 390, 430 e desktop. Não declarar QA visual publicado aprovado até essa etapa ser realizada em ambiente com acesso ao site.
- Último check Vercel observado durante a execução: pending no commit 1a2a9940e17eef26508f82a0a4a658c927a7ef3e; aguardar sucesso no HEAD final antes de declarar deploy concluído.
- Commit desta correção documental: será registrado após o último commit de código.


## AUDITORIA AUTOMATIZADA — 2026-12-19 (00:40 BRT)
- Branch: `main`. HEAD inicial: `84cd07aa376c38856326ea4bffe50067c4b94cfd` (commit de 2026-12-19 03:39:15Z).
- Último GitHub Actions no início: run [50438818978](https://github.com/princeguttreal/princeguttreal/actions/runs/50438818978), workflow "pages build and deployment", status inicialmente in_progress; consulta posterior confirmou conclusão `success` no mesmo HEAD.
- Check de deploy Vercel no HEAD `84cd07aa376c38856326ea4bffe50067c4b94cfd`: `success`, descrição "Deployment has completed". Painel: https://vercel.com/prince-gutt/princeguttreal/7HWR5peD4vraWNQvk6LsxELHFCVm.
- Árvore do repositório: seis arquivos rastreados: CAVEMAN_HANDOFF.md, README.md, index.html, logo-site.webp.webp, script.js e styles.css. Nenhum arquivo de mídia foi removido ou alterado nesta auditoria.
- HTML (blob `d41a0535043c010efe73abdc54f14992c6ce5efa`): 25 IDs, sem duplicatas; sete destinos internos únicos, todos presentes; 41 imagens, todas com alt; 117 links target=_blank, zero sem noopener/noreferrer; 15 iframes YouTube com data-src e sem atributo src inicial; PARTY presente; 14 rótulos AUTORAL 01–14 presentes.
- Marca: uma única tag de imagem da logo no cabeçalho (`.brand-logo`); nenhuma outra tag de imagem com identificação de logo. Favicon referencia o mesmo arquivo, não é uma segunda marca no layout.
- SEO: canonical, og:image, twitter:card e um bloco JSON-LD presentes; JSON-LD parseado como JSON válido.
- CSS (blob `45ee67a59df409cdc2029979edda4258207ee14e`): 151.699 caracteres; chaves balanceadas (profundidade final 0, sem fechamento excedente); 120 blocos @media, incluindo 37 max-width:800px, 13 max-width:520px e 31 prefers-reduced-motion. A repetição de breakpoints é dívida técnica; sem browser real, não consolidar regras nem inferir conflito efetivo de cascata.
- JavaScript (blob `e831ed5e94e97513b1cb3ec2fb364d8a33e847fb`): 10.683 caracteres; parse sintático V8 via new Function aprovado. A ocorrência textual de "autoplay" é a remoção defensiva do parâmetro via URLSearchParams.delete, não autoplay ativo.
- Conteúdo/preços: valores de serviço encontrados no HTML: R$ 400,00; R$ 500,00; R$ 300,00; R$ 200,00/mês; R$ 299,98; R$ 150,00/mês; R$ 1.200,00. Nenhum valor foi alterado. Nenhum conteúdo, portfólio ou mídia foi modificado.
- Correções de código: nenhuma. Não foi demonstrado defeito isolado e reversível que justificasse alteração de HTML/CSS/JS nesta execução. Somente este registro documental é acrescentado.
- Limitações: sem navegador real nesta execução; não foram observados erros de console, overflow em viewport, navegação mobile em runtime, animações em dispositivo, Lighthouse/Core Web Vitals, contraste calculado ou disponibilidade HTTP de todos os assets externos. Revisão visual humana permanece pendente. A identidade premium grafite/preto com cobre/dourado e a regra de logo única no cabeçalho foram preservadas.
- SHA auditado: `84cd07aa376c38856326ea4bffe50067c4b94cfd`. SHA do commit deste registro: será preenchido após a gravação; verificar Actions no SHA documental antes de declarar publicação.


## CORREÇÕES DE REVISÃO PUBLICADA — HERO, ÂNCORAS E CONTEÚDO — 2026-12-19
- Base: branch `main`, revisão do HEAD após o deploy `84cd07aa376c38856326ea4bffe50067c4b94cfd`.
- Hero: altura passou a considerar o viewport disponível descontando o cabeçalho fixo; tipografia, margens, texto e CTAs foram compactados em desktop e nos breakpoints móveis, incluindo regras dedicadas para 390px e 360px. A segunda linha do título fica sem quebra interna.
- Âncoras: removida a margem de rolagem excessiva das seções-alvo e unificado o offset do cabeçalho; padding superior dos destinos de navegação ajustado para que os títulos apareçam logo abaixo da navegação fixa.
- Conteúdo comercial: “SEM COLEÇÃO NO CATÁLOGO” e “ITEM FORA DAS COLEÇÕES” substituídos por “SERVIÇO INDEPENDENTE” / “PRODUÇÃO DE CONTEÚDO”; o Videomaker Mobile agora é apresentado pelo nome do serviço. Seletor de contato atualizado sem rótulo interno.
- Portfólio: removidos os textos de bastidor sobre inclusão futura e atualização pendente. Substituídos por descrições comerciais factuais. Os 17 títulos “Registro audiovisual” e os títulos “Trabalho 19” a “Trabalho 32” foram substituídos por “Produção musical”, sem inventar nomes de faixas; textos alternativos das miniaturas também foram normalizados.
- Numeração: sequência alinhada em 01 Atuação Técnica, 02 Para quem é, 03 Serviços, 04 Desenvolvimento Digital, 05 Portfólio de Produção Musical, 06 Tecnologia e Operação, 07 Portfólio de Eventos, 08 Contratação e Contato.
- Preservados PARTY, os 15 players YouTube em facade sem src inicial/autoplay, nomes/valores oficiais do catálogo e ausência de plano anual.
- Arquivos alterados: `index.html`, `styles.css`. Cache-bust do CSS atualizado.
- QA estático pós-alteração: validar textos proibidos/placeholder, IDs e destinos, numeração, preços, PARTY, facades e sintaxe de CSS/JS/JSON-LD no HEAD final.
- Limitação importante: ambiente de execução sem acesso DNS à produção; não foi possível renderizar princeguttreal.vercel.app nem capturar 360/390/430px e desktop. QA visual real continua pendente e não deve ser declarado aprovado sem navegador com acesso ao site.
- Commits de código: `e971ed7ca724501de7bad122b5d7f27652aad1f6` (HTML), `ed100835afaa6baefa6496d0080390b4b3a567b8` (CSS), `ddaf99465d2c8b3cdc8b2fea5de1059ea6598325` (cache-bust HTML).
- Commit deste registro: pendente.


## REVISÃO PÓS-DEPLOY — HERO E ÂNCORAS DE TÍTULOS — 2026-12-19
- Solicitação: segunda linha do H1 cortada no desktop e navegação pousando abaixo dos títulos.
- Hero: corrigida a causa estrutural provável no desktop: título em nowrap dentro da coluna limitada do grid e seção com overflow hidden. H1 agora quebra de forma controlada, usa tamanho fluido compatível com a largura da coluna e mantém overflow visível; segunda linha em bloco. Regras específicas de 1050px, 430px e 360px reduzem tipografia e espaçamento, removem elementos decorativos do fluxo móvel e preservam subtexto e CTAs.
- Âncoras: adicionado tratamento de clique para links internos com mapeamento explícito ao título real de cada seção: Serviços, Música, Digital, Portfólio, Sobre, Contato e início. O cálculo desconta a altura real do cabeçalho fixo e posiciona o título abaixo dele. CSS scroll-padding/scroll-margin também atualizado para carregamento direto por hash.
- Preservados os preços, PARTY, 15 facades sem src inicial/autoplay, e ausência de plano anual ou textos internos.
- Arquivos alterados: `styles.css`, `script.js`, `index.html` (cache-bust dos assets).
- QA estático a executar no HEAD final: IDs/destinos, 15 facades, preços, PARTY, termos proibidos, sintaxe JS/CSS/JSON-LD.
- QA visual real desktop 1920x842 e mobile 360/390/430 continua dependente de navegador com acesso à produção. Acesso de rede/DNS da ferramenta não permite renderizar o domínio; não declarar aprovação visual sem captura real.
- Commits de código: `4b406cb33e7454bdd4305c40397e520482b738c6` (CSS), `4f933a2b1f3b5ce57e3856e733e48fed4c8f6e3b` (JS), `a5fb4473274f1a31ecff8b1fa11d665912f3ea9a` (HTML/cache-bust), `fa9fdfcfdc97f5a3a335c170691f36f6b88253d3` (ordem vh/svh).
- Commit deste registro: pendente.


## Auditoria diária — 2026-12-20

HEAD inspecionado: `83140cbcf9f9eea05b192b943a23f7b359cb2662` (branch `main`).

### Estado do repositório e Actions
- Repositório público; branch padrão `main`; homepage declarada: `https://princeguttreal.vercel.app`.
- Último workflow consultado: GitHub Pages `pages build and deployment`, run [50439738372](https://github.com/princeguttreal/princeguttreal/actions/runs/50439738372), associado ao HEAD `83140cb`, concluído em 2026-12-19 03:49:52Z com `success`.
- O histórico do handoff contém instrução anterior para não usar Vercel e aguardar publicação via Pages; há divergência entre essa anotação e a homepage atual do repositório. Não foi possível comprovar qual domínio é o destino operacional vigente. Não alterar domínio nem declarar destino visualmente verificado.

### Verificações estáticas executadas
- HTML: 25 IDs, nenhum duplicado; 15 referências a âncoras internas, nenhum destino ausente.
- Imagens: 41 elementos `img`, todos com atributo `alt`.
- Logo: 1 referência de imagem identificada no HTML; não foi encontrada segunda imagem de logo. Posição visual não confirmada sem navegador.
- Links externos com `target="_blank"`: 117; nenhum sem proteção `noopener` ou `noreferrer`.
- JavaScript: compilação sintática via `new Function` aprovada.
- CSS: 156.112 caracteres; 1.718 chaves de abertura e 1.718 de fechamento; 126 blocos `@media` (há concentração/repetição de breakpoints a revisar; não consolidar sem regressão visual).
- JSON-LD: 1 bloco, JSON válido.
- SEO: canonical, og:image e twitter:card presentes.
- Movimento reduzido: media query e tratamento correspondente presentes no CSS/JS.
- Vídeo: 15 iframes declarados no HTML e 15 fachadas de carregamento sob demanda identificadas; sem browser, não validar efetiva criação de iframe, playback, console ou layout.

### Correções e decisão
- Nenhuma alteração de HTML/CSS/JS: verificações estáticas não apontaram falha isolada que justificasse patch de baixo risco.
- Conteúdo comercial, preços, portfólio, catálogo autoral, mídias e identidade não foram modificados.
- Não foi criado commit de código nem feito deploy. Este registro será salvo em commit documental após a validação da atualização do arquivo.

### Pendências para revisão humana
1. Resolver a divergência entre homepage Vercel declarada no repositório e instrução anterior no handoff para não usar Vercel; manter ambos os estados documentados até confirmação.
2. Inspecionar em navegador real: overflow horizontal, menu mobile, foco/teclado, scroll/âncoras, console, animações e posição da única logo.
3. Executar Lighthouse/Core Web Vitals e testar carregamento real dos 15 vídeos e disponibilidade de assets externos.
4. Revisar 126 media queries e regras repetidas sem consolidação automática.

