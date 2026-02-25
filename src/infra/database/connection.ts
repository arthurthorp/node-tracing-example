import knex from 'knex';

export async function connect() {
  const db = knex({
    client: 'pg',
    connection: process.env.DATABASE_URL,
    searchPath: ['knex', 'public'],
  });

  await db.raw('SELECT 1');

  return db;
}
