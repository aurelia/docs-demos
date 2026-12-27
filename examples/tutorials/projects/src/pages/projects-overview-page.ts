import { IEventAggregator, IDisposable, resolve } from '@aurelia/kernel';
import { IContextRouter, IRouteViewModel, Params, RouteNode } from '@aurelia/router';
import { IStore } from '@aurelia/state';
import { observable } from 'aurelia';
import { Project } from '../models';
import { AppState } from '../state/app-state';
import { AppAction } from '../state/actions';

export class ProjectsOverviewPage implements IRouteViewModel {
  @observable searchQuery = '';

  filteredProjects: Project[] = [];
  recentActivity: string[] = [];

  private readonly ea = resolve(IEventAggregator);
  private readonly router = resolve(IContextRouter);
  private readonly store = resolve(IStore) as IStore<AppState, AppAction>;
  private subscription?: IDisposable;

  get projects(): Project[] {
    return this.store.getState().projects;
  }

  loading(_params: Params, next: RouteNode): void {
    const query = next.queryParams.get('q');
    this.searchQuery = query ?? '';
    this.applyFilter();
  }

  bound(): void {
    this.subscription = this.ea.subscribe('task:toggled', ({ projectId, taskId, done }) => {
      const project = this.projects.find(item => item.id === projectId);
      const task = project?.tasks.find(item => item.id === taskId);

      if (!project || !task) return;

      const status = done ? 'completed' : 'reopened';
      this.recentActivity.unshift(`${project.name}: ${task.title} ${status}`);
      this.recentActivity = this.recentActivity.slice(0, 5);
      this.applyFilter();
    });
  }

  unbinding(): void {
    this.subscription?.dispose();
  }

  searchQueryChanged(): void {
    this.applyFilter();
  }

  clearSearch(): void {
    this.searchQuery = '';
    this.applyFilter();
    this.syncQueryToUrl();
  }

  syncQueryToUrl(): void {
    void this.router.load('../overview', {
      queryParams: this.searchQuery ? { q: this.searchQuery } : {}
    });
  }

  removeProject(project: Project): void {
    this.store.dispatch({ type: 'projects/remove', projectId: project.id });
    this.applyFilter();
  }

  updateProject(project: Project): void {
    // The store already has the updated project from the dialog
    this.applyFilter();
  }

  private applyFilter(): void {
    const term = this.searchQuery.trim().toLowerCase();
    this.filteredProjects = term
      ? this.projects.filter(project => project.name.toLowerCase().includes(term))
      : [...this.projects];
  }
}
