# Backend Learning Journey

A practical record of my first five days learning backend development with Node.js and Express.js. This repository follows the work completed with my instructor and documents what the code currently does.

## About the learner

I am a frontend developer expanding into backend development through small, hands-on exercises. I use JavaScript, Node.js, Express, Postman, and Git while building foundational understanding step by step.

## Technology used

| Technology | Use in this repository |
|---|---|
| JavaScript | Language used for the server and APIs |
| Node.js | Runtime used to run JavaScript outside a browser |
| Express.js | Framework used to create the server and routes |
| dotenv | Loads configured environment values from `.env` in Days 1, 3, 4, and 5 |
| Postman | Used to send and inspect API requests (Days 3–5) |
| Git and GitHub | Version control and repository hosting |
| MongoDB Atlas and MongoDB Compass | Explored on Day 5; not connected to the Notes API |

## Progress

| Day | Focus | Repository evidence |
|---|---|---|
| [Day 1](day-1/server_creating/app.js) | Node.js, Express setup, environment port, server startup | A separate `day-1/01/app.js` also prints a cat using the `cat-me` package. |
| [Day 2](day-2/server.js) | Two GET routes and response handling | `GET /` and `GET /about`; port 3000 is hard-coded. |
| [Day 3](day-3/server.js) | Basic Notes API, JSON request parsing, POST and GET | Notes are held in an in-memory array. |
| [Day 4](day-4/src/app.js) | CRUD concepts and separating app from server | POST, GET, DELETE, PATCH, and PUT routes appear in `src/app.js`. |
| [Day 5](day-5/src/app.js) | REST concepts, status codes, database introduction | POST, GET, DELETE, and PATCH routes; the array remains the storage. |

The documented curriculum and code are not identical in every detail. Day 4's DELETE route uses `delete` (which leaves an empty slot) rather than `splice()`. Day 5 does not contain the PUT route described in the learning context. See the [journey and implementation notes](docs/learning-journey.md#repository-and-learning-notes).

## Repository structure

```text
Learning-Backend/
├── day-1/
│   ├── 01/                         # Small cat-me package exercise
│   └── server_creating/            # Express server setup
├── day-2/                          # Express GET routes
├── day-3/                          # In-memory Notes API (POST, GET)
├── day-4/                          # Notes API split into app.js and server.js
├── day-5/                          # REST/status-code practice Notes API
├── docs/
│   ├── learning-journey.md
│   ├── interview-questions.md
│   ├── api-notes.md
│   └── database-notes.md
├── .gitignore
└── README.md
```

## Documentation

- [Day 1–Day 5 learning journey](docs/learning-journey.md)
- [Interview questions and answers](docs/interview-questions.md)
- [API and REST notes](docs/api-notes.md)
- [Database introduction notes](docs/database-notes.md)

## Learning objectives

- Understand how Node.js and Express start a basic server.
- Define routes and use request and response objects.
- Receive JSON and return API responses.
- Practice create, read, update, and delete HTTP operations.
- Recognize common REST ideas and HTTP status codes.
- Distinguish an explored database tool from a database integration in code.

## Next steps

Continue the instructor-led sequence. The next practical milestone is to implement and understand the next taught concept before marking it complete here. The repository does not yet implement MongoDB persistence, authentication, validation, or other later topics.
