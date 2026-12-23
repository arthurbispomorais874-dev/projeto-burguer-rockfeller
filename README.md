# Burger Rockfeller

Aplicação web de vitrine para um cardápio de hambúrgueres. O projeto apresenta os produtos e permite explorar o menu usando operações comuns de JavaScript: `forEach`, `map`, `reduce` e `filter`.

## Veja o Projeto Online

![Link-do-Projeto](https://projeto-burguer-rockfeller-pyhp.vercel.app/)

## Visão geral

A página exibe seis opções de hambúrguer com imagem, nome e preço em reais. Os controles permitem:

- **Mostrar tudo:** exibe o cardápio completo.
- **Mapear:** aplica 10% de desconto aos preços e mostra os valores promocionais.
- **Somar tudo:** calcula e apresenta o valor total dos produtos do cardápio.
- **Filtrar:** exibe apenas as opções veganas.

## Tecnologias

- HTML5
- CSS3
- JavaScript (ES6+)
- `Intl.NumberFormat` para formatação de preços em BRL

Não há dependências externas nem etapa de compilação.

## Como executar

1. Clone ou baixe este repositório.
2. Abra a pasta do projeto em um servidor HTTP local, como a extensão **Live Server** do VS Code.
3. Acesse a página servida na raiz do projeto (por exemplo, `http://127.0.0.1:5500/web/`).

> Os caminhos dos arquivos HTML, CSS, JavaScript e imagens começam na raiz (`/web/...` e `/assets/...`). Por isso, sirva o projeto a partir da pasta raiz do repositório. Abrir `web/index.html` diretamente como arquivo pode impedir o carregamento dos recursos.

## Estrutura do projeto

```text
├── assets/                 # Imagens dos produtos e captura da página
└── web/
    ├── index.html          # Estrutura da página
    ├── products.js         # Dados do cardápio
    ├── script.js           # Renderização e ações dos botões
    └── style.css           # Estilos e layout
```

## Uma amostra do projeto

![Imagem-doProjeto](/assets/screenshoot-da-página.png)

## Como funciona

O catálogo fica definido em `web/products.js` como um array de objetos. Cada produto contém `name`, `price`, `vegan` e `src`. O arquivo `web/script.js` usa esses dados para montar a lista na página e implementar as quatro ações:

- `forEach` percorre os produtos para renderizar o cardápio;
- `map` cria uma lista com preços reduzidos em 10%;
- `reduce` soma os preços originais;
- `filter` seleciona os produtos marcados como veganos.

## Personalização

Para adicionar ou alterar itens, edite o array `menuOptions` em `web/products.js`. As imagens devem ficar em `assets/`, e o campo `src` deve apontar para o caminho correspondente a partir da raiz do projeto.

## Estado do projeto

Projeto de estudo de manipulação de arrays em JavaScript, com uma interface simples para visualizar os resultados no navegador.
