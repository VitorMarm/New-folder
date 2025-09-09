import 'dotenv/config';
import { db } from './db';
import { eq } from 'drizzle-orm';
import { usersTable } from './db/schema';

async function main() {
  console.log('Iniciando teste do banco de dados...');

  // Criar um novo usuário
  const user: typeof usersTable.$inferInsert = {
    name: 'João Silva',
    age: 30,
    email: 'joao@example.com',
  };

  await db.insert(usersTable).values(user);
  console.log('Novo usuário criado!');

  // Buscar todos os usuários
  const users = await db.select().from(usersTable);
  console.log('Usuários no banco de dados:', users);

  // Atualizar a idade do usuário
  await db
    .update(usersTable)
    .set({
      age: 31,
    })
    .where(eq(usersTable.email, user.email));
  console.log('Informações do usuário atualizadas!');

  // Buscar o usuário atualizado
  const updatedUsers = await db.select().from(usersTable).where(eq(usersTable.email, user.email));
  console.log('Usuário atualizado:', updatedUsers);

  // Excluir o usuário
  await db.delete(usersTable).where(eq(usersTable.email, user.email));
  console.log('Usuário excluído!');
}

main().catch(console.error);
