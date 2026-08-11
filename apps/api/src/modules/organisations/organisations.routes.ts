import { FastifyInstance } from 'fastify';
import { OrganisationsController } from './organisations.controller';
import { OrganisationsService } from './organisations.service';
import { OrganisationsRepository } from './organisations.repository';
import {
  CreateOrganisationSchema,
  ListOrganisationsQuerySchema,
  OrganisationParamsSchema,
  UpdateOrganisationSchema,
} from './organisations.schema';
import { authenticate } from '../../middleware/authenticate';

export const organisationRoutes = async (fastify: FastifyInstance) => {
  const repository = new OrganisationsRepository(fastify.prisma);
  const service = new OrganisationsService(repository);
  const controller = new OrganisationsController(service);

  fastify.get('/', { schema: { querystring: ListOrganisationsQuerySchema } }, (req, res) =>
    controller.list(req as any, res)
  );

  fastify.get('/mine', { onRequest: [authenticate] }, (req, res) => controller.getMine(req, res));

  fastify.get('/:id', { schema: { params: OrganisationParamsSchema } }, (req, res) =>
    controller.getById(req as any, res)
  );

  fastify.get('/:id/events', { schema: { params: OrganisationParamsSchema } }, (req, res) =>
    controller.getEvents(req as any, res)
  );

  fastify.post(
    '/',
    { onRequest: [authenticate], schema: { body: CreateOrganisationSchema } },
    (req, res) => controller.create(req as any, res)
  );

  fastify.patch(
    '/:id',
    {
      onRequest: [authenticate],
      schema: { params: OrganisationParamsSchema, body: UpdateOrganisationSchema },
    },
    (req, res) => controller.update(req as any, res)
  );
};
