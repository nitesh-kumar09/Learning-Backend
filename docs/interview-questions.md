# Backend Interview Questions: Days 1–5

Beginner-friendly answers based on the topics covered and code in this repository. The short answers are phrased for an interview; examples refer to the Notes API where possible.

## Node.js and Express

### What is Node.js?
Node.js is a runtime that lets JavaScript run outside a web browser, including on a server.

**Example:** Run a server file with Node.js so it can receive HTTP requests.

**Interview answer:** Node.js is a JavaScript runtime used to build server-side applications.

### What is Express.js?
Express.js is a Node.js framework that makes it easier to create web servers and define routes.

**Example:** `app.get('/notes', handler)` defines a route for reading notes.

**Interview answer:** Express is a framework for building web applications and APIs with Node.js.

### What is an Express application?
It is the app object created by calling `express()`. Routes and middleware are registered on it.

**Example:** `const app = express();`

**Interview answer:** An Express application is the configured app instance that handles middleware and routes.

### What is middleware?
Middleware is a function that runs during request handling. `express.json()` is middleware that parses JSON request bodies before a route uses `req.body`.

**Interview answer:** Middleware runs as part of the request and response cycle and can process a request before a route responds.

### What is dotenv?
`dotenv` is a package used in this repository to load key-value settings from a `.env` file into `process.env` when `dotenv.config()` runs.

**Example:** Day 1 reads `process.env.PORT` after loading dotenv.

**Interview answer:** dotenv loads environment settings from a file so the application can read them through `process.env`.

### What is process.env?
`process.env` is a Node.js object containing environment variables available to the running process.

**Example:** `process.env.PORT || 5000` reads PORT and falls back to 5000.

**Interview answer:** It is where a Node.js application reads environment variables from its process.

### What is app.listen()?
It starts the Express server listening for requests on a port and can run a callback after startup.

**Example:** `app.listen(PORT, () => console.log('Server started'));`

**Interview answer:** `app.listen()` starts the server on the selected port.

### What is the difference between app.js and server.js?
In Day 4 and Day 5, `src/app.js` creates/configures the Express app, defines middleware and routes, then exports it. `server.js` imports that app and starts listening. Earlier exercises keep both responsibilities in one file.

**Interview answer:** In this project, app.js defines the Express application and server.js starts it.

### What are require() and module.exports?
`require()` loads a module. `module.exports` sets the value that another file receives when it requires this file.

**Example:** Day 4 exports `app` from `src/app.js`; `server.js` imports it with `require('./src/app')`.

**Interview answer:** CommonJS uses `module.exports` to expose a value and `require()` to load it in another file.

## API and HTTP

### What is an API?
An API is an interface that lets software communicate by sending requests and receiving responses.

**Example:** A client sends a POST request with a note; the Notes API responds to it.

**Interview answer:** An API defines how one software system can request data or actions from another.

### What is REST?
REST is a set of architectural constraints for building networked applications. The concepts studied here include resources, representations, stateless requests, and using HTTP methods according to their intended meaning.

**Interview answer:** REST is an architectural style for designing network APIs around resources and standard HTTP behavior.

### What is a REST API?
It is an API designed around REST principles and commonly exposes resources using HTTP URLs and methods.

**Example:** `/notes` represents the notes collection; GET reads it and POST creates a note.

**Interview answer:** A REST API exposes resources and uses HTTP methods to describe operations on them.

### What is a resource?
A resource is the thing an API makes available, such as a note or a collection of notes.

**Example:** `/notes` is the notes collection; `/notes/2` could identify one item in an API that uses identifiers.

**Interview answer:** A resource is an API-addressable item or collection of items.

### What is stateless communication?
Each request carries the information the server needs to process it. The server does not rely on a stored conversational session from an earlier request. Statelessness does not mean the application cannot store resource data; the Notes API stores data in an array, though that data is temporary.

**Interview answer:** In a stateless API, each request can be understood on its own without relying on session context from a previous request.

### What is req.body?
It contains data submitted in the request body after suitable middleware has parsed it. In these exercises, `express.json()` parses JSON bodies.

**Example:** In POST `/notes`, `req.body` is added to the notes array.

**Interview answer:** `req.body` holds parsed body data sent by the client.

### What is req.params?
It contains values captured from named dynamic parts of the route path.

**Example:** With `/notes/:index`, a request to `/notes/2` gives `req.params.index` as the string `"2"`.

**Interview answer:** `req.params` contains named values from dynamic route segments.

### What is the difference between req.body and req.params?
`req.body` contains submitted body data. `req.params` contains values embedded in the route path.

**Example:** POST `/notes` may carry a note in the JSON body; PATCH `/notes/2` uses `2` from the URL and the changed description from the body.

**Interview answer:** Body values come from the request body; params come from named URL path segments.

### What is express.json()?
It is Express middleware that parses incoming JSON request bodies and places the resulting JavaScript value in `req.body`.

**Interview answer:** `express.json()` enables an Express app to read JSON request bodies.

## HTTP methods

### What is GET?
GET requests a representation of a resource and is intended to be safe (read-only in its intended effect).

**Example:** `GET /notes` returns the notes array.

**Interview answer:** GET retrieves a resource and should not request a change to it.

### What is POST?
POST submits data for processing, often creating a resource. In the Day 5 code, POST appends the submitted note to the array.

**Interview answer:** POST sends data to the server for processing, commonly to create a resource.

### What is PUT?
PUT requests creation or complete replacement of a target resource, depending on the API design. In Day 4 code, the route assigns both `title` and `description`. The current Day 5 source does not implement PUT.

**Interview answer:** PUT is generally used to replace a resource representation.

