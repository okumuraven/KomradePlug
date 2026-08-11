import { PrismaClient } from '@prisma/client';
import { SignupBody } from './users.schema';

export class UsersRepository {
  constructor(private prisma: PrismaClient) {}

  async findByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
    });
  }

  async findById(id: string) {
    return this.prisma.user.findUnique({
      where: { id },
    });
  }

  async create(data: SignupBody & { passwordHash: string }) {
    const { password, ...userData } = data;
    return this.prisma.user.create({
      data: userData,
    });
  }

  async updateRefreshToken(id: string, refreshToken: string | null) {
    return this.prisma.user.update({
      where: { id },
      data: { refreshToken },
    });
  }
}
