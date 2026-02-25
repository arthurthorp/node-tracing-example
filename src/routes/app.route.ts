import { FastifyInstance } from 'fastify';
import { trace, context } from '@opentelemetry/api';

let count = 0;

export default async function appRoutes(app: FastifyInstance) {
  app.get('/alunos', async (_, reply) => {
    const span = trace.getSpan(context.active());

    if (!span) {
      return reply.status(500).send({ message: 'Internal server error' });
    }

    count++;
    if (count === 1) {
      const students = await app.db('alunos').select('*');

      for (const student of students) {
        const course = await app.db('cursos').select('*').where('id', student.cursoId).first();
        student.curso = course.nome;
        delete student.cursoId;
      }

      const payload = {
        students,
        message: 'Bad Query',
      };

      span.setAttribute('http.response_payload', JSON.stringify(payload));
      return reply.status(202).send(payload);
    }

    if (count === 2) {
      const students = await app
        .db('alunos')
        .select('alunos.id', 'alunos.nome', 'cursos.nome as curso')
        .innerJoin('cursos', 'cursos.id', 'alunos.cursoId');

      const payload = {
        students,
        message: 'Better response!',
      };

      span.setAttribute('http.response_payload', JSON.stringify(payload));
      return reply.send(payload);
    }

    count = 0;
    return reply.status(401).send({ message: '401 - Different response!' });
  });
}
