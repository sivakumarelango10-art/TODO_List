import React, { useState, useEffect, useRef } from 'react';
import { Plus } from 'lucide-react';
import { useTodos } from './hooks/useTodos';
import { useTheme } from './hooks/useTheme';
import { Header } from './components/Header';
import { StatsCards } from './components/StatsCards';
import { FilterBar } from './components/FilterBar';
import { TaskList } from './components/TaskList';
import { TaskModal } from './components/TaskModal';
import { ConfirmModal } from './components/ConfirmModal';
import { ShortcutsModal } from './components/ShortcutsModal';
import { BackupModal } from './components/BackupModal';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const {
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
  } = useTodos();

  // Search and Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState('created-desc');

  // Modal States
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const [confirmModalConfig, setConfirmModalConfig] = useState({
    isOpen: false,
    title: '',
    message: '',
    confirmText: 'Confirm',
    onConfirm: () => {},
    isDanger: true,
  });

  const [isShortcutsOpen, setIsShortcutsOpen] = useState(false);
  const [isBackupOpen, setIsBackupOpen] = useState(false);

  const searchInputRef = useRef(null);

  // Global Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      const activeTag = document.activeElement?.tagName.toLowerCase();
      const isInputActive = activeTag === 'input' || activeTag === 'textarea';

      // Global 'N' for new task (when not typing in an input)
      if ((e.key === 'n' || e.key === 'N') && !isInputActive && !isTaskModalOpen && !isBackupOpen && !isShortcutsOpen) {
        e.preventDefault();
        setEditingTask(null);
        setIsTaskModalOpen(true);
      }

      // '/' to focus search input
      if (e.key === '/' && !isInputActive && !isTaskModalOpen) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }

      // '?' for keyboard shortcuts
      if (e.key === '?' && !isInputActive) {
        e.preventDefault();
        setIsShortcutsOpen(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isTaskModalOpen, isBackupOpen, isShortcutsOpen]);

  // Open New Task Modal
  const handleOpenNewTask = () => {
    setEditingTask(null);
    setIsTaskModalOpen(true);
  };

  // Open Edit Task Modal
  const handleOpenEditTask = (todo) => {
    setEditingTask(todo);
    setIsTaskModalOpen(true);
  };

  // Duplicate Task
  const handleDuplicateTask = (todo) => {
    addTask({
      title: `${todo.title} (Copy)`,
      description: todo.description,
      priority: todo.priority,
      dueDate: todo.dueDate,
      category: todo.category,
    });
  };

  // Save Task (Add or Edit)
  const handleSaveTask = (taskData) => {
    if (editingTask) {
      editTask(editingTask.id, taskData);
    } else {
      addTask(taskData);
    }
  };

  // Delete Single Task with Confirmation
  const handleDeleteTaskClick = (todo) => {
    setConfirmModalConfig({
      isOpen: true,
      title: 'Delete Task',
      message: `Are you sure you want to delete "${todo.title}"? This cannot be undone.`,
      confirmText: 'Delete',
      isDanger: true,
      onConfirm: () => deleteTask(todo.id),
    });
  };

  // Clear Completed with Confirmation
  const handleClearCompletedClick = () => {
    setConfirmModalConfig({
      isOpen: true,
      title: 'Clear Completed Tasks',
      message: `Are you sure you want to permanently remove all ${stats.completed} completed tasks?`,
      confirmText: 'Clear All Completed',
      isDanger: true,
      onConfirm: () => clearCompleted(),
    });
  };

  // Delete All Tasks with Confirmation
  const handleDeleteAllClick = () => {
    setConfirmModalConfig({
      isOpen: true,
      title: 'Delete All Tasks',
      message: `Warning: This will permanently delete all ${stats.total} tasks from your device storage.`,
      confirmText: 'Yes, Delete Everything',
      isDanger: true,
      onConfirm: () => deleteAllTasks(),
    });
  };

  // Reset Filters
  const handleResetFilters = () => {
    setSearchQuery('');
    setStatusFilter('all');
    setPriorityFilter('all');
    setCategoryFilter('all');
  };

  return (
    <div className="relative min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200">
      {/* Ambient background glows for SaaS aesthetic */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-b from-indigo-500/10 via-violet-500/5 to-transparent blur-3xl rounded-full"></div>
        <div className="absolute top-1/3 -left-40 w-[400px] h-[400px] bg-blue-500/5 dark:bg-indigo-600/5 blur-3xl rounded-full"></div>
        <div className="absolute bottom-10 -right-40 w-[400px] h-[400px] bg-emerald-500/5 dark:bg-emerald-600/5 blur-3xl rounded-full"></div>
      </div>

      {/* Navigation Header */}
      <Header
        theme={theme}
        toggleTheme={toggleTheme}
        onOpenNewTask={handleOpenNewTask}
        onOpenShortcuts={() => setIsShortcutsOpen(true)}
        onOpenBackup={() => setIsBackupOpen(true)}
      />

      {/* Main Content Area */}
      <main className="relative z-10 flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
        {/* Statistics Dashboard */}
        <StatsCards stats={stats} />

        {/* Toolbar: Search, Filters, Sort & Actions */}
        <FilterBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          priorityFilter={priorityFilter}
          setPriorityFilter={setPriorityFilter}
          categoryFilter={categoryFilter}
          setCategoryFilter={setCategoryFilter}
          sortBy={sortBy}
          setSortBy={setSortBy}
          stats={stats}
          onClearCompleted={handleClearCompletedClick}
          onDeleteAll={handleDeleteAllClick}
          searchInputRef={searchInputRef}
        />

        {/* Task List */}
        <section aria-label="Task list">
          <TaskList
            todos={todos}
            searchQuery={searchQuery}
            statusFilter={statusFilter}
            priorityFilter={priorityFilter}
            categoryFilter={categoryFilter}
            sortBy={sortBy}
            onToggle={toggleTask}
            onEdit={handleOpenEditTask}
            onDelete={handleDeleteTaskClick}
            onDuplicate={handleDuplicateTask}
            onOpenNewTask={handleOpenNewTask}
            onResetFilters={handleResetFilters}
            onRestoreStarterTasks={restoreStarterTasks}
          />
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-6 border-t border-slate-200/80 dark:border-slate-900 text-center text-xs text-slate-500 dark:text-slate-400">
        <p>
          TaskFlow • Fully private & client-side • Persistent in Browser LocalStorage
        </p>
      </footer>

      {/* Floating Action Button (FAB) for Mobile Viewports */}
      <button
        onClick={handleOpenNewTask}
        title="Add new task"
        aria-label="Add new task"
        className="sm:hidden fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-gradient-to-tr from-indigo-600 to-violet-600 text-white flex items-center justify-center shadow-lg shadow-indigo-600/40 active:scale-95 transition-transform cursor-pointer"
      >
        <Plus className="w-6 h-6 stroke-[2.5]" />
      </button>

      {/* Modals */}
      <TaskModal
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
        onSave={handleSaveTask}
        initialTask={editingTask}
      />

      <ConfirmModal
        isOpen={confirmModalConfig.isOpen}
        onClose={() => setConfirmModalConfig((prev) => ({ ...prev, isOpen: false }))}
        onConfirm={confirmModalConfig.onConfirm}
        title={confirmModalConfig.title}
        message={confirmModalConfig.message}
        confirmText={confirmModalConfig.confirmText}
        isDanger={confirmModalConfig.isDanger}
      />

      <ShortcutsModal
        isOpen={isShortcutsOpen}
        onClose={() => setIsShortcutsOpen(false)}
      />

      <BackupModal
        isOpen={isBackupOpen}
        onClose={() => setIsBackupOpen(false)}
        todos={todos}
        onImport={importTasks}
      />
    </div>
  );
}
