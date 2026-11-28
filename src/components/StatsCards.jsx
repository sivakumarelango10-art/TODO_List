import React from 'react';
import { 
  CheckCircle2, 
  CircleDashed, 
  Layers, 
  AlertTriangle,
  TrendingUp 
} from 'lucide-react';

export function StatsCards({ stats }) {
  const { total, completed, pending, overdue, percentage, highPriorityCount } = stats;

  return (
    <div className="space-y-4">
      {/* Top Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* Total Tasks */}
        <div className="bg-white dark:bg-slate-800/80 p-4 sm:p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
              Total Tasks
            </span>
            <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
              <Layers className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2 sm:mt-3 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
              {total}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {total === 1 ? 'task' : 'tasks'}
            </span>
          </div>
        </div>

        {/* Pending Tasks */}
        <div className="bg-white dark:bg-slate-800/80 p-4 sm:p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
              Pending
            </span>
            <div className="w-8 h-8 rounded-lg bg-amber-50 dark:bg-amber-950/50 flex items-center justify-center text-amber-600 dark:text-amber-400">
              <CircleDashed className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2 sm:mt-3 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-bold text-amber-600 dark:text-amber-400 tracking-tight">
              {pending}
            </span>
            {highPriorityCount > 0 && (
              <span className="text-[11px] px-1.5 py-0.5 rounded-md bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400 font-medium">
                {highPriorityCount} urgent
              </span>
            )}
          </div>
        </div>

        {/* Completed Tasks */}
        <div className="bg-white dark:bg-slate-800/80 p-4 sm:p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
              Completed
            </span>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2 sm:mt-3 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-bold text-emerald-600 dark:text-emerald-400 tracking-tight">
              {completed}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              ({percentage}%)
            </span>
          </div>
        </div>

        {/* Overdue / Status Alert */}
        <div className="bg-white dark:bg-slate-800/80 p-4 sm:p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
              Attention
            </span>
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
              overdue > 0 
                ? 'bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400' 
                : 'bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400'
            }`}>
              {overdue > 0 ? (
                <AlertTriangle className="w-4 h-4" />
              ) : (
                <TrendingUp className="w-4 h-4" />
              )}
            </div>
          </div>
          <div className="mt-2 sm:mt-3 flex items-baseline gap-2">
            {overdue > 0 ? (
              <>
                <span className="text-2xl sm:text-3xl font-bold text-rose-600 dark:text-rose-400 tracking-tight">
                  {overdue}
                </span>
                <span className="text-xs text-rose-500 dark:text-rose-400 font-medium">
                  overdue
                </span>
              </>
            ) : (
              <>
                <span className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
                  {total > 0 && completed === total ? '100%' : `${percentage}%`}
                </span>
                <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                  {total > 0 && completed === total ? 'All done! 🎉' : 'On track'}
                </span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      {total > 0 && (
        <div className="bg-white dark:bg-slate-800/80 p-3 sm:p-4 rounded-xl border border-slate-200/80 dark:border-slate-800">
          <div className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-300 mb-2">
            <span>Overall Progress</span>
            <span className="text-indigo-600 dark:text-indigo-400 font-semibold">{percentage}% complete</span>
          </div>
          <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-700/60 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-indigo-500 via-indigo-600 to-emerald-500 transition-all duration-500 rounded-full"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
