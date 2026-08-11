import { FastifyReply, FastifyRequest } from 'fastify';
import { FollowsService } from './follows.service';
import { FollowParams } from './follows.schema';

export class FollowsController {
  constructor(private service: FollowsService) {}

  async followOrganiser(request: FastifyRequest<{ Params: FollowParams }>, reply: FastifyReply) {
    try {
      await this.service.followOrganiser(request.user.id, request.params.id);
      return reply.status(201).send({ success: true });
    } catch (err: any) {
      return reply.status(400).send({ error: err.message });
    }
  }

  async unfollowOrganiser(request: FastifyRequest<{ Params: FollowParams }>, reply: FastifyReply) {
    await this.service.unfollowOrganiser(request.user.id, request.params.id);
    return reply.status(204).send();
  }

  async listFollowedOrganisers(request: FastifyRequest, reply: FastifyReply) {
    const follows = await this.service.listFollowedOrganisers(request.user.id);
    return reply.send(follows);
  }

  async followOrganisation(request: FastifyRequest<{ Params: FollowParams }>, reply: FastifyReply) {
    await this.service.followOrganisation(request.user.id, request.params.id);
    return reply.status(201).send({ success: true });
  }

  async unfollowOrganisation(request: FastifyRequest<{ Params: FollowParams }>, reply: FastifyReply) {
    await this.service.unfollowOrganisation(request.user.id, request.params.id);
    return reply.status(204).send();
  }

  async listFollowedOrganisations(request: FastifyRequest, reply: FastifyReply) {
    const follows = await this.service.listFollowedOrganisations(request.user.id);
    return reply.send(follows);
  }
}
