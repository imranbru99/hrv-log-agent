# Beat Gap

Beat Gap is a personal log for two numbers you type. You set a baseline in milliseconds. Later you type an HRV number you read off your own device. There is no device connection.

The `BEAT_GAP` job files today minus that baseline. If today is 20 or more milliseconds below the baseline, the stored line is: Share this number with a clinician if you want. Otherwise the stored line is: Within 20 ms of the baseline you set.

That sentence is not a diagnosis. Beat Gap does not diagnose stress, and it does not explain why a number moved.

`gapEnabled` controls the job. When the flag is on, `BEAT_GAP` rewrites the stored gap from the reading and the current baseline. When it is off, the job records a skip and leaves the stored gap unchanged. Saving a reading still queues the job.

Staff can run the admin desk. Staff cannot edit roles and cannot delete accounts. Those two actions are refused in the server actions for any session that is not an admin.

The seeded member log uses a baseline of 60 ms, a reading of 35 ms (gap -25, share line), and a reading of 55 ms (gap -5, within line).

Website: https://imrandev.bd

## Features

- **Baseline field.** One whole number in milliseconds, plus a short note about why you chose it.
- **Reading field.** The HRV number you read, the day, and a label for the screen you looked at.
- **BEAT_GAP job.** Files today minus baseline. Run it with npm run jobs or the admin jobs button.
- **gapEnabled.** When the flag is off, the job skips and leaves any stored gap unchanged.
- **Two sentences.** A share sentence when today is 20 ms or more below baseline. The within sentence otherwise.
- **Mint ticks.** A scale of the numbers you typed. Graphite marks the readings that received the share sentence.
- **CSV.** Download the day, the milliseconds, the baseline used, the gap, and the sentence.
- **Notices.** An in-app note the first time a reading newly receives the share sentence, if you leave that preference on.
- **Journal.** Essays on typing a number, choosing a baseline, and reading the two worked examples.
- **Roles.** Admins edit roles and delete accounts. Staff cannot. Members keep their own log.

## Stack

Next.js 15, TypeScript, Tailwind CSS, Prisma, SQLite, bcryptjs, and jose. Roles are ADMIN, STAFF, and USER. Sessions are HS256 JWTs in an httpOnly cookie. The only job type is `BEAT_GAP`. There is no Redis, email delivery, checkout, file upload, or live model.

## Setup

```bash
cd apps/hrv-log-agent
npm install
npx prisma migrate deploy
npm run db:seed
npm run build
npm run jobs
```

`npm run jobs` processes due `BEAT_GAP` rows from the command line. The admin jobs page has a Run due jobs button that does the same work. A seeded job sits two weeks ahead so the queue is not empty after setup.

## Logins

| Role | Email | Password |
| --- | --- | --- |
| Admin | admin@beatgap.test | Admin12345! |
| Staff | staff@beatgap.test | Staff12345! |
| Member | user@beatgap.test | User12345! |

## Pages

Public: `/`, `/about`, `/features`, `/how-it-works`, `/gap`, `/numbers`, `/record`, `/pricing`, `/blog`, `/blog/[slug]`, `/faq`, `/contact`, `/login`, `/register`, `/privacy`, `/terms`, `/disclaimer`, `/accessibility`, `/server-error`.

Desk: `/dashboard`, `/baseline`, `/readings`, `/readings/new`, `/readings/[id]`, `/readings/[id]/edit`, `/gaps`, `/gaps/[id]`, `/share`, `/within`, `/calendar`, `/scale`, `/export`, `/guide`, `/notifications`, `/profile`, `/settings`.

Admin: `/admin`, `/admin/readings`, `/admin/readings/new`, `/admin/readings/[id]`, `/admin/readings/[id]/edit`, `/admin/baselines`, `/admin/gaps`, `/admin/gaps/[id]`, `/admin/users`, `/admin/users/new`, `/admin/users/[id]`, `/admin/roles`, `/admin/roles/[id]`, `/admin/permissions`, `/admin/jobs`, `/admin/jobs/[id]`, `/admin/audit`, `/admin/settings`, `/admin/blog`, `/admin/blog/new`, `/admin/blog/[id]`, `/admin/contacts`, `/admin/contacts/[id]`, `/admin/notifications`, `/admin/testimonials`, `/admin/pricing`, `/admin/media`, `/admin/export`.

Also `/forbidden` and CSV at `/api/readings/export`. There is no `/500` route.

## Contact
Imran Ahmed
Email: me@imrandev.bd
GitHub: https://github.com/imranbru99
