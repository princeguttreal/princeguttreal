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
