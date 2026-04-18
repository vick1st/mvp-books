# Readly Books 📚

Bem-vindo ao repositório da **Readly Books**, uma livraria online estilizada como um blog ("backend-less") construída inteiramente com [Nuxt 3](https://nuxt.com/) e [@nuxt/content](https://content.nuxt.com/). 

## Sobre o Projeto
Este projeto foi desenhado para ser uma vitrine de livros extremamente rápida, elegante e de fácil manutenção, sem a necessidade de um servidor de banco de dados complexo (como PostgreSQL ou MongoDB). 

Sua arquitetura utiliza arquivos estáticos: tudo o que você precisa fazer para gerenciar o seu catálogo é interagir com arquivos em formato **Markdown** (`.md`). O sistema compila o conteúdo para HTML reativo em Server-Side Rendering (SSR), cria a navegação de forma orgânica e conecta os seus visitantes diretamente aos **links de Afiliados da Amazon**.

### Principais Funcionalidades
- ⚡ **Arquitetura Baseada em Arquivos (File-based)**: Nuxt Content v3 cuida da fonte de dados de maneira inteligente e veloz.
- 🎨 **Estilo Premium Sólido**: Design inteiramente criado em Vanilla CSS gerando um modo escuro (Dark Mode) nativo moderno, contando com interações em Glassmorphism e botões responsivos.
- 🚀 **Busca Ativa e Organização**: Filtre os livros na tela inicial dinamicamente por texto livre ou navegue pelos menus curados de Categoria.
- 💰 **Pronto para Afiliados**: Botões de Compra (CTA) em destaque desenhados para extrair o valor `amazon_link` da ficha do livro e direcionar os clientes instantaneamente.

---

## Como Funciona a Gestão de Livros

Nenhum painel administrativo externo é necessário. A biblioteca completa de produtos da livraria reside magicamente dentro do diretório `/content/books/` na pasta raiz.

### Como adicionar ou editar um livro:

1. Crie ou duplique um arquivo markdown na pasta (Exemplo: `content/books/nome-do-livro.md`).
2. Adicione os meta-dados vitais obrigatoriamente no início do documento, delimitados por `---` (esse bloco se chama "Frontmatter"):

```yaml
---
title: "O Hobbit"
subtitle: "Lá e de Volta Outra Vez"
category: "Ficção"
price: "R$ 49,90"
cover_image: "https://capa-do-livro.jpg"
amazon_link: "https://amazon.com.br/dp/XXX"
featured: true
benefits:
  - "Conto épico introdutório magistral"
  - "Edição de colecionador"
  - "Mais de 100 milhões de cópias vendidas"
reviews:
  rating: 5
  quote: "Talvez a maior aventura literária já criada."
---
```

3. Logo abaixo dos últimos 3 traços (`---`), qualquer texto que você digitar (pode usar listas, negrito, links e hierarquias de título no padrão Markdown) se tornará o corpo de conteúdo principal, aparecendo na página do produto debaixo da seção **"O que você vai aprender:"** ou de capítulos e sinopses.

---

## Inicializando em Ambiente Próprio

Para clonar e testar, instale as dependências via repositório de pacotes original:
```bash
npm install
```

Inicie o servidor localmente para testar de imediato as interações:
```bash
npm run dev
```

Por fim, será liberada a porta pelo Nuxt (exemplo principal: [http://localhost:3000](http://localhost:3000)).
