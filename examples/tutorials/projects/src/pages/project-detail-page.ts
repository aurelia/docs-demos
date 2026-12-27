import { resolve } from '@aurelia/kernel';
import { IRouteViewModel, Params } from '@aurelia/router';
import { IStore } from '@aurelia/state';
import { I18N } from '@aurelia/i18n';
import { Project } from '../models';
import { AppState } from '../state/app-state';

export class ProjectDetailPage implements IRouteViewModel {
  private readonly store = resolve(IStore) as IStore<AppState>;
  private readonly i18n = resolve(I18N);

  projectId = '';
  notes = '';
  savedNotes = '';

  get project(): Project | undefined {
    return this.store.getState().projects.find(item => item.id === this.projectId);
  }

  canLoad(params: Params): boolean | string {
    const candidate = this.store.getState().projects.find(item => item.id === params.id);
    return candidate ? true : 'projects';
  }

  loading(params: Params): void {
    this.projectId = params.id ?? '';
    this.notes = '';
    this.savedNotes = '';
  }

  get hasUnsavedChanges(): boolean {
    return this.notes !== this.savedNotes;
  }

  save(): void {
    this.savedNotes = this.notes;
  }

  canUnload(): boolean {
    if (this.hasUnsavedChanges) {
      return confirm(this.i18n.tr('detail.unsavedChanges'));
    }
    return true;
  }
}
