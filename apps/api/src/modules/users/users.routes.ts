import { FastifyInstance } from 'fastify';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { UsersRepository } from './users.repository';
import { LoginBodySchema, SignupBodySchema } from './users.schema';
import { authenticate } from '../../middleware/authenticate';
import { z } from 'zod';

export const userRoutes = async (fastify: FastifyInstance) => {
  const repository = new UsersRepository(fastify.prisma);
  const service = new UsersService(repository, fastify.jwt);
  const controller = new UsersController(service);

  fastify.post(
    '/signup',
    {
      schema: {
        body: SignupBodySchema,
      },
    },
    (req, res) => controller.signup(req as any, res)
  );

  fastify.post(
    '/login',
    {
      schema: {
        body: LoginBodySchema,
      },
    },
    (req, res) => controller.login(req as any, res)
  );

  fastify.post(
    '/logout',
    {
      onRequest: [authenticate],
    },
    (req, res) => controller.logout(req, res)
  );

  fastify.get(
    '/me',
    {
      onRequest: [authenticate],
    },
    (req, res) => controller.me(req, res)
  );

  fastify.post(
    '/refresh',
    {
      schema: {
        body: z.object({
          refreshToken: z.string(),
        }),
      },
    },
    (req, res) => controller.refresh(req as any, res)
  );
};
