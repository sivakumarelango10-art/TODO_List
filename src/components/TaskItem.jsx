import React, { useState } from 'react';
import { 
  Check, 
  Calendar, 
  Tag, 
  Edit3, 
  Trash2, 
  ChevronDown, 
  ChevronUp, 
  Clock, 
  AlertCircle,
  Copy,
  Briefcase,
  User,
  BookOpen,
  Heart,
  ShoppingCart
} from 'lucide-react';
import { PRIORITY_CONFIG, CATEGORIES } from '../constants';
import { formatDueDate, isOverdue } from '../utils/date';

// Category icon mapper
const CATEGORY_ICONS = {
  work: Briefcase,
  personal: User,
  study: BookOpen,
  health: Heart,
  shopping: ShoppingCart,
  general: Tag,
};

export function TaskItem({ 
  todo, 
  onToggle, 
  onEdit, 
  onDelete, 
  onDuplicate 
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const priorityInfo = PRIORITY_CONFIG[todo.priority] || PRIORITY_CONFIG.medium;
  const dueDateInfo = formatDueDate(todo.dueDate);
  const overdue = isOverdue(todo.dueDate, todo.completed);
  const categoryInfo = CATEGORIES.find((c) => c.id === todo.category) || CATEGORIES[CATEGORIES.length - 1];
  const CategoryIconComponent = CATEGORY_ICONS[todo.category] || Tag;

  return (
    <div
      className={`group relative bg-white dark:bg-slate-800/90 rounded-2xl border transition-all duration-200 overflow-hidden ${
        todo.completed
          ? 'border-slate-200/60 dark:border-slate-800/60 opacity-80 bg-slate-50/60 dark:bg-slate-800/40'
          : 'border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-md hover:border-slate-300 dark:hover:border-slate-700 hover:-translate-y-0.5'
      } ${priorityInfo.accent} border-l-[5px]`}
    >
      <div className="p-4 sm:p-5 flex items-start gap-3 sm:gap-4">
        {/* Animated Custom Checkbox */}
        <button
          type="button"
          onClick={() => onToggle(todo.id)}
          aria-label={todo.completed ? 'Mark task as incomplete' : 'Mark task as complete'}
          className={`mt-0.5 w-6 h-6 rounded-lg flex items-center justify-center transition-all duration-200 shrink-0 cursor-pointer ${
            todo.completed
              ? 'bg-emerald-500 text-white shadow-sm shadow-emerald-500/30 scale-95 ring-2 ring-emerald-500/20'
              : 'border-2 border-slate-300 dark:border-slate-600 hover:border-indigo-500 dark:hover:border-indigo-400 bg-transparent hover:scale-105'
          }`}
        >
          {todo.completed && <Check className="w-4 h-4 stroke-[3] animate-in zoom-in-50 duration-150" />}
        </button>

        {/* Task Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h4
              onClick={() => onToggle(todo.id)}
              className={`text-sm sm:text-base font-semibold select-none cursor-pointer leading-snug transition-all ${
                todo.completed
                  ? 'line-through text-slate-400 dark:text-slate-500'
                  : 'text-slate-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400'
              }`}
            >
              {todo.title}
            </h4>

            {/* Quick Actions (Always clean, accessible hover/focus) */}
            <div className="flex items-center gap-1 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus-within:opacity-100 transition-opacity shrink-0">
              {onDuplicate && (
                <button
                  type="button"
                  onClick={() => onDuplicate(todo)}
                  title="Duplicate task"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700/60 transition-colors cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => onEdit(todo)}
                title="Edit task"
                className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 transition-colors cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onDelete(todo)}
                title="Delete task"
                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Description / Notes (if present) */}
          {todo.description && (
            <div className="mt-1.5">
              <p
                className={`text-xs sm:text-sm text-slate-600 dark:text-slate-400 whitespace-pre-line leading-relaxed ${
                  !isExpanded ? 'line-clamp-2' : ''
                } ${todo.completed ? 'line-through text-slate-400 dark:text-slate-500' : ''}`}
              >
                {todo.description}
              </p>
              {todo.description.length > 120 && (
                <button
                  type="button"
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="mt-1 inline-flex items-center gap-0.5 text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                >
                  {isExpanded ? (
                    <>
                      <span>Show less</span>
                      <ChevronUp className="w-3 h-3" />
                    </>
                  ) : (
                    <>
                      <span>Show more</span>
                      <ChevronDown className="w-3 h-3" />
                    </>
                  )}
                </button>
              )}
            </div>
          )}

          {/* Metadata Badges: Priority, Due Date, Category, Completed timestamp */}
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {/* Priority Badge */}
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${priorityInfo.bg} ${priorityInfo.color} ${priorityInfo.border}`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${priorityInfo.dot}`}></span>
              <span>{priorityInfo.label}</span>
            </span>

            {/* Due Date Badge */}
            {dueDateInfo && (
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                  overdue
                    ? 'bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800/80 font-bold'
                    : dueDateInfo.status === 'today'
                    ? 'bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800/80 font-semibold'
                    : 'bg-slate-50 dark:bg-slate-700/50 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                }`}
              >
                {overdue ? (
                  <AlertCircle className="w-3 h-3 text-rose-500 animate-pulse" />
                ) : (
                  <Calendar className="w-3 h-3 text-slate-400" />
                )}
                <span>{dueDateInfo.label}</span>
              </span>
            )}

            {/* Category Badge with Icon */}
            {categoryInfo && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-700/60 text-slate-600 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700">
                <CategoryIconComponent className="w-3 h-3 text-slate-400" />
                <span>{categoryInfo.label}</span>
              </span>
            )}

            {/* Completed timestamp if completed */}
            {todo.completed && todo.completedAt && (
              <span className="text-[11px] text-slate-400 dark:text-slate-500 flex items-center gap-1 ml-auto">
                <Clock className="w-3 h-3" />
                <span>
                  Done {new Date(todo.completedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                </span>
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
