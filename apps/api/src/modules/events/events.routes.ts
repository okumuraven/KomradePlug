import { FastifyInstance } from 'fastify';
import { EventsController } from './events.controller';
import { EventsService } from './events.service';
import { EventsRepository } from './events.repository';
import { CreateEventSchema, EventQueryParamsSchema } from './events.schema';
import { authenticate } from '../../middleware/authenticate';
import { OrganisationsRepository } from '../organisations/organisations.repository';
import { OrganisationsService } from '../organisations/organisations.service';
import { FollowsRepository } from '../follows/follows.repository';
import { PushRepository } from '../push/push.repository';
import { NotificationsService } from '../notifications/notifications.service';

export const eventRoutes = async (fastify: FastifyInstance) => {
  const repository = new EventsRepository(fastify.prisma);
  const organisationsService = new OrganisationsService(new OrganisationsRepository(fastify.prisma));
  const notificationsService = new NotificationsService(
    new FollowsRepository(fastify.prisma),
    new PushRepository(fastify.prisma)
  );
  const service = new EventsService(repository, fastify.redis, organisationsService, notificationsService);
  const controller = new EventsController(service);

  fastify.get(
    '/',
    {
      schema: {
        querystring: EventQueryParamsSchema,
      },
    },
    (req, res) => controller.list(req as any, res)
  );

  fastify.get('/:id', (req, res) => controller.getDetail(req as any, res));

  fastify.post(
    '/',
    {
      onRequest: [authenticate],
      schema: {
        body: CreateEventSchema,
      },
    },
    (req, res) => controller.create(req as any, res)
  );

  fastify.post('/:id/share', (req, res) => controller.share(req as any, res));
};
