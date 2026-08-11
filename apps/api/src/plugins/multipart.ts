import { FastifyInstance, FastifyPluginAsync } from 'fastify';
import fp from 'fastify-plugin';
import fastifyMultipart from '@fastify/multipart';

const multipartPlugin: FastifyPluginAsync = async (fastify: FastifyInstance) => {
  fastify.register(fastifyMultipart, {
    limits: {
      fileSize: 5 * 1024 * 1024, // 5MB
    },
  });
};

export default fp(multipartPlugin);
