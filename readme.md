# 📋 Grello - Sistema Completo de Gerenciamento de Tarefas

O Grello é uma aplicação Full Stack de gerenciamento de tarefas simples, projetada para demonstrar a arquitetura moderna e a comunicação entre Node.js (API) e Angular (Frontend).

## 🚀 Tecnologias Utilizadas

Este projeto é construído em duas partes distintas (API e Frontend):

### Back-end (grello/api)

| Tecnologia | Descrição |
| :--- | :--- |
| **Node.js** | Ambiente de execução JavaScript. |
| **Express** | Framework web para construir a API REST. |
| **MongoDB / Mongoose** | Banco de dados NoSQL e ODM para modelagem. |
| **JWT** | JSON Web Tokens para autenticação sem estado. |
| **bcrypt** | Hashing de senhas. |
| **Morgan** | Middleware de logging para monitoramento de requisições. |

### Front-end (grello/frontend)

| Tecnologia | Descrição |
| :--- | :--- |
| **Angular** | Framework moderno com Componentes Standalone. |
| **TypeScript** | Linguagem principal do desenvolvimento Front-end. |
| **Bootstrap 5** | Framework de CSS para design responsivo. |
| **Bootstrap Icons** | Conjunto de ícones para UX. |
| **RxJS / Observables** | Para comunicação assíncrona com a API. |

## ✨ Funcionalidades Principais

* **Autenticação JWT:** Registro e Login de usuários.
* **Gerenciamento de Estado:** Tokens e dados do usuário persistidos no localStorage.
* **CRUD de Tarefas:** Criar, Ler, Atualizar (marcar como completa) e Deletar.
* **Datas de Vencimento:** Suporte a *Due Dates* com indicadores visuais de atraso.
* **Filtros:** Filtra tarefas por `Pendentes`, `Completas` e `Todas`.
* **Guards de Rota:** Proteção de rotas com `AuthGuard` e `PublicGuard`.

## ⚙️ Como Rodar o Projeto Localmente

### 1. Pré-requisitos

Certifique-se de ter instalado:
* Node.js (v18+)
* MongoDB (instância local ou cluster na nuvem como Atlas)
* Git

### 2. Configuração da API (Back-end)

1.  Navegue até a pasta `grello/api`.
2.  Instale as dependências: `npm install`
3.  Crie um arquivo `.env` (copiando as variáveis do `config.example`).
4.  Substitua `MONGO_URI` e `JWT_SECRET` com seus valores.
5.  Inicie a API: `npm run dev` (O servidor deve iniciar na porta 5000)

### 3. Configuração do Frontend

1.  Navegue até a pasta `grello/frontend`.
2.  Instale as dependências: `npm install`
3.  Inicie o servidor Angular: `ng serve -o`

A aplicação será aberta no seu navegador (geralmente em `http://localhost:4200`).
