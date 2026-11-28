/**
 * Shared task summary used to demonstrate a Git merge conflict.
 */
export function getTaskSummary(task) {
  return `${task.title} — ${task.status.toUpperCase()}`;
}
