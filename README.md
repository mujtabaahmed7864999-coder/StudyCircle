# StudyCircle – React Assignment 03

## Requirements
- Node.js (LTS)
- VS Code (recommended)

## Run the project
1. Extract the ZIP file.
2. Open the `StudyCircle` folder in VS Code.
3. Open the terminal in that folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL shown in the terminal (usually http://localhost:5173).

## Production build
```bash
npm run build
```

## Features
- Fetches 10 student records from JSONPlaceholder using `useEffect` and `fetch`.
- Search by name, username, or email; filter by topic.
- Reusable `StudentCard` component and profile route `/students/:id`.
- Group membership shared using Context API.
- Study session planner with time preference matching.
- Group members and plan are persisted in `localStorage`.
- Responsive grid/list view and dark mode.

Study preferences are sample/fictitious data added locally to the public API records.
