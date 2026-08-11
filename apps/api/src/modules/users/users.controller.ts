import { FastifyReply, FastifyRequest } from 'fastify';
import { UsersService } from './users.service';
import { LoginBody, SignupBody } from './users.schema';

export class UsersController {
  constructor(private service: UsersService) {}

  async signup(
    request: FastifyRequest<{ Body: SignupBody }>,
    reply: FastifyReply
  ) {
    try {
      const result = await this.service.signup(request.body);
      return reply.status(201).send(result);
    } catch (err: any) {
      return reply.status(400).send({ error: err.message });
    }
  }

  async login(
    request: FastifyRequest<{ Body: LoginBody }>,
    reply: FastifyReply
  ) {
    try {
      const result = await this.service.login(request.body);
      return reply.send(result);
    } catch (err: any) {
      return reply.status(401).send({ error: err.message });
    }
  }

  async logout(request: FastifyRequest, reply: FastifyReply) {
    const userId = request.user.id;
    await this.service.logout(userId);
    return reply.status(204).send();
  }

  async me(request: FastifyRequest, reply: FastifyReply) {
    return reply.send({ user: request.user });
  }

  async refresh(request: FastifyRequest<{ Body: { refreshToken: string } }>, reply: FastifyReply) {
    try {
      const result = await this.service.refresh(request.body.refreshToken);
      return reply.send(result);
    } catch (err: any) {
      return reply.status(401).send({ error: err.message });
    }
  }
}
