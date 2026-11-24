# Learning Journey: Day 1 to Day 5

This document records the progression visible in the repository. Examples are copied or shortened from the actual files, and discrepancies between the learning brief and source are called out explicitly.

## At a glance

```text
Basic Express Server
        → Express Routing
        → Basic Notes API
        → CRUD Operations and Project Structure
        → REST Concepts and Database Introduction
```

The first four steps are visible in code. Day 5 adds status-code practice and database exploration; the Notes API still uses memory-backed array storage.

## Day 1 — Node.js and Express server setup

### Overview

The main Day 1 exercise creates an Express application and starts it on a port read from the environment, with a fallback port. A separate small exercise in `day-1/01/app.js` imports `cat-me` and logs its output; it is not part of the server.

### Topics learned

Node.js as a JavaScript runtime; Express as a server framework; `require()`; creating an Express app; `dotenv`; environment variables and `process.env`; `app.listen()`.

### Concepts in simple English

- **Node.js** runs JavaScript outside a web browser.
- **Express** gives the application a convenient way to define server behavior and routes.
- **`require()`** loads a module so its exported values can be used in a file.
- **`dotenv`** reads key-value settings from a `.env` file and makes them available through `process.env`.
- **`app.listen()`** starts listening for incoming requests on the selected port.

### Code from the repository

From `day-1/server_creating/app.js`:

```js
require('dotenv').config();
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
```

`dotenv.config()` runs before `process.env.PORT` is read. `express()` creates the app object. The `|| 3000` fallback is used when `PORT` is missing or empty. The callback runs once the server has started.

The repository contains a `.env` file in this exercise folder, but its value is intentionally not reproduced in documentation. The folder's `.gitignore` excludes `.env` files.

### Practical implementation

A minimal server is configured to use the environment port, falling back to 3000. This file does not yet define request routes.

### What I understood and outcome

I can create an Express application and start it on a configurable port. This establishes the server that later exercises extend with routes.

### Compared with the previous day

This is the first server exercise in the repository, so there is no earlier backend day to compare.

## Day 2 — Express routing

### Overview

The server now responds differently based on the requested path. It defines two GET routes and sends text responses.

### Topics learned

Express routing, HTTP GET, route paths, callback functions, `req`, `res`, `res.send()`, multiple endpoints, and starting a server.

### Concepts in simple English

A route pairs an HTTP method and a path with a function. Express calls that function when an incoming request matches. `req` describes the incoming request; `res` is used to send something back. A callback is a function passed to Express to run when the route matches.

### Code from the repository

From `day-2/server.js`:

```js
app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/about', function(req, res) {
  res.send('This is About page.');
});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});
```

Both routes use GET but have different paths and responses. The examples also use an arrow function and a regular function as route callbacks. Port 3000 is hard-coded here; this file does not load dotenv.

### Practical implementation

- `GET /` returns `Hello World!`.
- `GET /about` returns `This is About page.`.

### What I understood and outcome

I can define multiple endpoints and use the request path to select a response.

### Compared with Day 1

Day 1 started a server without routes. Day 2 adds route handlers and client-facing responses.

## Day 3 — Introduction to REST APIs

### Overview

The project accepts note data in a JSON request and returns notes from a JavaScript array. This is the first API exercise in the repository.

### Topics learned

API and REST introductions, GET and POST, `express.json()`, `req.body`, JSON responses, arrays, and testing requests in Postman.

### Concepts in simple English

- An **API** is an interface that lets another program send requests and receive responses.
- **`express.json()`** is middleware that parses incoming JSON request bodies. Parsed data is available as `req.body`.
- **POST** is used here to submit a new note; **GET** reads the collection.
- A JavaScript array can hold notes while the process runs, but it is temporary memory storage.

### Code from the repository

From `day-3/server.js`:

```js
app.use(express.json());
const notes = [];

app.post('/notes', (req, res) => {
  notes.push(req.body);
  res.status(201).send('Note created successfully!');
});

app.get('/notes', (req, res) => {
  res.status(200).json(notes);
});
```

The middleware is registered before the routes. POST appends the parsed body to the array and responds with 201. GET returns the array as JSON with 200. Since the array exists only in process memory, restarting the server clears it.

### Practical implementation

The brief says both endpoints were tested in Postman. The source implements `POST /notes` and `GET /notes`; no Postman collection is present in the listed repository files.

### What I understood and outcome

I can accept JSON from a client, access it through `req.body`, store it in an array, and return JSON from a route.

### Compared with Day 2

Day 2 routes returned fixed text. Day 3 introduces request data and a response based on the current in-memory notes.

## Day 4 — CRUD operations and project structure

### Overview

The Notes API gains update and delete routes and is split into `src/app.js` and `server.js`. This demonstrates that route setup and server startup can be in separate files.

### Topics learned

CRUD vocabulary; POST/Create, GET/Read, DELETE/Delete, PATCH/partial update, PUT/complete replacement; dynamic route parameters; `req.params`; array operations; `module.exports` and `require()`; app/server separation.

### Concepts in simple English

- **CRUD** names the common actions: create, read, update, and delete.
- A path such as `/notes/:index` contains a dynamic part. For a request to `/notes/2`, Express makes the string `2` available as `req.params.index`.
- **PATCH** is intended for a partial change; **PUT** represents replacing the resource. In this implementation PUT assigns the two expected fields individually.
- **`module.exports`** exposes the app from `app.js`; `server.js` imports it with `require()` and starts listening.

### Code from the repository

