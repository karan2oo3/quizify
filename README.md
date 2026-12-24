# Quizify (v1)

A quiz app built with React and Firebase in December 2024. Users sign up, take multiple-choice quizzes by category and difficulty, and earn points that rank them on a shared leaderboard.

Site (home page only): https://quizify-your-learning.vercel.app/

![Quizify v1 home page](docs/home.png)

> **Status (checked 2026-12-11):** the home page still loads, but the Firebase Realtime Database behind it has been deactivated. Registration reads the users list from that database before creating the account, so sign-up never completes, and every quiz page requires login. The code here still runs against your own Firebase project (see Run locally).

This version is archived: apart from an added archive notice, the code is as it was built. It has been rebuilt with a Node.js, PostgreSQL and Redis backend as [Quizify v2](https://github.com/karan2oo3/quizify-v2), live at https://quizify-v2.vercel.app.

## Features

- Email and password sign-up and login (Firebase Authentication)
- Quiz questions from the [Open Trivia Database](https://opentdb.com/) API, filtered by category and difficulty
- Points and results history saved per user in Firebase Realtime Database
- Leaderboard ranking all users by points
- Protected routes for the quiz, results history and profile pages
- Light and dark theme

## Stack

React 18, React Router 7, Firebase (Auth, Realtime Database), Axios, Create React App.

## Run locally

1. Create a Firebase project with Authentication (email and password) and Realtime Database enabled.
2. Copy `.env.example` to `.env.local` and fill in your Firebase web app config.
3. Install and start:

```powershell
npm install
npm start
```

The app runs at http://localhost:3000.

## Known limitations

- The leaderboard loads every user and sorts them in the browser, so it slows down as users grow.
- Points are written from the client, so a user could edit their own score. Firebase security rules are not part of this repo.
- No automated tests beyond the Create React App defaults.

These are the main things Quizify v2 fixes, with server-side scoring and a Redis sorted-set leaderboard.

## License

MIT
