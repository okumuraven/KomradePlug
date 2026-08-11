import { FastifyInstance } from 'fastify';
import { PushController } from './push.controller';
import { PushService } from './push.service';
import { PushRepository } from './push.repository';
import { SubscribeBodySchema, UnsubscribeBodySchema } from './push.schema';
import { authenticate } from '../../middleware/authenticate';

export const pushRoutes = async (fastify: FastifyInstance) => {
  const repository = new PushRepository(fastify.prisma);
  const service = new PushService(repository);
  const controller = new PushController(service);

  fastify.get('/vapid-public-key', (req, res) => controller.getVapidPublicKey(req, res));

  fastify.post(
    '/subscribe',
    {
      onRequest: [authenticate],
      schema: { body: SubscribeBodySchema },
    },
    (req, res) => controller.subscribe(req as any, res)
  );

  fastify.delete(
    '/subscribe',
    {
      onRequest: [authenticate],
      schema: { body: UnsubscribeBodySchema },
    },
    (req, res) => controller.unsubscribe(req as any, res)
  );
};