From `day-4/src/app.js`:

```js
const app = express();
app.use(express.json());
const notes = [];

app.post('/notes', (req, res) => {
  notes.push(req.body);
  res.send(req.body);
});

app.get('/notes', (req, res) => {
  res.send(notes);
});

app.delete('/notes/:index', (req, res) => {
  const index = req.params.index;
  delete notes[req.params.index];
  res.send('Note deleted successfully');
});

app.patch('/notes/:index', (req, res) => {
  const index = req.params.index;
  notes[index].description = req.body.description;
  res.send('Notes updated successfully');
});

app.put('/notes/:index', (req, res) => {
  const index = req.params.index;
  notes[index].title = req.body.title;
  notes[index].description = req.body.description;
  res.send(req.body);
});

module.exports = app;
```

`server.js` loads dotenv, imports `./src/app`, chooses `process.env.PORT || 5000`, and calls `app.listen()`. The array is created inside the app module. Comments and route behavior document the actual design.

### Practical implementation and code caveats

The four CRUD method groups are present (POST, GET, PATCH, PUT, DELETE). However, DELETE uses JavaScript's `delete` operator, not `splice()`. `delete` leaves an empty slot and does not shorten the array, so a later GET can show `null` for that slot in JSON. The local `index` variable is assigned in the DELETE handler but the expression uses `req.params.index` directly. No index or body validation is implemented; invalid indexes can cause unexpected behavior. These are observations, not changes made to the exercise.

### What I understood and outcome

I can map HTTP methods to note operations, read a dynamic path parameter, and separate route setup from starting the listener.

### Compared with Day 3

Day 3 only created and listed notes in a single server file. Day 4 adds update/delete operations and moves app setup into an importable module.

## Day 5 — REST API concepts and database introduction

### Overview

The Day 5 app revisits the Notes API and uses explicit response status codes. The learning context also includes discussion and exploration of REST, MongoDB Atlas, and MongoDB Compass. Those database tools are not used by the Express application.

### Topics learned

REST resources and representations; stateless communication; HTTP methods and status codes; 200, 201, 204 and other common codes; safe methods; idempotence; API design principles; database introduction; Atlas and Compass; Postman testing.

### Concepts in simple English

A **resource** is the thing an API exposes, such as notes. A **representation** is the response data describing that resource, such as a JSON array. **Stateless communication** means each request carries what the server needs to handle it; this app does not use database persistence. A **safe** method is defined not to request a change to server state. An **idempotent** operation has the same intended result when repeated with the same request.

### Code from the repository

From `day-5/src/app.js`:

```js
app.use(express.json());
const notes = [];

app.post('/notes', (req, res) => {
  notes.push(req.body);
  res.status(201).json({
    notes: notes,
    message: 'Notes created successfully.',
  });
});

app.get('/notes', (req, res) => {
  res.status(200).json({
    notes: notes,
    message: 'Notes Fetch successfully.',
  });
});

app.delete('/notes/:index', (req, res) => {
  delete notes[req.params.index];
  res.status(204).end();
});

app.patch('/notes/:index', (req, res) => {
  notes[req.params.index].description = req.body.description;
  res.status(200).json({
    notes: notes,
    message: 'Notes updated Successfully.',
  });
});
```

The POST response uses 201 for creation; GET and PATCH use 200; DELETE sends 204 and ends without a body. The notes array is explicitly described in source as temporary. `day-5/server.js` imports the app and starts the server; dotenv is loaded from the app module before `server.js` reads `process.env.PORT`.

### Practical implementation

The source contains `POST /notes`, `GET /notes`, `DELETE /notes/:index`, and `PATCH /notes/:index`. **It does not contain `PUT /notes/:index`**, although the learning context says the Day 5 API was recreated with implemented endpoints and lists PUT among the Day 4 endpoints. Therefore, do not describe PUT as a Day 5 implemented route. This is a documented source/notes difference.

Day 5 DELETE still uses `delete`, not `splice()`, so it leaves an array hole. The 204 response itself correctly has no body. PATCH assumes the selected note exists and that the body has a `description` value.

### What I understood and outcome

I can identify the basic role of status codes and REST terminology, and can distinguish database exploration from application integration. MongoDB Atlas and Compass were explored/connected as described in the learning brief, but no MongoDB package, connection code, or database CRUD operation appears in the Day 5 app.

### Compared with Day 4

Day 4 introduced the CRUD routes and split files. Day 5 retains the split and in-memory Notes API, adds explicit status-code responses and REST/database concepts, but the current code has no PUT route.

## Repository and learning notes

| Learning context | Source evidence | Documentation treatment |
|---|---|---|
| Day 1 is a basic Express server | `day-1/server_creating/app.js`; also a distinct `cat-me` exercise in `day-1/01/` | Both are identified. |
| Day 2 uses environment configuration | `day-2/server.js` hard-codes port 3000 | Documented as hard-coded. |
| Day 4 DELETE uses `splice()` | The route uses `delete notes[req.params.index]` | The behavior difference is called out; source is preserved. |
| Day 5 implements PUT | There is no `app.put()` in `day-5/src/app.js` | Marked as not implemented in current source. |
| Day 5 database persistence | `const notes = []`; no MongoDB connection code | Clearly described as in-memory only. |
| HTTP status practice | Day 5 uses 201, 200 and 204 | Reflected in examples; no claim that all common codes are implemented. |

## Further reference

- [API and REST notes](api-notes.md)
- [Database notes](database-notes.md)
- [Interview questions](interview-questions.md)
