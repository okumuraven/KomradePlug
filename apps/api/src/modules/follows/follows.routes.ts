import { FastifyInstance } from 'fastify';
import { FollowsController } from './follows.controller';
import { FollowsService } from './follows.service';
import { FollowsRepository } from './follows.repository';
import { FollowParamsSchema } from './follows.schema';
import { authenticate } from '../../middleware/authenticate';

export const followRoutes = async (fastify: FastifyInstance) => {
  const repository = new FollowsRepository(fastify.prisma);
  const service = new FollowsService(repository);
  const controller = new FollowsController(service);

  fastify.addHook('onRequest', authenticate);

  fastify.post('/organisers/:id', { schema: { params: FollowParamsSchema } }, (req, res) =>
    controller.followOrganiser(req as any, res)
  );
  fastify.delete('/organisers/:id', { schema: { params: FollowParamsSchema } }, (req, res) =>
    controller.unfollowOrganiser(req as any, res)
  );
  fastify.get('/organisers', (req, res) => controller.listFollowedOrganisers(req, res));

  fastify.post('/organisations/:id', { schema: { params: FollowParamsSchema } }, (req, res) =>
    controller.followOrganisation(req as any, res)
  );
  fastify.delete('/organisations/:id', { schema: { params: FollowParamsSchema } }, (req, res) =>
    controller.unfollowOrganisation(req as any, res)
  );
  fastify.get('/organisations', (req, res) => controller.listFollowedOrganisations(req, res));
};
