# React CRUD Practice

Este projeto foi criado como prática de React para reproduzir, em outra stack, o desafio de CRUD de usuários que eu já havia desenvolvido em Angular.

A ideia aqui foi exercitar organização de código, separação de responsabilidades, formulários com validação, paginação, ordenação, persistência mockada e testes. Mantive o backend simulado com `localStorage` para focar no comportamento da interface e nos fluxos da aplicação.

## Tecnologias

- React
- TypeScript
- Vite
- Vitest
- Testing Library

## Como rodar

```bash
npm install
npm run dev
```

## Como validar

```bash
npm run build
npm test
```

## Estrutura

- `src/components`: componentes visuais reutilizáveis
- `src/data`: massa inicial de usuários
- `src/features/users/hooks`: hook que organiza o fluxo da tela
- `src/hooks`: hooks de dados e debounce
- `src/services`: camada mockada de dados com persistência em `localStorage`
- `src/utils`: máscaras e validações

## Decisões técnicas

- A listagem usa busca com debounce, ordenação e paginação.
- O número de linhas por página é ajustado conforme a altura disponível da tela.
- O CRUD foi mantido em memória com persistência no `localStorage` para simular uma API simples.
- Os testes cobrem utilitários, service, paginação, sidebar, modal e parte da orquestração da tela.

## Próximos passos

- ampliar os testes da tela completa
- extrair melhor alguns comportamentos visuais se a aplicação crescer
- trocar a camada mockada por uma API real ou por uma solução de cache remoto, como React Query
