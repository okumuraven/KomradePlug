import { FastifyReply, FastifyRequest } from 'fastify';
import { CampusesService } from './campuses.service';
import { GetCampusParams } from './campuses.schema';

export class CampusesController {
  constructor(private service: CampusesService) {}

  async getAll(request: FastifyRequest, reply: FastifyReply) {
    const campuses = await this.service.getAllCampuses();
    return reply.send(campuses);
  }

  async getById(
    request: FastifyRequest<{ Params: GetCampusParams }>,
    reply: FastifyReply
  ) {
    const { id } = request.params;
    const campus = await this.service.getCampusById(id);

    if (!campus) {
      return reply.status(404).send({ error: 'Campus not found' });
    }

    return reply.send(campus);
  }
}
