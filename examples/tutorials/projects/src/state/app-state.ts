import { Project } from '../models';
import { PROJECTS } from '../project-data';

export type User = {
  name: string;
  roles: string[];
};

export type AppState = {
  user: User | null;
  projects: Project[];
  locale: string;
};

export const initialState: AppState = {
  user: {
    name: 'Taylor',
    roles: ['member']
  },
  projects: structuredClone(PROJECTS),
  locale: 'en-GB'
};
