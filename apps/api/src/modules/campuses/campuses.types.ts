import { Campus } from './campuses.schema';

export interface CampusWithEventCount extends Campus {
  _count?: {
    events: number;
  };
}
