# GuardDesk IT support portal

GuardDesk is an individual CIS4526 Scrum planning case study by Jose Chaviano. The deployed increment is a browser-only ticket-management prototype with fictional demonstration requests.

## Working prototype

Create and validate tickets, list the queue, search and filter requests, assign a request, update its status, add work notes, calculate response-target flags, view queue totals, export a spreadsheet-safe CSV, and save a JSON backup. Tickets persist in this browser through localStorage. The layout supports small screens and uses native keyboard-accessible forms and dialogs.

## Boundaries

This prototype has no authentication, server, shared database, tenant isolation, or production audit trail. Use fictional information only. The full product backlog plans those capabilities separately. Browser-side status and assignee controls demonstrate workflow behavior and do not enforce access authorization. Response targets use elapsed hours and represent configurable demonstration assumptions.

## Local verification

Requires Node.js 22 or newer, with no package installation.

```sh
npm test
npm run build
```

Serve `dist/` with any static development server. Opening the HTML through a file URL may block JavaScript modules.

## Story traceability

The demo implements US-01 through US-12, US-18, US-19, and US-21 in the accompanying backlog. US-06 and US-22 require browser verification. US-23 is the test/build workflow and US-24 is the Pages deployment. US-13 through US-17 and US-20 remain product backlog items.

The 20 automated checks in `tests/core.test.mjs` cover acceptance rules, invalid inputs, filter combinations, status changes, immutable notes, response-target boundaries, reconciled queue totals, and CSV formula-injection protection.

## Continuous delivery

`.github/workflows/pages.yml` runs tests, builds the four static files, uploads a Pages artifact, and deploys only after a successful build. Enable GitHub Pages with **GitHub Actions** as the source in the repository settings. Deployment permissions are limited to the deployment job.

## Academic project scope

The report and workbook distinguish the implemented prototype, the planned four-sprint product roadmap, and explicitly simulated review/burndown examples. The roadmap is a planning exercise. Its dates and example metrics do not claim that four real sprints or stakeholder meetings took place.

## References

- [The Scrum Guide](https://scrumguides.org/scrum-guide.html)
- [GitHub Pages custom workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
