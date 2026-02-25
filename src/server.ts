import { initializeTracing } from './infra/tracing/initialize';
initializeTracing();

import 'dotenv/config';
import Fastify from 'fastify';

import databasePlugin from './infra/database/database.plugin';
import appRoutes from './routes/app.route';

const PORT = 8080;

const app = Fastify({ logger: true });

async function bootstrap() {
  await app.register(databasePlugin);
  await app.register(appRoutes);
  await app.listen({ port: PORT });

  console.log(`Server is running on port ${PORT}`);
}

bootstrap();
