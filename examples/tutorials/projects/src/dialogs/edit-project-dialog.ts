import { DialogCloseResult, IDialogController } from '@aurelia/dialog';
import { newInstanceForScope, resolve } from '@aurelia/kernel';
import { IValidationRules } from '@aurelia/validation';
import { IValidationController } from '@aurelia/validation-html';
import { I18N } from '@aurelia/i18n';
import { Project } from '../models';

export type EditProjectDialogModel = {
  project: Project;
};

export type EditProjectDialogResult = {
  name: string;
  budget: number;
};

export class EditProjectDialog {
  private readonly dialogController = resolve(IDialogController);
  private readonly rules = resolve(IValidationRules);
  private readonly validationController = resolve(newInstanceForScope(IValidationController));
  private readonly i18n = resolve(I18N);

  originalProject!: Project;
  editedProject = {
    name: '',
    budget: 0
  };

  title = '';

  activate(model: EditProjectDialogModel): void {
    this.originalProject = model.project;
    this.editedProject = {
      name: model.project.name,
      budget: model.project.budget
    };
    this.title = this.i18n.tr('dialog.editTitle', { name: model.project.name });

    this.setupValidation();
  }

  private setupValidation(): void {
    this.rules
      .on(this.editedProject)
      .ensure('name')
        .displayName(this.i18n.tr('validation.displayNames.projectName'))
        .required()
        .minLength(3)
        .maxLength(50)
      .ensure('budget')
        .displayName(this.i18n.tr('validation.displayNames.budget'))
        .required()
        .min(0)
        .max(1000000);
  }

  get hasChanges(): boolean {
    return (
      this.editedProject.name !== this.originalProject.name ||
      Number(this.editedProject.budget) !== this.originalProject.budget
    );
  }

  async save(): Promise<void> {
    const result = await this.validationController.validate();

    if (!result.valid) {
      return;
    }

    const output: EditProjectDialogResult = {
      name: this.editedProject.name,
      budget: Number(this.editedProject.budget)
    };

    this.dialogController.ok(output);
  }

  cancel(): void {
    this.dialogController.cancel();
  }

  canDeactivate(result: DialogCloseResult): boolean | Promise<boolean> {
    if (result.status !== 'ok' && this.hasChanges) {
      return confirm(this.i18n.tr('dialog.unsavedChanges'));
    }
    return true;
  }
}
