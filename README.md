# Full Stack Open

## Course exercises

| Folder | Exercises |
| --- | --- |
| `part0/` | Web application diagrams |
| `part1/` | Course information, Unicafe, and Anecdotes |
| `part2/courseinfo/` | Course information continued |
| `part2/phonebook/` | Phonebook React frontend |
| `part3/phonebook/` | Phonebook Express API and production frontend build |

## Run Phonebook locally

Run `npm ci` in both Phonebook directories on a fresh checkout. Set `PORT=3001` and `MONGODB_URI` in `part3/phonebook/.env`.

1. Run `npm run dev` in `part3/phonebook` to start Express.
2. Run `npm run dev` in `part2/phonebook` to start Vite. Vite forwards `/api/persons` to Express on port 3001.

To run the production version locally, run `npm run build:ui` and then `npm start` in `part3/phonebook`. Express serves the resulting `dist/` at `http://localhost:3001`.

[Live Phonebook on Render](https://phonebook-backend-goud.onrender.com)

## Follow-along examples

`examples/notes/frontend/` and `examples/notes/backend/` contain the full-stack Notes app from the lessons. Use the same two-terminal setup as Phonebook with the Notes directories and a Notes database URI. Both apps use port 3001 for Express, so stop one backend before starting the other. Run `npm run build:ui` in the Notes backend to build and copy its own frontend.

`examples/archive/` holds earlier Notes snapshots, the first Phonebook attempt, and the React counter.
