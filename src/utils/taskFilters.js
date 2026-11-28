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
 * Filters tasks using the board's search and filter controls.
 *
 * @param {Task[]} tasks
 * @param {{
 *   status?: TaskStatus | "all",
 *   assignee?: string | "all",
 *   search?: string,
 *   dueBefore?: string,
 *   overdueOnly?: boolean
 * }} filters
 * @param {Date} [now] - Injectable clock for predictable overdue checks.
 * @returns {Task[]}
 */
export function filterTasks(tasks, filters = {}, now = new Date()) {
  const {
    status = "all",
    assignee = "all",
    search = "",
    dueBefore,
    overdueOnly = false,
  } = filters;

  const normalizedSearch = search.trim().toLocaleLowerCase();
  const today = toDateOnly(now);

  return tasks.filter((task) => {
    const matchesStatus = status === "all" || task.status === status;
    const matchesAssignee =
      assignee === "all" || task.assignee === assignee;

    const searchableText = [task.title, ...(task.labels ?? [])]
      .join(" ")
      .toLocaleLowerCase();
    const matchesSearch =
      !normalizedSearch || searchableText.includes(normalizedSearch);

    const hasDueDate = Boolean(task.dueDate);
    const matchesDueBefore =
      !dueBefore || (hasDueDate && task.dueDate <= dueBefore);
    const matchesOverdue =
      !overdueOnly ||
      (hasDueDate && task.dueDate < today && task.status !== "done");

    return (
      matchesStatus &&
      matchesAssignee &&
      matchesSearch &&
      matchesDueBefore &&
      matchesOverdue
    );
  });
}

/**
 * Converts a Date to YYYY-MM-DD using local calendar values.
 *
 * @param {Date} date
 * @returns {string}
 */
function toDateOnly(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

/**
 * Sorts a new array by due date, keeping tasks without a due date last.
 * The original array is never mutated.
 *
 * @param {Task[]} tasks
 * @returns {Task[]}
 */
export function sortTasksByDueDate(tasks) {
  return [...tasks].sort((first, second) => {
    if (!first.dueDate && !second.dueDate) return 0;
    if (!first.dueDate) return 1;
    if (!second.dueDate) return -1;

    return first.dueDate.localeCompare(second.dueDate);
  });
}
