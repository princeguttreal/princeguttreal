# CAVEMAN HANDOFF v1

APP: PRINCE' GUTT
WORKSTREAM: Site institucional / portfólio profissional
STATE: Deploy anterior concluído; documentação atualizada nesta fronteira
MODE: WATCH (aguardar publicação deste handoff)
CANONICAL SOURCE: GitHub — princeguttreal/princeguttreal

CURRENT VERSION / HEAD:
Antes deste handoff: 0e9d8974123fe2d2dc91727ea0a70d0f14922882
O HEAD exato após a gravação deste arquivo deve ser lido novamente no GitHub.

BASE: main
BRANCH / ENV: main / workflow GitHub Pages
PR / MR / TASK: Nenhum aberto na última reconciliação
SPEC / ADR: SIGA HANDOFF v1

DONE:
- Logo oficial presente no cabeçalho e no hero.
- Identidade visual e animações aplicadas.
- Automação antiga de feed do Instagram removida (workflow, script, setup e JSON).
- Nenhum feed automático deve ser reintroduzido; manter somente links para o Instagram.
- README revisado para refletir a estrutura real do repositório.
- Árvore observada antes desta gravação: README.md, index.html, logo-site.webp.webp, script.js, styles.css.

VERIFY:
- Deploy anterior do commit 0e9d8974123fe2d2dc91727ea0a70d0f14922882: GitHub Actions concluído com success.
- Nenhuma branch além de main.
- Nenhum PR ou issue aberta.
- Os cartões do portfólio de eventos usam visuais CSS; fotos reais não estão no repositório.
- Tentativa de abrir a URL pública pelo navegador disponível falhou; renderização visual não confirmada.

GATES:
- Aguardar sucesso do workflow disparado pela gravação deste handoff.
- Confirmar URL e renderização do GitHub Pages em execução futura.

BLOCKERS:
- URL pública configurada não confirmada pela API disponível.
- Metadado homepage do repositório ainda aponta para um endereço Vercel antigo.
- Fotos reais de eventos ainda não foram integradas.
- A validação visual do site publicado continua pendente.

INVARIANTS:
- Trabalhar diretamente no GitHub.
- Preservar a marca PRINCE' GUTT e o menu centralizado.
- Não reintroduzir feed automático do Instagram.
- Não inserir o álbum ZERO no site.
- Não inventar fotos, títulos, datas, créditos ou resultados de deploy.
- Não declarar sucesso sem evidência.

NEXT:
1. Verificar o workflow disparado por esta gravação.
2. Confirmar o endereço público atual em Settings → Pages e testar a página publicada.
3. Resolver o metadado homepage antigo quando houver acesso seguro à configuração do repositório.
4. Integrar fotografias reais somente após identificar e validar cada arquivo.
5. Reconciliar novamente antes de abrir nova unidade de trabalho.

VERIFY-FIRST:
Consultar HEAD, árvore, branches, PRs/issues e os últimos workflows no GitHub. O conteúdo deste handoff é hipótese até ser reconciliado com o estado remoto.
