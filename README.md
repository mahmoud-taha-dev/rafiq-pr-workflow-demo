# Rafiq — Git & GitHub Pull Request Workflow Demo

A practical repository for learning the weekly Pull Request workflow used in Rafiq Frontend Mentorship.

## Automatic Pull Request description

This repository uses GitHub's built-in Pull Request template:

`.github/pull_request_template.md`

When you open a new PR **in this repository**, GitHub automatically pre-fills the PR description with that Markdown template. You do not need to copy and paste it manually.

### How it works

1. Keep the template at `.github/pull_request_template.md` on the repository's default branch.
2. Push your feature branch to GitHub.
3. Open **Pull requests → New pull request**.
4. Select your head branch and the target branch.
5. GitHub loads the template into the PR description field.
6. Fill in the task details, Jam.dev links, screenshots, testing results, and checklist before creating the PR.

> The template is a static starting point. It does not inspect your code or generate a unique summary from the diff. The author must complete and verify the content.

## Weekly submission expectations

- Submit all tasks assigned for the week in one PR.
- Include a separate Jam.dev recording for every completed task.
- Add screenshots for UI tasks, including responsive views where relevant.
- Run lint, type checks, and the production build.
- Review your own diff before requesting mentor review.
- Explain incomplete work, blockers, and known issues honestly.

## Important distinction: template vs. AI-generated description

- **PR template (implemented here):** GitHub automatically inserts predefined sections and checklists into the description field.
- **AI-generated PR summary:** A tool or automation reads the branch diff and drafts a change-specific summary. This requires a separate integration or workflow; it is not provided by the Markdown template itself.

## Repository learning exercises

1. Open a normal PR and observe how GitHub pre-fills its description.
2. Complete the template as if you were submitting a week's work.
3. Review the changed files and commits before requesting review.
4. Practice identifying and resolving a merge conflict in the dedicated conflict exercise.

