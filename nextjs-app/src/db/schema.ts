import { integer, pgTable, varchar, text, timestamp, boolean, uuid } from "drizzle-orm/pg-core";

// Planos de hábitos - cada usuário pode ter múltiplos planos
export const habitPlansTable = pgTable("habit_plans", {
  id: uuid().primaryKey().defaultRandom(),
  userId: varchar({ length: 255 }).notNull(), // ID do usuário do Clerk
  title: varchar({ length: 255 }).notNull(),
  description: text(),
  isActive: boolean().default(true).notNull(),
  createdAt: timestamp().defaultNow().notNull(),
  updatedAt: timestamp().defaultNow().notNull(),
});

// Hábitos individuais - cada plano pode ter múltiplos hábitos
export const habitsTable = pgTable("habits", {
  id: uuid().primaryKey().defaultRandom(),
  planId: uuid().references(() => habitPlansTable.id, { onDelete: "cascade" }).notNull(),
  title: varchar({ length: 255 }).notNull(),
  description: text(),
  color: varchar({ length: 7 }).default("#3b82f6"), // Cor hex para personalização
  isActive: boolean().default(true).notNull(),
  createdAt: timestamp().defaultNow().notNull(),
  updatedAt: timestamp().defaultNow().notNull(),
});

// Tarefas diárias - cada hábito pode ter múltiplas tarefas
export const tasksTable = pgTable("tasks", {
  id: uuid().primaryKey().defaultRandom(),
  habitId: uuid().references(() => habitsTable.id, { onDelete: "cascade" }).notNull(),
  title: varchar({ length: 255 }).notNull(),
  description: text(),
  targetValue: integer().default(1), // Valor alvo (ex: 20 flexões, 2 litros de água)
  unit: varchar({ length: 50 }).default("vezes"), // Unidade (vezes, litros, minutos, etc)
  isActive: boolean().default(true).notNull(),
  createdAt: timestamp().defaultNow().notNull(),
  updatedAt: timestamp().defaultNow().notNull(),
});

// Conclusões de tarefas - rastreia o progresso diário do usuário
export const taskCompletionsTable = pgTable("task_completions", {
  id: uuid().primaryKey().defaultRandom(),
  taskId: uuid().references(() => tasksTable.id, { onDelete: "cascade" }).notNull(),
  userId: varchar({ length: 255 }).notNull(), // ID do usuário do Clerk
  completedValue: integer().default(1).notNull(), // Valor completado pelo usuário
  completedAt: timestamp().defaultNow().notNull(),
  notes: text(), // Notas opcionais do usuário
  date: varchar({ length: 10 }).notNull(), // Data no formato YYYY-MM-DD para fácil agrupamento
});
