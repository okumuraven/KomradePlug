import fastify, { FastifyInstance } from 'fastify';
import dbPlugin from './plugins/db';
import redisPlugin from './plugins/redis';
import jwtPlugin from './plugins/jwt';
import corsPlugin from './plugins/cors';
import rateLimitPlugin from './plugins/rateLimit';
import multipartPlugin from './plugins/multipart';
import { campusRoutes } from './modules/campuses/campuses.routes';
import { userRoutes } from './modules/users/users.routes';
import { eventRoutes } from './modules/events/events.routes';
import { rsvpRoutes } from './modules/rsvp/rsvp.routes';
import { uploadRoutes } from './modules/uploads/uploads.routes';
import { pushRoutes } from './modules/push/push.routes';
import { followRoutes } from './modules/follows/follows.routes';
import { organisationRoutes } from './modules/organisations/organisations.routes';
import { serializerCompiler, validatorCompiler } from 'fastify-type-provider-zod';

export const buildApp = async (): Promise<FastifyInstance> => {
  const app = fastify({
    logger: true,
  });

  app.setValidatorCompiler(validatorCompiler);
  app.setSerializerCompiler(serializerCompiler);

  // Register Plugins
  await app.register(dbPlugin);
  await app.register(redisPlugin);
  await app.register(jwtPlugin);
  await app.register(corsPlugin);
  await app.register(rateLimitPlugin);
  await app.register(multipartPlugin);

  // Register Routes
  await app.register(campusRoutes, { prefix: '/campuses' });
  await app.register(userRoutes, { prefix: '/auth' });
  await app.register(eventRoutes, { prefix: '/events' });
  await app.register(rsvpRoutes, { prefix: '/events' });
  await app.register(uploadRoutes, { prefix: '/uploads' });
  await app.register(pushRoutes, { prefix: '/push' });
  await app.register(followRoutes, { prefix: '/follows' });
  await app.register(organisationRoutes, { prefix: '/organisations' });

  app.get('/health', async () => {
    return { status: 'ok' };
  });

  return app;
};
