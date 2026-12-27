import { IDialogController } from '@aurelia/dialog';
import { resolve } from '@aurelia/kernel';
import { I18N } from '@aurelia/i18n';

export type ConfirmDialogModel = {
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  danger?: boolean;
};

export class ConfirmDialog {
  private readonly dialogController = resolve(IDialogController);
  private readonly i18n = resolve(I18N);

  title = '';
  message = '';
  confirmLabel = '';
  cancelLabel = '';
  danger = false;

  activate(model: ConfirmDialogModel): void {
    this.title = model.title;
    this.message = model.message;
    this.confirmLabel = model.confirmLabel ?? this.i18n.tr('dialog.confirm');
    this.cancelLabel = model.cancelLabel ?? this.i18n.tr('dialog.cancel');
    this.danger = model.danger ?? false;
  }

  confirm(): void {
    this.dialogController.ok(true);
  }

  cancel(): void {
    this.dialogController.cancel();
  }
}
