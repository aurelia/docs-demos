export const enGB = {
  app: {
    title: 'Project Pulse'
  },
  nav: {
    dashboard: 'Dashboard',
    projects: 'Projects',
    admin: 'Admin'
  },
  dashboard: {
    title: 'Dashboard',
    welcome: 'Welcome to Project Pulse',
    intro: 'Use the Projects page to manage tasks.',
    signedInAs: 'Signed in as {{name}}',
    roles: 'Roles',
    signedOut: 'Signed out',
    toggleAdmin: 'Toggle Admin Role'
  },
  projects: {
    title: 'Projects',
    overview: 'Overview',
    activity: 'Activity',
    searchPlaceholder: 'Search projects',
    clear: 'Clear',
    shareFilter: 'Share Filter',
    newProjectPlaceholder: 'New project name',
    addProject: 'Add project',
    openProject: 'Open project',
    remove: 'Remove',
    tasks: '{{count}} task',
    tasks_other: '{{count}} tasks',
    recentActivity: 'Recent activity',
    activitySummary: 'Activity Summary',
    totalProjects: 'Total projects',
    tasksCompleted: 'Tasks completed',
    createdOn: 'Created on',
    lastUpdated: 'Last updated',
    budget: 'Budget'
  },
  detail: {
    title: 'Project Detail',
    backToOverview: 'Back to Overview',
    notes: 'Notes',
    notesPlaceholder: 'Add notes about this project...',
    save: 'Save',
    unsavedChanges: 'You have unsaved changes. Discard them?'
  },
  admin: {
    title: 'Admin',
    backToDashboard: 'Back to Dashboard',
    adminOnly: 'Only admins can access this page.'
  },
  forbidden: {
    title: 'Access denied',
    message: 'You do not have permission to view that page.'
  },
  locale: {
    switchTo: 'Switch to {{locale}}',
    'en-GB': 'British English',
    'en-US': 'American English'
  },
  common: {
    colour: 'Colour',
    favourite: 'Favourite',
    organisation: 'Organisation',
    centre: 'Centre',
    cancelled: 'Cancelled'
  },
  form: {
    createProject: 'Create Project',
    editProject: 'Edit Project',
    projectName: 'Project name',
    description: 'Description',
    budget: 'Budget',
    create: 'Create',
    update: 'Update',
    cancel: 'Cancel'
  },
  dialog: {
    confirm: 'Confirm',
    cancel: 'Cancel',
    delete: 'Delete',
    deleteTitle: 'Delete {{name}}',
    deleteMessage: 'Are you sure you want to delete "{{name}}"? This action cannot be undone.',
    editTitle: 'Edit {{name}}',
    unsavedChanges: 'You have unsaved changes. Close anyway?'
  },
  validation: {
    required: '${$displayName} is required.',
    minLength: '${$displayName} must be at least ${$rule.length} characters.',
    maxLength: '${$displayName} must be no more than ${$rule.length} characters.',
    min: '${$displayName} must be at least ${$rule.min}.',
    max: '${$displayName} must be no more than ${$rule.max}.',
    range: '${$displayName} must be between ${$rule.min} and ${$rule.max}.',
    displayNames: {
      projectName: 'Project name',
      description: 'Description',
      budget: 'Budget'
    }
  }
};
