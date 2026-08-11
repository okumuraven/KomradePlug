import { FastifyReply, FastifyRequest } from 'fastify';
import { OrganisationsService } from './organisations.service';
import {
  CreateOrganisationBody,
  ListOrganisationsQuery,
  OrganisationParams,
  UpdateOrganisationBody,
} from './organisations.schema';

export class OrganisationsController {
  constructor(private service: OrganisationsService) {}

  async create(request: FastifyRequest<{ Body: CreateOrganisationBody }>, reply: FastifyReply) {
    const org = await this.service.create(request.body, request.user.id);
    return reply.status(201).send(org);
  }

  async list(request: FastifyRequest<{ Querystring: ListOrganisationsQuery }>, reply: FastifyReply) {
    const orgs = await this.service.list(request.query.campusId);
    return reply.send(orgs);
  }

  async getById(request: FastifyRequest<{ Params: OrganisationParams }>, reply: FastifyReply) {
    const org = await this.service.getById(request.params.id);
    if (!org) return reply.status(404).send({ error: 'Organisation not found' });
    return reply.send(org);
  }

  async getMine(request: FastifyRequest, reply: FastifyReply) {
    const orgs = await this.service.getMine(request.user.id);
    return reply.send(orgs);
  }

  async update(
    request: FastifyRequest<{ Params: OrganisationParams; Body: UpdateOrganisationBody }>,
    reply: FastifyReply
  ) {
    try {
      const org = await this.service.update(request.params.id, request.body, request.user.id);
      return reply.send(org);
    } catch (err: any) {
      return reply.status(403).send({ error: err.message });
    }
  }

  async getEvents(request: FastifyRequest<{ Params: OrganisationParams }>, reply: FastifyReply) {
    const events = await this.service.getEvents(request.params.id);
    return reply.send(events);
  }
}
