import { AppState } from './app-state';
import { AppAction } from './actions';

export function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'user/toggleRole': {
      if (!state.user) return state;

      const hasRole = state.user.roles.includes(action.role);
      const newRoles = hasRole
        ? state.user.roles.filter(r => r !== action.role)
        : [...state.user.roles, action.role];

      return {
        ...state,
        user: { ...state.user, roles: newRoles }
      };
    }

    case 'user/logout': {
      return { ...state, user: null };
    }

    case 'projects/add': {
      return {
        ...state,
        projects: [...state.projects, action.project]
      };
    }

    case 'projects/remove': {
      return {
        ...state,
        projects: state.projects.filter(p => p.id !== action.projectId)
      };
    }

    case 'projects/update': {
      return {
        ...state,
        projects: state.projects.map(p =>
          p.id === action.projectId
            ? { ...p, name: action.name, budget: action.budget }
            : p
        )
      };
    }

    case 'tasks/toggle': {
      return {
        ...state,
        projects: state.projects.map(project =>
          project.id === action.projectId
            ? {
                ...project,
                tasks: project.tasks.map(task =>
                  task.id === action.taskId
                    ? { ...task, done: !task.done }
                    : task
                )
              }
            : project
        )
      };
    }

    case 'tasks/add': {
      return {
        ...state,
        projects: state.projects.map(project =>
          project.id === action.projectId
            ? { ...project, tasks: [...project.tasks, action.task] }
            : project
        )
      };
    }

    case 'locale/set': {
      return { ...state, locale: action.locale };
    }

    default:
      return state;
  }
}
