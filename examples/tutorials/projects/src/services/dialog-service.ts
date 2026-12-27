import { IDialogService } from '@aurelia/dialog';
import { DI, resolve } from '@aurelia/kernel';
import { I18N } from '@aurelia/i18n';
import { ConfirmDialog } from '../dialogs/confirm-dialog';
import { EditProjectDialog, EditProjectDialogResult } from '../dialogs/edit-project-dialog';
import { Project } from '../models';

export const IProjectDialogService = DI.createInterface<IProjectDialogService>(
  'IProjectDialogService',
  x => x.singleton(ProjectDialogService)
);

export interface IProjectDialogService extends ProjectDialogService {}

export class ProjectDialogService {
  private readonly dialogService = resolve(IDialogService);
  private readonly i18n = resolve(I18N);

  async confirmDelete(name: string): Promise<boolean> {
    const { dialog } = await this.dialogService.open({
      component: () => ConfirmDialog,
      model: {
        title: this.i18n.tr('dialog.deleteTitle', { name }),
        message: this.i18n.tr('dialog.deleteMessage', { name }),
        confirmLabel: this.i18n.tr('dialog.delete'),
        danger: true
      }
    });

    const result = await dialog.closed;
    return result.status === 'ok';
  }

  async editProject(project: Project): Promise<EditProjectDialogResult | null> {
    const { dialog } = await this.dialogService.open({
      component: () => EditProjectDialog,
      model: { project }
    });

    const result = await dialog.closed;

    if (result.status === 'ok') {
      return result.value as EditProjectDialogResult;
    }

    return null;
  }
}
