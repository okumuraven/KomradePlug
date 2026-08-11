import { User } from './users.schema';

export type SafeUser = Omit<User, 'createdAt' | 'updatedAt'>;

export interface TokenPayload {
  id: string;
  email: string;
  campusId: string;
}
