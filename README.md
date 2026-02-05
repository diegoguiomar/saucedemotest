# 🧪 Projeto de Testes Automatizados — Saucedemo com Cypress

Este repositório contém testes automatizados end-to-end desenvolvidos com **Cypress** para a aplicação **Saucedemo**, um e-commerce fictício criado pela **Sauce Labs**, amplamente utilizado para fins educacionais e prática de automação.

O projeto segue boas práticas de organização, separando responsabilidades entre testes, páginas, comandos customizados e utilitários.

---

## 📌 Tecnologias Utilizadas

- Node.js
- Cypress
- JavaScript
- Page Object Model (POM)

---

## 📁 Estrutura do Projeto

```text
cypress/
│
├── e2e/
│   ├── cart.cy.js
│   ├── home.cy.js
│   └── login.cy.js
│
├── fixtures/
│   (dados mockados, quando necessário)
│
├── pages/
│   ├── homePage.js
│   └── loginPage.js
│
├── support/
│   ├── commands.js
│   ├── constants.js
│   ├── e2e.js
│   └── utils.js
````

### 🔹 e2e

Contém os arquivos de testes automatizados:

* `login.cy.js` — cenários de autenticação
* `home.cy.js` — validações da página inicial
* `cart.cy.js` — testes relacionados ao carrinho

---

### 🔹 pages

Implementação do padrão **Page Object Model**, centralizando seletores e ações:

* `loginPage.js`
* `homePage.js`

Isso facilita manutenção e reutilização de código.

---

### 🔹 support

Arquivos de apoio global:

* `commands.js` — comandos customizados do Cypress
* `constants.js` — constantes do projeto (URLs, usuários, etc.)
* `utils.js` — funções utilitárias
* `e2e.js` — configurações globais carregadas antes dos testes

---

### 🔹 fixtures

Utilizado para armazenar massas de dados mockadas em formato JSON (quando aplicável).

---

## ▶️ Pré-requisitos

Antes de executar o projeto, certifique-se de ter instalado:

* Node.js (versão recomendada LTS)
* npm ou yarn

---

## 📦 Instalação

Clone o repositório e instale as dependências:

```bash
npm install
```

ou

```bash
yarn install
```

---

## 🚀 Executando os Testes

### Abrir Cypress em modo interativo

```bash
npm run cy:open
```

Esse comando abre o Cypress Test Runner com resolução fixa:

* Width: 1440
* Height: 900

---

### Executar testes em modo headless

```bash
npm run cy:run
```

Ideal para pipelines de CI/CD.

---

## 🧩 Scripts Disponíveis

```json
"scripts": {
  "cy:open": "npx cypress open --config viewportWidth=1440,viewportHeight=900",
  "cy:run": "npx cypress run"
}
```

---

## ✅ Boas Práticas Aplicadas

* Page Object Model (POM)
* Comandos customizados
* Separação por responsabilidades
* Reutilização de código
* Estrutura escalável
* Viewport padronizado
* Utilização de constantes globais

---

## 🧪 Aplicação Testada

**Saucedemo**

Plataforma fictícia de e-commerce desenvolvida pela Sauce Labs, utilizada para treinamento e prática de automação de testes.

---

## 📈 Próximas Evoluções (sugestões)

* Integração com CI (GitHub Actions)
* Relatórios com Mochawesome ou Allure
* Testes de API
* Execução paralela
* Massa de dados dinâmica
* Variáveis de ambiente

---

## 👨‍💻 Autor

Diego Guiomar Felgueiras
QA / Automação de Testes

---