# Drizzle ORM Setup - Next.js + Neon PostgreSQL

Este projeto está configurado com Drizzle ORM para conectar a um banco PostgreSQL hospedado no Neon.

## Estrutura de Arquivos

```
nextjs-app/
├── src/
│   ├── db/
│   │   ├── schema.ts      # Definições das tabelas
│   │   └── index.ts       # Configuração da conexão
│   └── test-db.ts         # Exemplo de uso
├── drizzle/               # Migrações SQL (geradas automaticamente)
├── .env                   # Variáveis de ambiente
└── drizzle.config.ts      # Configuração do Drizzle Kit
```

## Como Usar

### 1. Importar a Conexão do Banco

```typescript
import { db } from '@/db';
import { usersTable } from '@/db/schema';
import { eq } from 'drizzle-orm';
```

### 2. Operações CRUD

#### Criar
```typescript
const user = {
  name: 'João Silva',
  age: 30,
  email: 'joao@example.com',
};

await db.insert(usersTable).values(user);
```

#### Ler
```typescript
// Todos os usuários
const users = await db.select().from(usersTable);

// Usuário específico
const user = await db
  .select()
  .from(usersTable)
  .where(eq(usersTable.email, 'joao@example.com'));
```

#### Atualizar
```typescript
await db
  .update(usersTable)
  .set({ age: 31 })
  .where(eq(usersTable.email, 'joao@example.com'));
```

#### Deletar
```typescript
await db
  .delete(usersTable)
  .where(eq(usersTable.email, 'joao@example.com'));
```

## Comandos Úteis

### Aplicar mudanças no schema (push)
```bash
npx drizzle-kit push
```

### Gerar migrações
```bash
npx drizzle-kit generate
```

### Aplicar migrações
```bash
npx drizzle-kit migrate
```

### Visualizar o banco no Drizzle Studio
```bash
npx drizzle-kit studio
```

### Testar a conexão
```bash
npx tsx src/test-db.ts
```

## Configuração do Ambiente

Certifique-se de que o arquivo `.env` contenha a variável `DATABASE_URL` com sua connection string do Neon.

## Documentação Oficial

- [Drizzle ORM](https://orm.drizzle.team/)
- [Drizzle + Neon Guide](https://orm.drizzle.team/docs/get-started-neon)
- [Neon Documentation](https://neon.tech/docs)
