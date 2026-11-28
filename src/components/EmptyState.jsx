import React from 'react';
import { 
  ClipboardList, 
  SearchX, 
  CheckCircle, 
  Sparkles, 
  Plus,
  RotateCcw
} from 'lucide-react';

export function EmptyState({ 
  type = 'empty', 
  searchQuery = '', 
  onOpenNewTask,
  onResetFilters,
  onRestoreStarterTasks
}) {
  if (type === 'search') {
    return (
      <div className="bg-white dark:bg-slate-800/80 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700/80 p-8 sm:p-12 text-center">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-slate-100 dark:bg-slate-700/50 flex items-center justify-center text-slate-400 mb-4">
          <SearchX className="w-7 h-7" />
        </div>
        <h3 className="text-base font-semibold text-slate-900 dark:text-white">
          No tasks found
        </h3>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
          We couldn't find any tasks matching "{searchQuery}". Check for typos or reset your filters.
        </p>
        <div className="mt-5">
          <button
            onClick={onResetFilters}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
          >
            Clear Search & Filters
          </button>
        </div>
      </div>
    );
  }

  if (type === 'no-active') {
    return (
      <div className="bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-8 sm:p-12 text-center">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-4">
          <CheckCircle className="w-7 h-7" />
        </div>
        <h3 className="text-base font-semibold text-slate-900 dark:text-white">
          All caught up! 🎉
        </h3>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
          No pending tasks left on your list. Enjoy your productive break or plan ahead.
        </p>
        <div className="mt-5">
          <button
            onClick={onOpenNewTask}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
            Add Another Task
          </button>
        </div>
      </div>
    );
  }

  if (type === 'no-completed') {
    return (
      <div className="bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-8 sm:p-12 text-center">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-50 dark:bg-amber-950/60 flex items-center justify-center text-amber-600 dark:text-amber-400 mb-4">
          <Sparkles className="w-7 h-7" />
        </div>
        <h3 className="text-base font-semibold text-slate-900 dark:text-white">
          No completed tasks yet
        </h3>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
          Complete tasks from your active list to see them archived here with completion timestamps.
        </p>
      </div>
    );
  }

  // Complete clean slate (0 total tasks)
  return (
    <div className="bg-white dark:bg-slate-800/80 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700/80 p-8 sm:p-14 text-center">
      <div className="w-16 h-16 mx-auto rounded-2xl bg-indigo-50 dark:bg-indigo-950/50 flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-4 shadow-inner">
        <ClipboardList className="w-8 h-8 stroke-[1.8]" />
      </div>
      <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
        Your task list is empty
      </h3>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
        Organize your work, personal projects, and daily goals with priority tags and due dates.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <button
          onClick={onOpenNewTask}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white shadow-md shadow-indigo-600/20 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          Create First Task
        </button>

        {onRestoreStarterTasks && (
          <button
            onClick={onRestoreStarterTasks}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium bg-slate-100 dark:bg-slate-700/80 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Load Sample Tasks
          </button>
        )}
      </div>
    </div>
  );
}
