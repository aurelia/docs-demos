import { Project, Task } from '../models';

export type AppAction =
  | { type: 'user/toggleRole'; role: string }
  | { type: 'user/logout' }
  | { type: 'projects/add'; project: Project }
  | { type: 'projects/remove'; projectId: string }
  | { type: 'projects/update'; projectId: string; name: string; budget: number }
  | { type: 'tasks/toggle'; projectId: string; taskId: string }
  | { type: 'tasks/add'; projectId: string; task: Task }
  | { type: 'locale/set'; locale: string };
