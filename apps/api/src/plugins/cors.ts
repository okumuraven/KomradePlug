import { FastifyInstance, FastifyPluginAsync } from 'fastify';
import fp from 'fastify-plugin';
import fastifyCors from '@fastify/cors';

const corsPlugin: FastifyPluginAsync = async (fastify: FastifyInstance) => {
  fastify.register(fastifyCors, {
    origin: process.env.NODE_ENV === 'production' ? false : true, // Adjust for production
  });
};

export default fp(corsPlugin);
