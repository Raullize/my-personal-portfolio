# Ideias de portfólio interativo

Status: rascunho, não implementado
Atualizado: 2026-12-24

## Contexto

Durante a avaliação de novas interações para o portfólio, foram exploradas duas ideias em um preview standalone (`../coop-preview.html`, ainda não commitado). A ideia de menu foi aprovada como direção possível, mas o tema de RPG não é prioridade. A direção que mais interessa para o futuro é uma experiência de apresentação em slides, iniciada a partir da hero section.

## O que foi avaliado no preview

### 01 Co-op Mode

Seção com terminal estilizado do OpenCode, menu de missões (`PLAN`, `BUILD`, `REVIEW`, `SHIP`) e checkpoints de revisão humana.

- Guardada como referência de conteúdo e de interação.
- Pode virar uma seção sobre o fluxo de trabalho com OpenCode e IA.
- Não é prioridade no momento.

### 02 Pause Menu

Overlay de menu de pausa sobre a página, com navegação por teclado (`↑`, `↓`, `Enter`, `Esc`), atalho para seções, troca de idioma, opção de som e créditos.

- A ideia de menu foi aprovada.
- O tema de RPG pode ser reduzido; o menu funciona como navegação e não como piada visual.

## Direção preferida: hero com start e seções em slides

Ao abrir o portfólio, a hero section ocupa a tela e apresenta um convite para iniciar, como um botão de start ou um atalho de teclado (`Enter`, `Espaço` ou clique). Depois de iniciar, a navegação deixa de ser uma rolagem contínua e passa a avançar pelas seções uma por vez, como uma apresentação de slides.

Em vez de o usuário rolar a página inteira, cada seção ocupa a viewport e é trocada por transições controladas. A interação pode usar:

- setas do teclado, `Enter`, `Espaço` e clique;
- swipe no mobile;
- indicador lateral de progresso e nome da seção atual;
- menu de pausa (`Esc`) com acesso rápido às seções, idioma e créditos;
- transições suaves entre seções, respeitando `prefers-reduced-motion`.

### Fluxo sugerido

1. Hero section em tela cheia com o título, o cargo e o CTA de início.
2. Usuário clica em iniciar, pressiona `Enter`/`Espaço` ou toca na tela.
3. A experiência entra no primeiro slide e percorre a ordem: Sobre, Experiência, Formação, Projetos e Contato.
4. O avanço e o retrocesso acontecem por teclado, botões, clique ou swipe, com transições entre slides.
5. Um indicador mostra a posição atual e permite pular para qualquer seção.
6. O menu de pausa pode reunir atalhos de navegação, idioma e créditos.

## Decisões em aberto

- O modo slides substitui a rolagem normal ou é um modo opcional de apresentação?
- Links diretos por hash (`#sobre`, `#experiencia`, etc.) precisam continuar funcionando?
- Como lidar com seções mais longas em telas pequenas: permitir rolagem interna, reduzir conteúdo ou quebrar em mais slides?
- O que acontece ao recarregar a página no meio da apresentação: voltar ao início ou retomar o slide atual?
- O menu de pausa faz parte do modo slides ou continua sendo uma camada independente?
- Como manter SEO e acessibilidade com todas as seções renderizadas no DOM, mas apenas uma visível por vez?

## Notas técnicas para uma futura implementação

- A página atual renderiza as seções em sequência em `src/app/page.jsx`; o modo slides exige um controle de estado no cliente para saber qual seção está ativa.
- As seções devem continuar no DOM para SEO, leitores de tela e carregamento direto; a troca de slide controla visibilidade, foco e transição.
- É possível reaproveitar `framer-motion` (já instalado), `FadeIn`, `DecryptedText`, `StarBorder`, `SpotlightCard` e o `LoadingScreen` de logs do Docker.
- O botão de start pode usar o visual de `StarBorder`, com o gradiente azul/ciano e tipografia monoespaçada.
- Textos novos precisam entrar em `src/i18n/pt.json` e `src/i18n/en.json`.
- Manter o padrão do projeto: Tailwind + estilos inline, sem arquivos CSS por componente.
- Testar teclado, foco visível, mobile, swipe, `prefers-reduced-motion` e ausência de rolagem involuntária.
- O preview em `../coop-preview.html` serve como referência visual do menu e do terminal, não como implementação final.

## Arquivos relacionados

- `../coop-preview.html` — preview standalone das ideias 01 e 02.
- `../src/components/Header.jsx` — hero section atual.
- `../src/components/About.jsx` — seção Sobre e Logo Loop de tecnologias.
- `../src/app/page.jsx` — ordem atual das seções.
