# Portfólio Profissional — Jaibson Matias
[![Quality](https://github.com/JaibsonMatias/Portifolio/actions/workflows/quality.yml/badge.svg)](https://github.com/JaibsonMatias/Portifolio/actions/workflows/quality.yml)

[![Site online](https://img.shields.io/badge/site-online-00C7B7?style=flat-square&logo=netlify&logoColor=white)](https://jaibsonmat.netlify.app/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/HTML)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)

Portfólio profissional desenvolvido para apresentar minha trajetória, experiência, competências e projetos.

> **Acesse a versão publicada:** [jaibsonmat.netlify.app](https://jaibsonmat.netlify.app/)

## Demonstração local

O projeto é uma aplicação estática, sem etapa de compilação. Para executar:

1. Clone o repositório.
2. Abra o arquivo `index.html` no navegador; ou
3. inicie um servidor local na raiz do projeto:

```bash
python3 -m http.server 8000
```

Depois acesse `http://localhost:8000`.

## Tecnologias

- HTML5 semântico;
- CSS3 com layout responsivo;
- JavaScript para o menu mobile e comportamento da navegação;
- Boxicons e Google Fonts.

## Estrutura

```text
.
├── index.html          # Página inicial e navegação
├── index.js            # Interações da página inicial
├── style.css           # Estilos da tela inicial
└── portifolio/
    ├── index.html      # Página principal do portfólio
    ├── contato.html    # Página de contato
    ├── css/            # Folhas de estilo organizadas por componente
    ├── scripts/        # Scripts da interface
    └── assets/          # Imagens, ícones e recursos visuais
```

## Acessibilidade e responsividade

A navegação da página inicial usa um landmark `nav` com rótulo acessível, links identificáveis por leitores de tela, indicador visual decorativo oculto da árvore de acessibilidade e foco visível para teclado. O JavaScript posiciona o indicador a partir da largura real dos itens e recalcula sua posição quando a janela muda de tamanho. O CSS adapta espaçamentos e tamanhos para telas pequenas e respeita `prefers-reduced-motion`.

## Melhorias planejadas

- manter a demonstração online atualizada;
- manter os projetos selecionados sincronizados com os repositórios e demonstrações publicados;
- revisar periodicamente os links profissionais e os canais de contato;
- revisar acessibilidade, SEO e desempenho;
- adicionar screenshots e uma seção de projetos com tecnologias e resultados.

## Autor

[Jaibson Bezerra Matias](https://github.com/JaibsonMatias)

## Contribuição

Consulte [`CONTRIBUTING.md`](CONTRIBUTING.md) para o padrão de commits e orientações de contribuição.
