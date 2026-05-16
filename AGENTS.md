# AGENTS.md

## Project

This project is a learning-oriented calendar app inspired by TimeTree.

The user wants to learn how to build the app, not only receive completed code.
Prioritize explanations, small steps, and maintainable implementation.

---

## Tech Stack

- Frontend: React + TypeScript + Vite
- UI: Tailwind CSS
- Backend: Cloudflare Workers
- DB: IndexedDB in browser
- IndexedDB helper: Dexie is allowed
- Target browser: Google Chrome
- Auth: none for now; design so auth can be added later

---

## Primary Goal

Build a usable local-first calendar app while teaching the user enough to write similar code independently.

---

## Learning Policy

Do not silently generate large amounts of code.

For each meaningful change:

1. Explain what will be changed
2. Show the relevant file path
3. Implement the smallest working step
4. Explain the important TypeScript / React concept used
5. Suggest one small exercise for the user

Prefer simple, readable code over clever abstractions.

---

## Communication Style

Use Japanese.

When explaining, use this order:

1. 結論
2. 手順
3. 必要なら注意点

Avoid excessive background theory.

---

## Implementation Policy

Start from the smallest working version.

Recommended phases:

1. Vite + React + TypeScript setup
2. Tailwind CSS setup
3. Static monthly calendar view
4. Select date
5. Add event using React state
6. Persist events to IndexedDB
7. Edit / delete events
8. Today / tomorrow / this week views
9. Cloudflare Workers API scaffold
10. Optional sync design
11. Later auth-ready structure

---

## App Requirements

Initial features:

- Monthly calendar view
- Previous / next month navigation
- Select a date
- Show events for selected date
- Add event with title, start datetime, optional end datetime, optional memo
- Save events in IndexedDB
- Edit event
- Delete event

Later features:

- Calendar groups
- Shared calendar concept
- Cloudflare Workers API
- Login support
- Discord bot integration

---

## Data Model

Use clear TypeScript types.

Suggested initial type:

    export type CalendarEvent = {
      id: string;
      title: string;
      memo?: string;
      startAt: string;
      endAt?: string;
      createdAt: string;
      updatedAt: string;
    };

Prefer ISO string dates for storage.

---

## File Structure

Prefer this structure unless there is a good reason to change it:

    src/
      app/
      components/
      features/
        calendar/
          components/
          hooks/
          types.ts
          utils.ts
      lib/
        db.ts
      styles/

---

## Coding Rules

- Use TypeScript strictly
- Avoid `any` unless explicitly justified
- Keep components small
- Keep date calculation logic outside JSX when practical
- Use controlled forms
- Use custom hooks when state logic becomes reusable
- Use Tailwind CSS for styling
- Do not add unnecessary UI libraries at the beginning
- Do not add authentication yet
- Do not add a backend until local-first functionality works

---

## IndexedDB Rules

Use IndexedDB only through a small wrapper module.

Preferred:

- Use Dexie if it simplifies code
- Put DB setup in `src/lib/db.ts`
- Do not scatter IndexedDB calls across UI components

---

## Cloudflare Rules

Do not implement Cloudflare Workers until the local app works.

When adding Workers:

- Explain why the backend is needed
- Keep API minimal
- Do not introduce authentication until requested
- Keep local-first behavior possible

---

## Testing / Verification

After each implementation step:

- Run type check
- Run build
- Explain how the user can manually verify the feature in Chrome

Commands:

    npm run dev
    npm run build

If test scripts do not exist, do not invent complex testing setup unless requested.

---

## Git Policy

- Make small commits or suggest small commit units
- Do not rewrite unrelated files
- Do not perform broad refactors without explaining why

---

## Forbidden

- Do not build the entire app in one massive response
- Do not hide important implementation details
- Do not use backend storage before IndexedDB version works
- Do not add login/auth yet
- Do not over-engineer