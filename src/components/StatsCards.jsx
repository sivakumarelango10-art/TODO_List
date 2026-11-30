import React from 'react';
import { 
  CheckCircle2, 
  CircleDashed, 
  Layers, 
  AlertTriangle,
  TrendingUp,
  Sparkles,
  Flame
} from 'lucide-react';

export function StatsCards({ stats }) {
  const { total, completed, pending, overdue, percentage, highPriorityCount } = stats;

  // Determine dynamic greeting based on hour
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="space-y-4">
      {/* Welcome Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1 pb-1">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <span>{greeting}!</span>
            <span className="inline-block animate-wave origin-[70%_70%]">👋</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            {total === 0 
              ? 'Your slate is clean. Add your first goal to get started!' 
              : completed === total 
              ? 'Incredible! You have completed all your tasks for today. 🎉'
              : pending === 1
              ? 'Just 1 pending task remaining. You are almost there!'
              : `You have ${pending} tasks in progress • ${percentage}% of all tasks completed`}
          </p>
        </div>

        {total > 0 && (
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-indigo-50/80 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/50 text-indigo-700 dark:text-indigo-300 self-start sm:self-auto text-xs font-semibold shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-indigo-500 animate-spin-slow" />
            <span>{percentage}% Done</span>
          </div>
        )}
      </div>

      {/* Top Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* Total Tasks */}
        <div className="group relative bg-white dark:bg-slate-800/90 p-4 sm:p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-md transition-all duration-200 overflow-hidden hover:-translate-y-0.5">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 to-indigo-600"></div>
          <div className="flex items-center justify-between">
            <span className="text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400">
              Total Tasks
            </span>
            <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 flex items-center justify-center text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform">
              <Layers className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {total}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              {total === 1 ? 'task' : 'tasks'}
            </span>
          </div>
        </div>

        {/* Pending Tasks */}
        <div className="group relative bg-white dark:bg-slate-800/90 p-4 sm:p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-md transition-all duration-200 overflow-hidden hover:-translate-y-0.5">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 to-amber-600"></div>
          <div className="flex items-center justify-between">
            <span className="text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400">
              Pending
            </span>
            <div className="w-9 h-9 rounded-xl bg-amber-50 dark:bg-amber-950/60 flex items-center justify-center text-amber-600 dark:text-amber-400 group-hover:scale-110 transition-transform">
              <CircleDashed className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-extrabold text-amber-600 dark:text-amber-400 tracking-tight">
              {pending}
            </span>
            {highPriorityCount > 0 && (
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400 font-bold border border-rose-200 dark:border-rose-900/60 flex items-center gap-1">
                <Flame className="w-3 h-3 text-rose-500 inline" />
                {highPriorityCount} urgent
              </span>
            )}
          </div>
        </div>

        {/* Completed Tasks */}
        <div className="group relative bg-white dark:bg-slate-800/90 p-4 sm:p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-md transition-all duration-200 overflow-hidden hover:-translate-y-0.5">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 to-emerald-600"></div>
          <div className="flex items-center justify-between">
            <span className="text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400">
              Completed
            </span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 flex items-center justify-center text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 tracking-tight">
              {completed}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              ({percentage}%)
            </span>
          </div>
        </div>

        {/* Overdue / Attention Alert */}
        <div className="group relative bg-white dark:bg-slate-800/90 p-4 sm:p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-md transition-all duration-200 overflow-hidden hover:-translate-y-0.5">
          <div className={`absolute top-0 left-0 right-0 h-1 ${
            overdue > 0 
              ? 'bg-gradient-to-r from-rose-500 to-rose-600' 
              : 'bg-gradient-to-r from-violet-500 to-indigo-600'
          }`}></div>
          <div className="flex items-center justify-between">
            <span className="text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400">
              {overdue > 0 ? 'Overdue Action' : 'Productivity'}
            </span>
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform ${
              overdue > 0 
                ? 'bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400' 
                : 'bg-violet-50 dark:bg-violet-950/60 text-violet-600 dark:text-violet-400'
            }`}>
              {overdue > 0 ? (
                <AlertTriangle className="w-4 h-4 animate-bounce" />
              ) : (
                <TrendingUp className="w-4 h-4" />
              )}
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            {overdue > 0 ? (
              <>
                <span className="text-2xl sm:text-3xl font-extrabold text-rose-600 dark:text-rose-400 tracking-tight">
                  {overdue}
                </span>
                <span className="text-xs text-rose-500 dark:text-rose-400 font-bold uppercase tracking-wider">
                  needs focus
                </span>
              </>
            ) : (
              <>
                <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  {total > 0 && completed === total ? '100%' : `${percentage}%`}
                </span>
                <span className="text-xs text-emerald-600 dark:text-emerald-400 font-bold">
                  {total > 0 && completed === total ? 'All done! 🎉' : 'On track 🚀'}
                </span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Progress Bar with Enhanced Styling */}
      {total > 0 && (
        <div className="bg-white dark:bg-slate-800/90 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
            <span className="flex items-center gap-1.5">
              <span>Overall Completion Rate</span>
              <span className="text-slate-400 font-normal">({completed} of {total})</span>
            </span>
            <span className="text-indigo-600 dark:text-indigo-400 font-bold">{percentage}%</span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-slate-100 dark:bg-slate-700/60 overflow-hidden p-0.5">
            <div 
              className="h-full bg-gradient-to-r from-indigo-500 via-violet-500 to-emerald-500 transition-all duration-700 rounded-full"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
