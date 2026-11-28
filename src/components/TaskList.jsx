import React, { useMemo } from 'react';
import { TaskItem } from './TaskItem';
import { EmptyState } from './EmptyState';
import { isOverdue } from '../utils/date';

export function TaskList({
  todos,
  searchQuery,
  statusFilter,
  priorityFilter,
  categoryFilter,
  sortBy,
  onToggle,
  onEdit,
  onDelete,
  onDuplicate,
  onOpenNewTask,
  onResetFilters,
  onRestoreStarterTasks,
}) {
  // Filter and sort todos
  const filteredTodos = useMemo(() => {
    return todos
      .filter((todo) => {
        // Status filter
        if (statusFilter === 'active' && todo.completed) return false;
        if (statusFilter === 'completed' && !todo.completed) return false;

        // Priority filter
        if (priorityFilter !== 'all' && todo.priority !== priorityFilter) return false;

        // Category filter
        if (categoryFilter !== 'all' && todo.category !== categoryFilter) return false;

        // Search query
        if (searchQuery.trim()) {
          const query = searchQuery.toLowerCase().trim();
          const matchTitle = todo.title.toLowerCase().includes(query);
          const matchDesc = todo.description ? todo.description.toLowerCase().includes(query) : false;
          if (!matchTitle && !matchDesc) return false;
        }

        return true;
      })
      .sort((a, b) => {
        // Priority weight
        const priorityWeight = { high: 3, medium: 2, low: 1 };

        switch (sortBy) {
          case 'created-desc':
            return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
          case 'created-asc':
            return new Date(a.createdAt || 0) - new Date(b.createdAt || 0);
          case 'due-asc': {
            if (!a.dueDate) return 1;
            if (!b.dueDate) return -1;
            return new Date(a.dueDate) - new Date(b.dueDate);
          }
          case 'due-desc': {
            if (!a.dueDate) return 1;
            if (!b.dueDate) return -1;
            return new Date(b.dueDate) - new Date(a.dueDate);
          }
          case 'priority-desc':
            return (priorityWeight[b.priority] || 0) - (priorityWeight[a.priority] || 0);
          case 'priority-asc':
            return (priorityWeight[a.priority] || 0) - (priorityWeight[b.priority] || 0);
          case 'title-asc':
            return a.title.localeCompare(b.title);
          default:
            return 0;
        }
      });
  }, [todos, searchQuery, statusFilter, priorityFilter, categoryFilter, sortBy]);

  // Determine empty state type
  if (todos.length === 0) {
    return (
      <EmptyState
        type="empty"
        onOpenNewTask={onOpenNewTask}
        onRestoreStarterTasks={onRestoreStarterTasks}
      />
    );
  }

  if (filteredTodos.length === 0) {
    if (searchQuery.trim()) {
      return (
        <EmptyState
          type="search"
          searchQuery={searchQuery}
          onResetFilters={onResetFilters}
        />
      );
    }
    if (statusFilter === 'active') {
      return <EmptyState type="no-active" onOpenNewTask={onOpenNewTask} />;
    }
    if (statusFilter === 'completed') {
      return <EmptyState type="no-completed" />;
    }
    return (
      <EmptyState
        type="search"
        searchQuery="filters"
        onResetFilters={onResetFilters}
      />
    );
  }

  return (
    <div className="space-y-3">
      {filteredTodos.map((todo) => (
        <TaskItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
          onDuplicate={onDuplicate}
        />
      ))}
    </div>
  );
}
