import { FastifyReply, FastifyRequest } from 'fastify';
import { RsvpService } from './rsvp.service';
import { ToggleRsvpBody } from './rsvp.schema';

export class RsvpController {
  constructor(private service: RsvpService) {}

  async toggle(
    request: FastifyRequest<{ Params: { id: string }; Body: ToggleRsvpBody }>,
    reply: FastifyReply
  ) {
    const userId = request.user.id;
    const eventId = request.params.id;
    const { isSolo } = request.body;

    const rsvp = await this.service.toggleRsvp(userId, eventId, isSolo);
    return reply.send(rsvp);
  }

  async cancel(
    request: FastifyRequest<{ Params: { id: string } }>,
    reply: FastifyReply
  ) {
    const userId = request.user.id;
    const eventId = request.params.id;

    await this.service.cancelRsvp(userId, eventId);
    return reply.status(204).send();
  }
}
