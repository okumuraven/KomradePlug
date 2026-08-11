import { FastifyInstance } from 'fastify';
import { RsvpController } from './rsvp.controller';
import { RsvpService } from './rsvp.service';
import { RsvpRepository } from './rsvp.repository';
import { EventsRepository } from '../events/events.repository';
import { ToggleRsvpSchema } from './rsvp.schema';
import { authenticate } from '../../middleware/authenticate';

export const rsvpRoutes = async (fastify: FastifyInstance) => {
  const repository = new RsvpRepository(fastify.prisma);
  const eventsRepository = new EventsRepository(fastify.prisma);
  const service = new RsvpService(repository, eventsRepository, fastify.redis);
  const controller = new RsvpController(service);

  fastify.post(
    '/:id/rsvp',
    {
      onRequest: [authenticate],
      schema: {
        body: ToggleRsvpSchema,
      },
    },
    (req, res) => controller.toggle(req as any, res)
  );

  fastify.delete(
    '/:id/rsvp',
    {
      onRequest: [authenticate],
    },
    (req, res) => controller.cancel(req as any, res)
  );
};
