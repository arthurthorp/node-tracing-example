import type { Knex } from 'knex'

export async function seedDb(db: Knex) {
  await db.schema.dropTableIfExists('alunos')
  await db.schema.dropTableIfExists('cursos')

  await db.schema.createTable('cursos', (table) => {
    table.increments('id').primary()
    table.string('nome')
  })

  await db.schema.createTable('alunos', (table) => {
    table.increments('id').primary()
    table.string('nome')
    table.integer('cursoId')

    table.foreign('cursoId').references('cursos.id').withKeyName('fk_fkey_cursos')
  })

  await db('cursos').insert([{ nome: 'Monitoramento e Tracing' }, { nome: 'Microservicos Nodejs' }])

  await db('alunos').insert([
    { nome: 'Lucas Monteiro', cursoId: 1 },
    { nome: 'Joana Silva', cursoId: 2 },
  ])
  const [cursos, alunos] = await Promise.all([db('cursos').select('*'), db('alunos').select('*')])

  console.log({ cursos, alunos })
}
