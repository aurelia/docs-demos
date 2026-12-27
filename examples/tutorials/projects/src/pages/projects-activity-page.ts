import { resolve } from '@aurelia/kernel';
import { IStore } from '@aurelia/state';
import { Project } from '../models';
import { AppState } from '../state/app-state';

export class ProjectsActivityPage {
  private readonly store = resolve(IStore) as IStore<AppState>;

  get projects(): Project[] {
    return this.store.getState().projects;
  }

  get totalProjects(): number {
    return this.projects.length;
  }

  get totalTasks(): number {
    return this.projects.reduce((total, project) => total + project.tasks.length, 0);
  }

  get completedTasks(): number {
    return this.projects.reduce(
      (total, project) => total + project.tasks.filter(task => task.done).length,
      0
    );
  }
}
