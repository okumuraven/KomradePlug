import { Rsvp } from './rsvp.schema';

export interface RsvpWithUser extends Rsvp {
  user: {
    name: string;
  };
}
