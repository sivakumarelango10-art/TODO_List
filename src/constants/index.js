export const PRIORITIES = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
};

export const PRIORITY_CONFIG = {
  high: {
    label: 'High',
    color: 'text-rose-600 dark:text-rose-400',
    bg: 'bg-rose-50 dark:bg-rose-950/40',
    border: 'border-rose-200 dark:border-rose-800/60',
    dot: 'bg-rose-500',
    accent: 'border-l-rose-500',
  },
  medium: {
    label: 'Medium',
    color: 'text-amber-600 dark:text-amber-400',
    bg: 'bg-amber-50 dark:bg-amber-950/40',
    border: 'border-amber-200 dark:border-amber-800/60',
    dot: 'bg-amber-500',
    accent: 'border-l-amber-500',
  },
  low: {
    label: 'Low',
    color: 'text-emerald-600 dark:text-emerald-400',
    bg: 'bg-emerald-50 dark:bg-emerald-950/40',
    border: 'border-emerald-200 dark:border-emerald-800/60',
    dot: 'bg-emerald-500',
    accent: 'border-l-emerald-500',
  },
};

export const CATEGORIES = [
  { id: 'work', label: 'Work', icon: 'Briefcase', color: 'blue' },
  { id: 'personal', label: 'Personal', icon: 'User', color: 'purple' },
  { id: 'study', label: 'Study', icon: 'BookOpen', color: 'amber' },
  { id: 'health', label: 'Health', icon: 'Heart', color: 'emerald' },
  { id: 'shopping', label: 'Shopping', icon: 'ShoppingCart', color: 'pink' },
  { id: 'general', label: 'General', icon: 'Tag', color: 'slate' },
];

export const SORT_OPTIONS = [
  { id: 'created-desc', label: 'Recently Created' },
  { id: 'due-asc', label: 'Due Date (Earliest)' },
  { id: 'due-desc', label: 'Due Date (Latest)' },
  { id: 'priority-desc', label: 'Priority (High to Low)' },
  { id: 'priority-asc', label: 'Priority (Low to High)' },
  { id: 'title-asc', label: 'Title (A-Z)' },
];

export const INITIAL_TODOS = [
  {
    id: 'starter-1',
    title: 'Welcome to TaskFlow! 🎉',
    description: 'A modern, private, high-performance task manager that lives completely in your browser.',
    priority: 'high',
    dueDate: new Date().toISOString().split('T')[0],
    category: 'general',
    completed: false,
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    completedAt: null,
  },
  {
    id: 'starter-2',
    title: 'Try marking this task completed',
    description: 'Notice the delightful completion animation and statistics update in real time.',
    priority: 'medium',
    dueDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    category: 'personal',
    completed: false,
    createdAt: new Date(Date.now() - 7200000).toISOString(),
    completedAt: null,
  },
  {
    id: 'starter-3',
    title: 'Explore light and dark mode',
    description: 'Toggle the theme in the top header to match your workspace preference.',
    priority: 'low',
    dueDate: '',
    category: 'work',
    completed: true,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    completedAt: new Date().toISOString(),
  },
];
