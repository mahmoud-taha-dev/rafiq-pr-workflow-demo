/**
 * Task filtering utilities used by the Taskly-style task board.
 *
 * This module intentionally has no framework dependencies so it can be reused
 * by a React page, a server handler, or a small Node.js script.
 */

/**
 * @typedef {"todo" | "in-progress" | "done"} TaskStatus
 *
 * @typedef {Object} Task
 * @property {string} id
 * @property {string} title
 * @property {TaskStatus} status
 * @property {string} assignee
 * @property {string} [dueDate] - ISO date (YYYY-MM-DD).
 * @property {string[]} [labels]
 */

/**
 * Returns tasks matching the selected status and assignee.
 *
 * @param {Task[]} tasks
 * @param {{ status?: TaskStatus | "all", assignee?: string | "all" }} filters
 * @returns {Task[]}
 */
export function filterTasks(tasks, filters = {}) {
  const { status = "all", assignee = "all" } = filters;

  return tasks.filter((task) => {
    const matchesStatus = status === "all" || task.status === status;
    const matchesAssignee =
      assignee === "all" || task.assignee === assignee;

    return matchesStatus && matchesAssignee;
  });
}

/**
 * Sorts a new array by due date, keeping tasks without a due date last.
 *
 * @param {Task[]} tasks
 * @returns {Task[]}
 */
export function sortTasksByDueDate(tasks) {
  return [...tasks].sort((first, second) => {
    if (!first.dueDate) return 1;
    if (!second.dueDate) return -1;

    return first.dueDate.localeCompare(second.dueDate);
  });
}
