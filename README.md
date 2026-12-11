# Game Backlog Tracker

A small web app to keep track of the games you want to play, are playing, or have finished.

**Live demo:** https://game-backlog-trackerr.netlify.app

## Features

- Add a game with a title, platform and status
- Change a game's status from its card
- Delete a game
- Filter the list by status with tabs
- Games are saved in the browser with localStorage, so they stay after a refresh
- Empty states when there are no games to show
- Responsive layout for phone and desktop

## Built with

- React 19 (Vite)
- Tailwind CSS v4
- Font Awesome

## Run it locally

```bash
npm install
npm run dev
```

Then open the address shown in the terminal (usually http://localhost:5173).

## What I learned

- Lifting state up: why the games state lives in `App`
- Controlled inputs in a form
- Writing a custom hook: `useLocalStorage`
- Filtering and rendering lists with `.filter()` and `.map()`
- Building a responsive layout with Tailwind CSS

## Author

[theint-hub](https://github.com/theint-hub)
