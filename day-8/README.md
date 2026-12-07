# Day 8: Notes API with MongoDB and React

This project is a small full-stack notes app. The React frontend sends HTTP requests to an Express API, and the API stores notes in MongoDB through Mongoose.

## Project layout

```text
Backend/
  server.js                 # Loads environment variables, connects to MongoDB, starts Express
  src/app.js                # Middleware and notes API routes
  src/config/database.js    # MongoDB connection
  src/model/task.model.js   # Mongoose schema and model for notes
Frontend/
  src/App.jsx               # Notes form, list, and delete action
```

## Run locally

1. Make sure MongoDB is available, then create `Backend/.env`:

   ```env
   MONGO_URI=mongodb://127.0.0.1:27017/day8_notes
   PORT=5000
   ```

   Replace `MONGO_URI` with your MongoDB Atlas connection string if you use Atlas. Keep `.env` private; it contains connection details.

2. In a terminal, start the backend:

   ```bash
   cd Backend
   npm install
   npm run dev
   ```

3. In another terminal, start the frontend:

   ```bash
   cd Frontend
   npm install
   npm run dev
   ```

The API uses port `5000` by default. The frontend currently calls `http://localhost:5000`; change that base URL in `Frontend/src/App.jsx` if you configure another backend port.

## Notes API

| Method | Path | Purpose | Request body |
| --- | --- | --- | --- |
| `GET` | `/api/notes` | Return all notes | — |
| `POST` | `/api/notes` | Create a note | `{ "title": "...", "description": "..." }` |
| `PATCH` | `/api/notes/:id` | Update a note's description | `{ "description": "..." }` |
| `DELETE` | `/api/notes/:id` | Delete a note by MongoDB ID | — |

Responses use JSON. A note has MongoDB's `_id` field plus `title` and `description` fields.

## Concepts to revisit

- **Express middleware:** `express.json()` parses JSON request bodies; `cors()` lets a browser page on the Vite development origin call the API.
- **Routes and HTTP verbs:** `GET` reads, `POST` creates, `PATCH` changes part of a record, and `DELETE` removes one.
- **Async database work:** Mongoose calls return promises, so route handlers use `async`/`await` before sending the response.
- **Mongoose schema and model:** the schema describes note fields; the model provides methods such as `create`, `find`, and `findByIdAndDelete`.
- **React state and effects:** `notes` is the displayed data; `useEffect` loads it on mount, and `setNotes` triggers a re-render.
- **Event handlers:** pass a function to `onClick` so it runs after a click. Calling the function while rendering runs it immediately.
- **Client/server boundary:** Axios sends requests from the browser to the API; the API response is then used to update the page.

## Current learning version limitations

This is a learning project: it does not yet validate request data on the server, handle errors with a shared Express error handler, or move the frontend API URL into configuration. Those are useful next improvements to practice.
