import { FastifyReply, FastifyRequest } from 'fastify';
import { PushService } from './push.service';
import { SubscribeBody, UnsubscribeBody } from './push.schema';

export class PushController {
  constructor(private service: PushService) {}

  async getVapidPublicKey(_request: FastifyRequest, reply: FastifyReply) {
    try {
      return reply.send({ publicKey: this.service.getVapidPublicKey() });
    } catch (err: any) {
      return reply.status(503).send({ error: err.message });
    }
  }

  async subscribe(request: FastifyRequest<{ Body: SubscribeBody }>, reply: FastifyReply) {
    await this.service.subscribe(request.user.id, request.body);
    return reply.status(201).send({ success: true });
  }

  async unsubscribe(request: FastifyRequest<{ Body: UnsubscribeBody }>, reply: FastifyReply) {
    await this.service.unsubscribe(request.body.endpoint);
    return reply.status(204).send();
  }
}
