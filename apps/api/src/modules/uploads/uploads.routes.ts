import { FastifyInstance } from 'fastify';
import { UploadsController } from './uploads.controller';
import { UploadsService } from './uploads.service';
import { authenticate } from '../../middleware/authenticate';

export const uploadRoutes = async (fastify: FastifyInstance) => {
  const service = new UploadsService();
  const controller = new UploadsController(service);

  fastify.post(
    '/image',
    {
      onRequest: [authenticate],
    },
    (req, res) => controller.upload(req, res)
  );
};
