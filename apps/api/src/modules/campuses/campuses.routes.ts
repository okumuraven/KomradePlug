import { FastifyInstance } from 'fastify';
import { CampusesController } from './campuses.controller';
import { CampusesService } from './campuses.service';
import { CampusesRepository } from './campuses.repository';
import { GetCampusParamsSchema } from './campuses.schema';

export const campusRoutes = async (fastify: FastifyInstance) => {
  const repository = new CampusesRepository(fastify.prisma);
  const service = new CampusesService(repository, fastify.redis);
  const controller = new CampusesController(service);

  fastify.get('/', (req, res) => controller.getAll(req, res));

  fastify.get(
    '/:id',
    {
      schema: {
        params: GetCampusParamsSchema,
      },
    },
    (req, res) => controller.getById(req as any, res)
  );
};
