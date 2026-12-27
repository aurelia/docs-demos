import { newInstanceForScope, resolve } from '@aurelia/kernel';
import { IContextRouter, IRouteViewModel, Params } from '@aurelia/router';
import { IValidationRules } from '@aurelia/validation';
import { IValidationController } from '@aurelia/validation-html';
import { IStore } from '@aurelia/state';
import { I18N } from '@aurelia/i18n';
import { AppState } from '../state/app-state';
import { AppAction } from '../state/actions';

type ProjectFormData = {
  name: string;
  description: string;
  budget: number;
};

export class ProjectFormPage implements IRouteViewModel {
  private readonly router = resolve(IContextRouter);
  private readonly rules = resolve(IValidationRules);
  private readonly controller = resolve(newInstanceForScope(IValidationController));
  private readonly store = resolve(IStore) as IStore<AppState, AppAction>;
  private readonly i18n = resolve(I18N);

  project: ProjectFormData = {
    name: '',
    description: '',
    budget: 0
  };

  isEditMode = false;
  editingProjectId?: string;

  loading(params: Params): void {
    const projectId = params.id as string | undefined;

    if (projectId) {
      const projects = this.store.getState().projects;
      const existing = projects.find(item => item.id === projectId);
      if (existing) {
        this.isEditMode = true;
        this.editingProjectId = projectId;
        this.project = {
          name: existing.name,
          description: '',
          budget: existing.budget
        };
      }
    }

    this.setupValidation();
  }

  private setupValidation(): void {
    this.rules
      .on(this.project)
      .ensure('name')
        .displayName(() => this.i18n.tr('validation.displayNames.projectName'))
        .required()
        .minLength(3)
        .maxLength(50)
      .ensure('description')
        .displayName(() => this.i18n.tr('validation.displayNames.description'))
        .maxLength(500)
      .ensure('budget')
        .displayName(() => this.i18n.tr('validation.displayNames.budget'))
        .required()
        .min(0)
        .max(1000000);
  }

  async save(): Promise<void> {
    const result = await this.controller.validate();

    if (!result.valid) {
      return;
    }

    if (this.isEditMode && this.editingProjectId) {
      this.store.dispatch({
        type: 'projects/update',
        projectId: this.editingProjectId,
        name: this.project.name,
        budget: Number(this.project.budget)
      });
    } else {
      const id = this.project.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      this.store.dispatch({
        type: 'projects/add',
        project: {
          id,
          name: this.project.name,
          tasks: [],
          createdAt: new Date(),
          budget: Number(this.project.budget)
        }
      });
    }

    await this.router.load('../overview');
  }

  async cancel(): Promise<void> {
    await this.router.load('../overview');
  }
}
