import fp from 'fastify-plugin';
import { connect } from './connection';
import { seedDb } from './seed';

export default fp(async (app) => {
  const db = await connect();

  await seedDb(db);

  app.decorate('db', db);

  app.addHook('onClose', async (instance) => {
    await instance.db.destroy();
  });
});
