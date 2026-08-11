import { FastifyReply, FastifyRequest } from 'fastify';
import { UploadsService } from './uploads.service';

export class UploadsController {
  constructor(private service: UploadsService) {}

  async upload(request: FastifyRequest, reply: FastifyReply) {
    const data = await request.file();
    if (!data) {
      return reply.status(400).send({ error: 'No file uploaded' });
    }

    const buffer = await data.toBuffer();
    const result = await this.service.uploadImage(buffer);

    return reply.send(result);
  }
}
