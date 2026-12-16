# Task Manager Frontend

Interface web moderna em **Next.js 16** + **React 19** + **Tailwind CSS v4** para gerenciamento de tarefas, integrada à [`task-manager-api`](https://github.com/developer-alx/task-manager-api).

## Funcionalidades

* **Autenticação JWT com Renovação Automática:** Login seguro com `accessToken` e `refreshToken` — o client (`src/api/client.ts`) intercepta respostas `401`, renova o token em `/refresh-token` e refaz a requisição de forma transparente.
* **Rotas Protegidas:** Controle de acesso via `ProtectedRoute` e cookie de sessão.
* **Dashboard de Tarefas Completo (CRUD):**
  * Cards de métricas em tempo real (**Total**, **Pendentes**, **Em progresso**, **Concluídas**).
  * Criação de tarefas com título e descrição.
  * Filtros rápidos por status.
  * Atualização direta de status (`pending`, `in_progress`, `completed`) e exclusão.

## Stack Tecnológica

* **Framework:** Next.js 16 (App Router + Turbopack)
* **UI & Estilização:** React 19, TypeScript, Tailwind CSS v4, Radix UI / shadcn e Motion
* **Integração:** Fetch API customizada com interceptor de Refresh Token

## Como Executar Localmente

### 1. Instalar dependências e configurar ambiente
```bash
npm install
cp .env.example .env.local
```
Ajuste `NEXT_PUBLIC_API_URL` no `.env.local` se sua API não estiver em `http://localhost:3333`.

### 2. Executar em desenvolvimento ou produção
```bash
# Desenvolvimento
npm run dev

# Build e start de produção
npm run build
npm run start
```
