# Sauce Demo — testes E2E com Playwright

Projeto de estudo com testes end-to-end automatizados para o e-commerce público [Sauce Demo](https://www.saucedemo.com/). Os cenários foram escritos em TypeScript com Playwright Test e complementam os casos manuais documentados no repositório [portfolio-qa-manual](https://github.com/lucasalves-dev594/portfolio-qa-manual).

## Tecnologias

- Playwright Test
- TypeScript
- Node.js e npm

## Como executar

Requisitos: Node.js e npm instalados.

```bash
npm ci
npx playwright install chromium
npm test
```

Para abrir o navegador durante a execução:

```bash
npm run test:headed
```

Para acompanhar os testes pela interface do Playwright:

```bash
npm run test:ui
```

Para abrir o relatório HTML gerado pela última execução:

```bash
npm run report
```

## Cenários automatizados

| Cenário | Validações principais |
| --- | --- |
| Login com sucesso | Autenticação com credenciais válidas e exibição da página de produtos. |
| Login com senha inválida | Exibição da mensagem de erro após tentativa de autenticação inválida. |
| Adicionar, conferir e remover produto | Contador do carrinho, presença da Sauce Labs Backpack e remoção antes do checkout. |

## Observações

- O Sauce Demo é um site público de demonstração; os testes usam a conta de demonstração exibida na própria página de login.
- Os seletores usam o atributo `data-test` disponibilizado pelo site.
- O relatório HTML e os resultados locais dos testes ficam fora do Git, conforme o `.gitignore`.
