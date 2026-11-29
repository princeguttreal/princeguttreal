# CAVEMAN HANDOFF v1

APP: PRINCE' GUTT
WORKSTREAM: Site institucional / portfólio profissional
STATE: Redesign premium e ajuste editorial publicados; handoff atualizado nesta fronteira
MODE: WATCH (aguardar publicação deste handoff e manter validação visual pendente)
CANONICAL SOURCE: GitHub — princeguttreal/princeguttreal

CURRENT VERSION / HEAD:
HEAD verificado antes desta gravação: 2482d0a2faf935b650b36eedf16d035992ddf941
Commit: fix: alinha título e portfólio ao posicionamento da marca

BASE: main
BRANCH / ENV: main / GitHub Pages workflow
PR / MR / TASK: Nenhum PR ou issue aberta na última reconciliação
SPEC / ADR: SIGA HANDOFF v1

DONE:
- Redesign premium aplicado: base escura, metais quentes/champagne, componentes arredondados e hierarquia mais limpa.
- Hero reposicionado para oferta multidisciplinar: áudio, produção, estratégia e experiência.
- Seção de públicos: artistas e bandas; produtores e selos; empresas e marcas; casas de show e eventos.
- Interações: reveal com IntersectionObserver, stagger, progress de scroll, botão voltar ao topo, pointer lighting e resposta sutil do hero.
- Respeito a prefers-reduced-motion e ajustes para dispositivos touch.
- Logo oficial presente no cabeçalho e no hero; animação de rotação no hover.
- Automação antiga de feed do Instagram removida; manter somente links para o perfil.
- Título da página atualizado para “PRINCE' GUTT — Som, Produção e Soluções Digitais”.
- Referência textual ao álbum ZERO retirada do cartão de audição musical, preservando o registro sem expor o projeto do álbum.
- README descreve a estrutura real e o processo de publicação.
- Árvore verificada: CAVEMAN_HANDOFF.md, README.md, index.html, logo-site.webp.webp, script.js, styles.css.

VERIFY:
- Commit do redesign dcad154e633fabad77c83d315e8222c94eea5387: GitHub Actions run 46288962206 concluído com success; build, deploy e report-build-status concluídos.
- Ajuste editorial 2482d0a2faf935b650b36eedf16d035992ddf941: GitHub Actions run 46289460167 concluído com success; build, deploy e report-build-status concluídos.
- Uma única branch: main.
- Nenhum PR ou issue aberta.
- No HTML atual, não há ocorrência textual de “ÁLBUM ZERO” ou “WELCOME TO RJ”.
- Cartões do portfólio de eventos usam visuais CSS; fotografias reais não estão versionadas.
- A URL candidata https://princeguttreal.github.io/princeguttreal/ não pôde ser aberta pelo navegador disponível; URL pública e renderização visual não confirmadas.
- Metadado homepage do repositório ainda aponta para https://princeguttreal.vercel.app; isso é metadado antigo, não destino de publicação a utilizar.

GATES:
- Aguardar sucesso do workflow disparado pela gravação deste handoff.
- Confirmar o endereço público atual em Settings → Pages e testar a página publicada quando houver acesso verificável.
- Não declarar inspeção visual ou funcionamento público sem evidência.

BLOCKERS:
- URL pública configurada não confirmada pela API disponível.
- Metadado homepage do repositório ainda aponta para endereço Vercel antigo; não alterar sem ação administrativa segura.
- Fotos reais de eventos ainda não foram integradas.
- Validação visual em navegador continua pendente.

INVARIANTS:
- Trabalhar diretamente no GitHub.
- Preservar a marca PRINCE' GUTT e a navegação centralizada.
- Não reintroduzir feed automático do Instagram.
- Não inserir nem promover o projeto do álbum ZERO / WELCOME TO RJ no site.
- Não inventar fotos, títulos, datas, créditos ou resultados de deploy.
- Não declarar sucesso sem evidência.
- Não usar Vercel como destino de publicação do site.

NEXT:
1. Verificar o workflow disparado por esta gravação do handoff.
2. Confirmar o endereço público atual em Settings → Pages e validar a página publicada em navegador.
3. Integrar fotografias reais somente após identificar e validar cada arquivo.
4. Reavaliar alinhamento horizontal da logo no cabeçalho durante a inspeção visual; a regra atual centraliza o conteúdo da marca, mas o layout do header ainda usa distribuição flexível entre marca e navegação.
5. Reconciliar novamente antes de abrir nova unidade de trabalho.

VERIFY-FIRST:
Consultar HEAD, árvore, branches, PRs/issues e os últimos workflows no GitHub. O conteúdo deste handoff é hipótese até ser reconciliado com o estado remoto.
