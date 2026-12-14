# Northside Sports Club (BS-A1)

Responsive one-page website for a sports club, built with Angular and Bootstrap 5. It presents the club's activities, weekly schedule, coaches and a contact form. All data is static.

## Tech stack

- Angular (standalone components, signals, built-in control flow)
- Bootstrap 5 (grid, components and utilities) with Popper
- SCSS
- pnpm

## Installation and run

Requirements: Node.js LTS, pnpm and Angular CLI.

```
pnpm install
pnpm start
```

The app is served at http://localhost:4200.

Other scripts:

```
pnpm build
pnpm test
```

## Component structure

```
src/app
├── app.ts / app.html      Root component, composes the page
├── components
│   ├── navbar             Fixed responsive navbar with collapsing menu
│   ├── hero               Headline, call to action and club stats
│   ├── activities         Grid of activity cards
│   ├── schedule           Responsive weekly timetable
│   ├── coaches            Grid of coach cards
│   ├── contact            Contact details and validated form
│   └── footer             Footer with links
└── data
    ├── activities.ts      Static activities
    ├── schedule.ts        Static timetable
    └── coaches.ts         Static coaches
```

Each section is a standalone component. Content lives in the `data` folder, so the templates only render it with `@for`.

## Responsive design

- Bootstrap grid breakpoints: 1 column on mobile, 2 on tablet, 3-4 on desktop.
- The navbar collapses into a hamburger menu below `lg`.
- The schedule table scrolls horizontally on small screens.
- Animations are disabled for users who prefer reduced motion.

## Use of AI and external code

The source code of this project was generated with the help of an AI assistant (Claude, by Anthropic), as required to be declared by the assignment. The project structure and the Angular and Bootstrap code come from that assistance and were reviewed by the author. The names, texts and data are fictional.

Documentation used: [Angular](https://angular.dev) and [Bootstrap](https://getbootstrap.com/docs).
