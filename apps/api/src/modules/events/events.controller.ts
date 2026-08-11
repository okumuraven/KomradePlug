import { FastifyReply, FastifyRequest } from 'fastify';
import { EventsService } from './events.service';
import { CreateEventBody, EventQueryParams } from './events.schema';

export class EventsController {
  constructor(private service: EventsService) {}

  async list(
    request: FastifyRequest<{ Querystring: EventQueryParams }>,
    reply: FastifyReply
  ) {
    const events = await this.service.getEvents(request.query);
    return reply.send(events);
  }

  async getDetail(
    request: FastifyRequest<{ Params: { id: string } }>,
    reply: FastifyReply
  ) {
    const event = await this.service.getEventDetail(request.params.id);
    if (!event) return reply.status(404).send({ error: 'Event not found' });
    return reply.send(event);
  }

  async create(
    request: FastifyRequest<{ Body: CreateEventBody }>,
    reply: FastifyReply
  ) {
    const organiserId = request.user.id;
    const event = await this.service.createEvent(request.body, organiserId);
    return reply.status(201).send(event);
  }

  async share(
    request: FastifyRequest<{ Params: { id: string } }>,
    reply: FastifyReply
  ) {
    await this.service.shareEvent(request.params.id);
    return reply.status(204).send();
  }
}
