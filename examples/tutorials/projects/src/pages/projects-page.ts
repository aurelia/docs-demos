import { IDisposable, resolve } from '@aurelia/kernel';
import { IRouterEvents, NavigationEndEvent, route } from '@aurelia/router';
import { ProjectDetailPage } from './project-detail-page';
import { ProjectFormPage } from './project-form-page';
import { ProjectsActivityPage } from './projects-activity-page';
import { ProjectsOverviewPage } from './projects-overview-page';

@route({
  routes: [
    {
      id: 'overview',
      path: ['', 'overview'],
      component: ProjectsOverviewPage,
      title: 'Overview'
    },
    {
      id: 'activity',
      path: 'activity',
      component: ProjectsActivityPage,
      title: 'Activity'
    },
    {
      id: 'project-detail',
      path: 'detail/:id',
      component: ProjectDetailPage,
      title: 'Project Detail'
    },
    {
      id: 'project-create',
      path: 'new',
      component: ProjectFormPage,
      title: 'Create Project'
    },
    {
      id: 'project-edit',
      path: 'edit/:id',
      component: ProjectFormPage,
      title: 'Edit Project'
    }
  ]
})
export class ProjectsPage {
  lastNavigation = '';

  private readonly events = resolve(IRouterEvents);
  private subscription?: IDisposable;

  bound(): void {
    this.subscription = this.events.subscribe(
      'au:router:navigation-end',
      (event: NavigationEndEvent) => {
        this.lastNavigation = event.instructions.toPath();
      }
    );
  }

  unbinding(): void {
    this.subscription?.dispose();
  }
}
