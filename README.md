# Sauce Demo: testes E2E com Playwright

Testes automatizados do e-commerce de demonstração [Sauce Demo](https://www.saucedemo.com/),
escritos em TypeScript com Playwright. Automatizam casos de teste que também documentei
manualmente no repositório `portfolio-qa-manual`.

## Tecnologias
- Playwright
- TypeScript
- Node.js

## Como rodar
```bash
npm install
npx playwright install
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

## Próximos casos
- Login com usuário bloqueado (mensagem de erro)
- Adicionar produto ao carrinho
- Checkout completo

## Observações
- O Sauce Demo é um site público de demonstração. As credenciais usadas nos testes são as divulgadas na própria página de login.
- Os seletores usam o atributo `data-test`, que o site disponibiliza para automação.
