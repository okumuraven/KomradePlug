import { FastifyReply, FastifyRequest } from 'fastify';
import { TokenPayload } from '../modules/users/users.types';

export const authenticate = async (
  request: FastifyRequest,
  reply: FastifyReply
) => {
  try {
    await request.jwtVerify();
  } catch (err) {
    reply.status(401).send({ error: 'Unauthorized' });
  }
};

declare module '@fastify/jwt' {
  interface FastifyJWT {
    user: TokenPayload;
  }
}
