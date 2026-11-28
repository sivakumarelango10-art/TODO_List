/**
 * Format due date with humanized relative labels (Today, Tomorrow, Overdue, etc.)
 */
export function formatDueDate(dateString) {
  if (!dateString) return null;

  try {
    const target = new Date(dateString + 'T00:00:00');
    if (isNaN(target.getTime())) return null;

    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const targetDay = new Date(target.getFullYear(), target.getMonth(), target.getDate());

    const diffDays = Math.round((targetDay - today) / (1000 * 60 * 60 * 24));

    if (diffDays < 0) {
      return {
        label: `${Math.abs(diffDays)}d overdue`,
        status: 'overdue',
        text: target.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
      };
    }
    if (diffDays === 0) {
      return {
        label: 'Due Today',
        status: 'today',
        text: 'Today',
      };
    }
    if (diffDays === 1) {
      return {
        label: 'Tomorrow',
        status: 'tomorrow',
        text: 'Tomorrow',
      };
    }
    if (diffDays <= 6) {
      return {
        label: target.toLocaleDateString(undefined, { weekday: 'short' }),
        status: 'upcoming',
        text: target.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
      };
    }

    return {
      label: target.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }),
      status: 'normal',
      text: target.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
    };
  } catch {
    return null;
  }
}

export function isOverdue(dateString, isCompleted) {
  if (!dateString || isCompleted) return false;
  try {
    const target = new Date(dateString + 'T00:00:00');
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return target < today;
  } catch {
    return false;
  }
}
