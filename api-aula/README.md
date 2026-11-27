# Mural — projeto full stack

Projeto de mural de publicações com backend Express + Prisma + JWT e frontend React + TypeScript + Vite.

## Como executar

### 1. Backend

Em um terminal:

```bash
cd backend
npm install
```

Configure o arquivo `.env` com a variável `JWT_SECRET` e as configurações de banco exigidas pelo Prisma do projeto. Depois, execute:

```bash
npx prisma generate
npx prisma db push
npm run dev
```

O backend fica disponível em `http://localhost:3000`.

### 2. Frontend

Em outro terminal:

```bash
cd frontend
npm install
npm run dev
```

Abra o endereço local informado pelo Vite. Durante o desenvolvimento, as chamadas `/api` são encaminhadas pelo proxy do Vite para `http://localhost:3000`.

Para apontar o frontend para outra API, crie `frontend/.env` com:

```env
VITE_API_URL=https://seu-servidor.com
```

## Funcionalidades

- Feed público com publicações e autores.
- Cadastro e login com autenticação JWT.
- Sessão persistida no `localStorage`.
- Área autenticada de minhas publicações.
- Criar, editar, publicar/despublicar e excluir posts.
- Interface responsiva com identidade visual em tons de azul e roxo.

O frontend utiliza os endpoints já existentes no backend: `/register`, `/login`, `/posts/all`, `/posts` e `/posts/:id`.
