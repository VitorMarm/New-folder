import 'dotenv/config';
import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  out: './drizzle',
  schema: './src/db/schema.ts',
  dialect: 'postgresql',
  dbCredentials: {
    url: "postgresql://neondb_owner:npg_M8tpe4BFadTW@ep-dawn-sky-aem4l83j-pooler.c-2.us-east-2.aws.neon.tech/neondb?sslmode=require",
  },
});
