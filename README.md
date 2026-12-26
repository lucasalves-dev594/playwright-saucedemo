# Sauce Demo: testes E2E com Playwright

Testes automatizados do e-commerce de demonstração [Sauce Demo](https://www.saucedemo.com/),
escritos em TypeScript com Playwright. Automatizam casos de teste que também documentei
manualmente no repositório [`portfolio-qa-manual`](https://github.com/lucasalves-dev594/portfolio-qa-manual).

## Tecnologias

- Playwright
- TypeScript
- Node.js

## Como rodar

```bash
npm install
npx playwright install chromium
npx playwright test
```

Modo visual (útil para acompanhar cada passo):

```bash
npx playwright test --ui
```

Relatório HTML da última execução:

```bash
npx playwright show-report
```

## Casos automatizados

| Teste | O que verifica |
|---|---|
| Login com sucesso | Com usuário e senha válidos, o usuário chega ao inventário e vê o título "Products" |
| Login com senha inválida | A mensagem de erro de credenciais que não conferem é exibida |
| Login com usuário bloqueado | A mensagem de usuário bloqueado é exibida |
| Adicionar produto ao carrinho | O produto aparece no carrinho e o contador mostra 1 |
| Remover produto do carrinho | O produto some do carrinho e o contador desaparece |

## Próximos casos

- Checkout completo (dados do comprador, resumo e confirmação do pedido)
- Ordenação de produtos por preço e nome

## Observações

- O Sauce Demo é um site público de demonstração. As credenciais usadas nos testes são as divulgadas na própria página de login.
- Os seletores usam o atributo `data-test`, que o site disponibiliza para automação.
