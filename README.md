# Flash Flow 2.0

Aplicação full-stack para criação, organização e revisão de flashcards por categoria.
<img width="1327" height="787" alt="Captura de Tela 2026-12-19 às 15 17 33" src="https://github.com/user-attachments/assets/056911c4-c1ac-461a-8b4a-b52958211788" />

## Funcionalidades

- Criar flashcards com pergunta, resposta e categoria
- Listar todos os flashcards cadastrados
- Filtrar flashcards por categoria
- Virar o card para revelar ou ocultar a resposta
- Editar flashcards existentes
- Excluir flashcards com confirmação

## Tecnologias

**Back-end (`/server`)**
- Node.js + Express
- TypeScript + tsx
- Better-SQLite3 (banco de dados SQLite)
- Zod (validação de dados)
- CORS & dotenv

**Front-end (`/web`)**
- React + TypeScript
- Vite
- Fetch API

## Estrutura do projeto

```text
flash-flow-2.0/
├── server/   # API RESTful com Express e SQLite
└── web/      # Interface em React + TypeScript + Vite
