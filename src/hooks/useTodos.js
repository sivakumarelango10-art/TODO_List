import { useMemo, useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { INITIAL_TODOS } from '../constants';
import { fireSuccessConfetti } from '../utils/confetti';
import { isOverdue } from '../utils/date';

const STORAGE_KEY = 'taskflow_todos_store_v1';

export function useTodos() {
  const [todos, setTodos] = useLocalStorage(STORAGE_KEY, INITIAL_TODOS);

  // Add Task
  const addTask = useCallback((taskData) => {
    if (!taskData.title?.trim()) return null;

    const newTask = {
      id: typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `task-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      title: taskData.title.trim(),
      description: (taskData.description || '').trim(),
      priority: taskData.priority || 'medium',
      dueDate: taskData.dueDate || '',
      category: taskData.category || 'general',
      completed: false,
      createdAt: new Date().toISOString(),
      completedAt: null,
    };

    setTodos((prev) => [newTask, ...prev]);
    return newTask;
  }, [setTodos]);

  // Edit Task
  const editTask = useCallback((id, updates) => {
    setTodos((prev) =>
      prev.map((todo) => {
        if (todo.id !== id) return todo;
        return {
          ...todo,
          ...updates,
          title: updates.title !== undefined ? updates.title.trim() : todo.title,
          description: updates.description !== undefined ? updates.description.trim() : todo.description,
          updatedAt: new Date().toISOString(),
        };
      })
    );
  }, [setTodos]);

  // Toggle Task Completion
  const toggleTask = useCallback((id) => {
    setTodos((prev) =>
      prev.map((todo) => {
        if (todo.id !== id) return todo;
        const willBeCompleted = !todo.completed;
        if (willBeCompleted) {
          fireSuccessConfetti();
        }
        return {
          ...todo,
          completed: willBeCompleted,
          completedAt: willBeCompleted ? new Date().toISOString() : null,
        };
      })
    );
  }, [setTodos]);

  // Delete Task
  const deleteTask = useCallback((id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }, [setTodos]);

  // Clear Completed Tasks
  const clearCompleted = useCallback(() => {
    setTodos((prev) => prev.filter((todo) => !todo.completed));
  }, [setTodos]);

  // Delete All Tasks
  const deleteAllTasks = useCallback(() => {
    setTodos([]);
  }, [setTodos]);

  // Restore Starter Tasks
  const restoreStarterTasks = useCallback(() => {
    setTodos(INITIAL_TODOS);
  }, [setTodos]);

  // Import Tasks from JSON
  const importTasks = useCallback((imported) => {
    if (!Array.isArray(imported)) {
      throw new Error('Invalid format: Expected a JSON array of tasks');
    }
    const sanitized = imported
      .filter((t) => t && typeof t.title === 'string' && t.title.trim().length > 0)
      .map((t) => ({
        id: t.id || `task-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
        title: t.title.trim(),
        description: typeof t.description === 'string' ? t.description.trim() : '',
        priority: ['low', 'medium', 'high'].includes(t.priority) ? t.priority : 'medium',
        dueDate: typeof t.dueDate === 'string' ? t.dueDate : '',
        category: typeof t.category === 'string' ? t.category : 'general',
        completed: Boolean(t.completed),
        createdAt: t.createdAt || new Date().toISOString(),
        completedAt: t.completedAt || (t.completed ? new Date().toISOString() : null),
      }));

    setTodos(sanitized);
    return sanitized.length;
  }, [setTodos]);

  // Statistics Calculation
  const stats = useMemo(() => {
    const total = todos.length;
    const completed = todos.filter((t) => t.completed).length;
    const pending = total - completed;
    const overdue = todos.filter((t) => isOverdue(t.dueDate, t.completed)).length;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

    const highPriorityCount = todos.filter((t) => !t.completed && t.priority === 'high').length;

    return {
      total,
      completed,
      pending,
      overdue,
      percentage,
      highPriorityCount,
    };
  }, [todos]);

  return {
    todos,
    stats,
    addTask,
    editTask,
    toggleTask,
    deleteTask,
    clearCompleted,
    deleteAllTasks,
    restoreStarterTasks,
    importTasks,
  };
}
