![Playwright](https://img.shields.io/badge/tests-playwright-blue)

# James To Do List Playwright Test Automation

Este projeto demonstra a automação de testes end-to-end (E2E) e validações de estado utilizando Playwright, com foco em confiabilidade, organização e boas práticas de engenharia de testes.

O objetivo é validar tanto o comportamento da interface quanto a persistência de dados no navegador (localStorage), garantindo consistência entre UI e estado da aplicação.

---

## Tecnologias Utilizadas

* Playwright
* TypeScript
* Node.js
* Page Object Model (POM)
* GitHub Actions (CI)

---

## Cobertura de Testes

### UI (E2E)

#### Cenários Positivos

* Criação de tarefas
* Marcação de tarefas como concluídas
* Exclusão de tarefas

#### Cenários Negativos

* Prevenção de criação de tarefas vazias
* Validação de comportamento com input inválido

---

### Storage (Estado da Aplicação)

* Persistência de tarefas no `localStorage`
* Validação de estrutura dos dados armazenados
* Marcação de tarefas como concluídas diretamente no storage
* Sincronização entre estado da UI e storage

---

## Abordagem de Teste

Os testes foram desenvolvidos com foco em escalabilidade e manutenção:

* **Page Object Model (POM)**
  Centralização de seletores e ações para reduzir duplicação e facilitar manutenção.

* **Separação de Responsabilidades**
  Testes divididos entre:

  * UI (comportamento do usuário)
  * Storage (estado interno da aplicação)

* **Testes Determinísticos**
  Evitando flakiness com controle adequado de timing e estado.

* **Boas Práticas de QA**
  Cobertura de cenários positivos e negativos, com foco em regras de negócio.

---

## Estrutura do Projeto

```bash
.
├── pages/
│   └── todoPage.ts              
│
├── tests/
│   ├── e2e/
│   │   └── ui.spec.ts           
│   │
│   └── storage/
│       └── storage.spec.ts      
│
├── utils/
│   └── localstorage.ts          
│
├── playwright.config.ts         
├── package.json
└── README.md
```

---

## Como Executar

### Instalar dependências

```bash
npm install
```

### Rodar os testes

```bash
npx playwright test
```

### Rodar com UI interativa

```bash
npx playwright test --ui
```

### Visualizar relatório

```bash
npx playwright show-report
```

---

## Relatórios

O Playwright gera automaticamente um relatório HTML contendo:

* Execução por navegador (Chromium, Firefox, WebKit)
* Screenshots em caso de falha
* Traces para debug
* Tempo de execução detalhado

---

## Integração Contínua

O projeto pode ser integrado com GitHub Actions para execução automática dos testes em cada push ou pull request, garantindo qualidade contínua.

---

## Autor

Gustavo Aquino

---
