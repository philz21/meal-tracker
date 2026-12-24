# Calpal
 
![CI](https://github.com/philz21/meal-tracker/actions/workflows/ci.yml/badge.svg)
 
A meal planner and tracker for people trying to put on size. Plan your meals for the day, see exactly what's left to hit your calorie and protein targets, and get a countdown to your next meal so none get skipped.
 
**Live app:** [meal-tracker-gray.vercel.app](https://meal-tracker-gray.vercel.app). Works on desktop and installs to your phone's home screen.
 
<p>
  <img src="docs/screenshots/today-mobile.png" alt="Today screen on a phone" width="260" />
  <img src="docs/screenshots/plan-mobile.png" alt="Meal plan screen on a phone" width="260" />
  <img src="docs/screenshots/add_meal-mobile.png" alt="Add meal screen on a phone" width="260" />
  <img src="docs/screenshots/goals-mobile.png" alt="Goals screen on a phone" width="260" />
</p>
 
<img src="docs/screenshots/today-desktop.png" alt="Today screen on desktop, in two columns" width="800" />
 
## Why I built it
 
As a tall lifter trying to fill out my frame, putting on muscle means eating a lot of food, often. I kept missing meals and losing track of how close I was to my targets, and working out macros by hand got old quickly. Calpal is the tool I wanted: it tells me what to eat, when, and how much is left. It's also my first app built with React, TypeScript and Next.js.
 
## Features
 
- **Today dashboard:** a countdown to your next meal (or how overdue it is), calories eaten vs target, protein / carbs / fat progress, and a one-tap meal list
- **Meal plan editor:** add, edit and delete meals with validation; meals are kept in time order
- **Goals calculator:** daily calorie and macro targets worked out from your height, weight, age, activity level and bulking pace
- **Daily log:** logged meals reset each day; your plan and goals stay
- **Responsive:** single column on phones, two columns on desktop
- **Installable (PWA):** opens full screen from your home screen, like a native app
 
## Tech stack
 
| Area | Tools |
|---|---|
| Framework | [Next.js](https://nextjs.org) (App Router), [React](https://react.dev) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Storage | Browser localStorage |
| Testing | [Vitest](https://vitest.dev) |
| CI | GitHub Actions (lint, test and build on every push and pull request) |
| Hosting | Vercel (production on `main`, preview deployments for pull requests) |
 
## How it works
 
**Targets.** Resting calories are estimated with the Mifflin-St Jeor formula, multiplied by an activity factor, plus a daily surplus for the chosen bulking pace (+250, +500 or +750 kcal). Protein is set at 1.8 g per kg of bodyweight, fat at 25% of calories, and carbs make up the rest.
 
**Data.** Three things are saved in the browser, each in one place only:
 
| Key | Holds | Resets |
|---|---|---|
| `meal-tracker:plan` | Your planned meals (name, time, macros) | Never |
| `meal-tracker:log:YYYY-MM-DD` | IDs of the meals logged today | Daily (new key each day) |
| `meal-tracker:profile` | Your stats from the Goals page | Never |
 
Totals and targets are always calculated from this data rather than stored, so they can't get out of sync. The Today screen subscribes to storage with `useSyncExternalStore`, so changes made on the Plan or Goals pages show up straight away.
 
**Structure.**
 
```
app/          Pages (Today, Plan, Goals), the shared layout and the PWA manifest
components/   UI: one "brain" component per page that owns the state,
              plus display components that receive props and report clicks
lib/          Plain TypeScript with no UI: types, storage, calculations,
              and their unit tests (*.test.ts)
```
 
## Running it locally
 
You'll need [Node.js](https://nodejs.org) 24 or later.
 
```bash
git clone https://github.com/philz21/meal-tracker.git
cd meal-tracker
npm install
npm run dev
```

 
Then open [http://localhost:3000](http://localhost:3000).
 
| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm test` | Run the unit tests once |
| `npm run test:watch` | Re-run the tests on every save |
| `npm run lint` | Check the code with ESLint |
| `npm run build` | Create a production build |
 
## Testing
 
The core logic in `lib/` is made of pure functions, so it's unit tested with Vitest: target calculations, daily totals, next-meal selection and time formatting, including edge cases like midnight, empty lists and every meal logged. GitHub Actions runs lint, the tests and a production build on every push and pull request, and changes are merged into `main` through pull requests once the checks pass.
 
## What I learned
 
- Breaking a UI into reusable, typed React components, and keeping state in one place (lifting state up)
- The difference between server and client components in Next.js, and why prerendering complained about `new Date()`
- Keeping data and calculations in `lib/` separate from the UI, which made them easy to test
- Updating state immutably, and debugging stale state when a cached page didn't pick up saved changes
- Following React's lint rules instead of working around them, which fixed a visible flicker on load
- Setting up CI and working through branches and pull requests, so broken code never reaches the live site
 
## Roadmap
 
- [ ] PostgreSQL database and user accounts, so data syncs across devices
- [ ] Food search with the Open Food Facts API instead of typing macros in by hand
- [ ] Weekly weigh-ins with a trend chart and target suggestions
- [ ] Push notification reminders for upcoming meals
- [ ] Playwright end-to-end tests
 
## Author
 
**Philip Afrane**: [GitHub](https://github.com/philz21)
