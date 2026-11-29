# CAVEMAN HANDOFF v1

APP: PRINCE' GUTT
WORKSTREAM: Site institucional / portfólio profissional
STATE: Camada 3D ampliada; publicação pendente de confirmação do workflow mais recente
MODE: WATCH
CANONICAL SOURCE: GitHub — princeguttreal/princeguttreal

CURRENT VERSION / HEAD BEFORE THIS HANDOFF COMMIT:
1a5d036a17f5dfc324a7aafc2a67619346264b35
CSS commit: 24ec7c5ecc4060f71f89bd30598fe431df30d223
JS commit: 1a5d036a17f5dfc324a7aafc2a67619346264b35
Base: main
PRs abertos: nenhum na última reconciliação
Branches: somente main na última reconciliação

DONE:
- Identidade premium escura com cobre/dourado preservada.
- Hero mantém composição de esfera/logomarca e campo de partículas em canvas; sem dependência externa.
- Briefing de contato prepara mensagem de WhatsApp a partir do serviço e contexto escolhidos; nada é enviado automaticamente.
- Cards de portfólio e áreas correlatas têm inclinação 3D, profundidade e iluminação responsiva ao ponteiro.
- Serviços agora também respondem ao ponteiro com inclinação 3D mais sutil, iluminação localizada e acento lateral; efeitos desativados em touch e reduced-motion.
- Navegação centralizada e conteúdo comercial/portfólio preservados.
- Não há referência ao álbum ZERO / WELCOME TO RJ no conteúdo do site.

VERIFY:
- Workflow 46302875341 para HEAD 4cecd2f9c19d1bb74409558b2ca582e83c38e075 concluído com success em build, report-build-status e deploy.
- Camada 3D dos serviços adicionada depois desse deploy: CSS 24ec7c5ecc4060f71f89bd30598fe431df30d223 e JS 1a5d036a17f5dfc324a7aafc2a67619346264b35.
- Deploy da camada 3D dos serviços ainda precisa ser confirmado após o commit deste handoff.
- Validação visual real em navegador continua pendente; não declarar inspeção visual.
- URL Pages candidata: https://princeguttreal.github.io/princeguttreal/; disponibilidade pública não foi confirmada nesta reconciliação.
- Repo metadata homepage ainda pode conter URL antiga; não usar Vercel como destino.

INVARIANTS:
- Trabalhar diretamente no GitHub, branch main.
- Preservar PRINCE' GUTT, paleta, navegação centralizada e conteúdo comercial.
- Não reintroduzir feed automático do Instagram.
- Não inserir nem promover ÁLBUM ZERO / WELCOME TO RJ.
- Não inventar fotos, créditos, datas, resultados ou validação visual.
- Não usar Vercel como destino de publicação.

NEXT:
1. Verificar o workflow mais recente e confirmar build + deploy.
2. Fazer inspeção visual em navegador quando houver meio verificável.
3. Refinar o hero 3D e avaliar performance/responsividade com evidência, sem adicionar bibliotecas pesadas sem necessidade.

VERIFY-FIRST:
Antes de nova alteração, consultar HEAD, branches, PRs/issues e workflows. Estado remoto > handoff > memória > conversa.
