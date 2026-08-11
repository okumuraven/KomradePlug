import bcrypt from 'bcrypt';
import { UsersRepository } from './users.repository';
import { LoginBody, SignupBody } from './users.schema';
import { TokenPayload } from './users.types';
import { JWT } from '@fastify/jwt';

export class UsersService {
  constructor(
    private repository: UsersRepository,
    private jwt: JWT
  ) {}

  async signup(data: SignupBody) {
    const existing = await this.repository.findByEmail(data.email);
    if (existing) {
      throw new Error('User already exists');
    }

    const passwordHash = await bcrypt.hash(data.password, 12);
    const user = await this.repository.create({ ...data, passwordHash });

    return this.generateTokens(user);
  }

  async login(data: LoginBody) {
    const user = await this.repository.findByEmail(data.email);
    if (!user) {
      throw new Error('Invalid credentials');
    }

    const isValid = await bcrypt.compare(data.password, user.passwordHash);
    if (!isValid) {
      throw new Error('Invalid credentials');
    }

    return this.generateTokens(user);
  }

  private async generateTokens(user: any) {
    const payload: TokenPayload = {
      id: user.id,
      email: user.email,
      campusId: user.campusId,
    };

    const accessToken = this.jwt.sign(payload, { expiresIn: '15m' });
    const refreshToken = this.jwt.sign(payload, { expiresIn: '7d' });

    await this.repository.updateRefreshToken(user.id, refreshToken);

    return {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        campusId: user.campusId,
      },
      accessToken,
      refreshToken,
    };
  }

  async logout(userId: string) {
    await this.repository.updateRefreshToken(userId, null);
  }

  async refresh(refreshToken: string) {
    try {
      const decoded = this.jwt.verify<TokenPayload>(refreshToken);
      const user = await this.repository.findById(decoded.id);

      if (!user || user.refreshToken !== refreshToken) {
        throw new Error('Invalid refresh token');
      }

      return this.generateTokens(user);
    } catch (err) {
      throw new Error('Invalid refresh token');
    }
  }
}
