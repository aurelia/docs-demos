import { bindable } from 'aurelia';
import { resolve } from '@aurelia/kernel';
import { IStore } from '@aurelia/state';
import { Project } from '../models';
import { IProjectDialogService } from '../services/dialog-service';
import { AppState } from '../state/app-state';
import { AppAction } from '../state/actions';

export class ProjectCard {
  @bindable project!: Project;
  @bindable onRemove?: (project: Project) => void;
  @bindable onUpdate?: (project: Project) => void;

  private readonly dialogService = resolve(IProjectDialogService);
  private readonly store = resolve(IStore) as IStore<AppState, AppAction>;

  async remove(): Promise<void> {
    const confirmed = await this.dialogService.confirmDelete(this.project.name);

    if (confirmed) {
      this.onRemove?.(this.project);
    }
  }

  async edit(): Promise<void> {
    const result = await this.dialogService.editProject(this.project);

    if (result) {
      this.store.dispatch({
        type: 'projects/update',
        projectId: this.project.id,
        name: result.name,
        budget: result.budget
      });
      this.onUpdate?.(this.project);
    }
  }
}
