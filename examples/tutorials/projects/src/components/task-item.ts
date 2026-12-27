import { IEventAggregator, resolve } from '@aurelia/kernel';
import { IStore } from '@aurelia/state';
import { bindable } from 'aurelia';
import { Task } from '../models';
import { AppState } from '../state/app-state';
import { AppAction } from '../state/actions';

export class TaskItem {
  @bindable task!: Task;
  @bindable projectId = '';

  private readonly ea = resolve(IEventAggregator);
  private readonly store = resolve(IStore) as IStore<AppState, AppAction>;

  toggleTask(): void {
    this.store.dispatch({
      type: 'tasks/toggle',
      projectId: this.projectId,
      taskId: this.task.id
    });

    // Keep the event for the activity log
    this.ea.publish('task:toggled', {
      projectId: this.projectId,
      taskId: this.task.id,
      done: !this.task.done
    });
  }
}