### What is PATCH?
PATCH requests a partial modification. In this project, the route changes only the note's `description` field.

**Interview answer:** PATCH applies a partial update to a resource.

### What is DELETE?
DELETE requests removal of a resource. Day 5 responds with 204. Its in-memory implementation uses JavaScript `delete`, which leaves an empty array slot rather than compacting the array.

**Interview answer:** DELETE requests that the target resource be removed.

### What is the difference between PUT and PATCH?
PUT generally represents full replacement; PATCH represents a partial modification. Day 4's PUT assigns title and description while PATCH assigns only description.

**Interview answer:** PUT replaces the resource representation; PATCH changes part of it.

## HTTP status codes

### What is an HTTP status code?
It is a numeric code in an HTTP response that indicates the result category of the request.

**Interview answer:** A status code tells the client how the server handled a request.

### What is the difference between 200, 201 and 204?
- **200 OK:** The request succeeded; a response body may contain the result. Day 5 GET and PATCH use 200.
- **201 Created:** A resource was created. Day 5 POST uses 201.
- **204 No Content:** The request succeeded and the response has no body. Day 5 DELETE ends with 204.

**Interview answer:** 200 means success, 201 means created, and 204 means success with no response content.

### What are 1xx, 2xx, 3xx, 4xx and 5xx?
They are broad status-code classes: 1xx informational; 2xx successful; 3xx redirection; 4xx client-side request problem; 5xx server-side failure.

**Interview answer:** The first digit groups status codes by informational, success, redirection, client error, or server error.

### What is the difference between 401 and 403?
401 means the request lacks valid authentication credentials. 403 means the server understood the request but refuses to allow it. These are general HTTP meanings; this repository does not implement authentication or authorization.

**Interview answer:** 401 is an authentication problem; 403 is a permission refusal.

### What is 404?
404 Not Found indicates the server did not find a matching resource or route for the request.

**Interview answer:** 404 means the requested resource or route was not found.

### What is 500?
500 Internal Server Error indicates an unexpected server-side failure.

**Interview answer:** 500 is a general response for an unexpected server error.

## REST API concepts

### What is idempotence?
An operation is idempotent if repeating the same request has the same intended effect as making it once. GET, PUT, and DELETE are defined as idempotent methods; POST is generally not. A particular implementation still needs to honor the intended semantics.

**Example:** Repeating a request to delete the same resource should not keep changing the intended final state after it is gone.

**Interview answer:** Idempotence means repeating an operation produces the same intended result as performing it once.

### What are safe HTTP methods?
Safe methods are intended to read information without requesting a change to server state. GET is the safe method covered in this learning stage. Safe does not promise that a server performs no incidental internal work.

**Interview answer:** A safe method is intended not to change the target resource; GET is a common example.

### What are REST API best practices?
At this learning stage: use resource-oriented paths, use HTTP methods according to their purpose, return suitable status codes, send consistent representations, and keep each request understandable on its own. These are general design guidelines, not a claim that all are implemented in the current exercises.

**Interview answer:** Use clear resource URLs, meaningful HTTP methods and status codes, consistent responses, and stateless request handling.

## Database fundamentals

### What is a database?
A database is an organized place for applications to store and retrieve data. The current Notes API does not use one; it stores notes in a JavaScript array in memory.

**Interview answer:** A database stores application data so it can be managed and retrieved.

### What is MongoDB Atlas?
MongoDB Atlas is MongoDB's hosted cloud database service. In the learning context, Atlas was introduced and connected to using Compass; no Atlas connection code is present in this application.

**Interview answer:** Atlas is MongoDB's cloud-hosted database service.

### What is MongoDB Compass?
Compass is a graphical interface for viewing and working with MongoDB databases. In the learning context, it was used to connect to the Atlas database.

**Interview answer:** Compass is a graphical tool for interacting with MongoDB databases.

### What is the difference between Atlas and Compass?
Atlas provides the hosted database service; Compass is a client application used to connect to and inspect a MongoDB database.

**Interview answer:** Atlas hosts the database; Compass is a GUI used to connect to it.

### Is the current Notes API connected to MongoDB?
No. Day 5 creates `const notes = []` and does not import a MongoDB package or establish a database connection. MongoDB Atlas and Compass were explored separately.

**Interview answer:** No, the API currently stores notes in an in-memory JavaScript array; MongoDB CRUD is not implemented.

## Practical interview questions

### Walk me through creating a note in the Day 5 API.
The client sends JSON with POST `/notes`. `express.json()` parses the body, the handler adds `req.body` to `notes`, and the server returns a JSON response with status 201.

### How does the Day 5 API return notes?
GET `/notes` reads the current array and returns it in a JSON object with status 200. The data only lasts while the process is running.

### How does the Day 5 API identify a note for PATCH or DELETE?
It reads the `:index` dynamic path value from `req.params.index`, for example from `/notes/1`.

### What does Day 5 return after DELETE?
It calls `res.status(204).end()`, so it sends a successful no-content response. Its `delete` expression leaves an empty array slot. No validation for a missing or invalid index is implemented.

### Which CRUD routes exist on Day 5?
POST `/notes`, GET `/notes`, DELETE `/notes/:index`, and PATCH `/notes/:index`. PUT is not present in the Day 5 source, though it is present in Day 4.

### Where does Day 5 store notes?
In the `notes` JavaScript array in `day-5/src/app.js`. It is not connected to MongoDB and the data is lost when the server process restarts.

## Related notes

- [Learning journey and code examples](learning-journey.md)
- [API and REST notes](api-notes.md)
- [Database notes](database-notes.md)
