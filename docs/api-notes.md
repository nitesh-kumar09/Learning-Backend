# API and REST Notes

These notes summarize the API and HTTP concepts covered through Day 5, with examples from the repository. For the chronological story, see the [learning journey](learning-journey.md).

## What is an API?

An API (application programming interface) is a defined way for software to communicate. In the Notes exercises, a client sends HTTP requests to Express routes and receives responses.

## REST and REST APIs

REST is an architectural style for networked applications. A REST API commonly organizes its interface around resources, uses standard HTTP methods, communicates representations, and treats requests as stateless.

The Notes API is a beginner exercise that practices these ideas. This description does not claim the project implements every REST constraint or production API convention.

## Resources and representations

A **resource** is something exposed by an API. The notes collection is represented by `/notes`. A **representation** is data describing a resource, commonly JSON. On Day 5, GET `/notes` responds with an object containing a `notes` array and a message.

```json
{
  "notes": [],
  "message": "Notes Fetch successfully."
}
```

This is an example of the response shape in the source when the array is empty.

## Stateless communication

A stateless request contains the information needed to process that request; the server does not need a conversational session from a previous request. The Notes API uses a JavaScript array to hold its resource data, but it does not add a session mechanism. Statelessness and data persistence are separate questions: the array is still lost when the Node process restarts.

## Request data in Express

`express.json()` parses JSON bodies so route handlers can read `req.body`. A dynamic route such as `/notes/:index` exposes the path value as `req.params.index`.

```js
app.use(express.json());

app.patch('/notes/:index', (req, res) => {
  notes[req.params.index].description = req.body.description;
  res.status(200).json({ notes: notes });
});
```

This shortened example follows Day 5 code. It reads the target index from the path and the replacement description from the JSON body. The code assumes the index refers to an existing note.

## HTTP methods in the exercises

| Method | Usual intent | Repository example |
|---|---|---|
| GET | Read a representation; safe | GET `/notes` returns the array (Days 3–5). |
| POST | Submit data for processing, often create | POST `/notes` appends the request body (Days 3–5). |
| PUT | Replace a resource representation | Day 4 has PUT `/notes/:index`; Day 5 source does not. |
| PATCH | Partially modify a resource | PATCH `/notes/:index` updates description. |
| DELETE | Request removal of a resource | DELETE `/notes/:index` uses an array index. |

In Day 4 the PUT handler assigns both title and description; PATCH assigns description only. Day 4 and Day 5 DELETE handlers use JavaScript `delete`, which leaves a sparse array slot. The source does not use `splice()` despite that being in the learning context.

## HTTP status codes

A status code tells the client the broad result of a request.

| Code or class | Meaning | In this repository |
|---|---|---|
| 1xx | Informational | Discussed as a status class; not explicitly returned by the API. |
| 2xx | Successful | Day 5 uses 200, 201, and 204. |
| 3xx | Redirection | Common class learned; not explicitly returned by the API. |
| 4xx | Client request problem | Common class learned; no explicit error responses in these routes. |
| 5xx | Server error | Common class learned; no explicit error handling shown. |
| 200 OK | Request succeeded | Day 5 GET and PATCH. |
| 201 Created | Resource created | Day 5 POST. |
| 204 No Content | Success with no response body | Day 5 DELETE ends the response with `.end()`. |

## Safe methods

A safe method is intended to retrieve information without requesting a change to the target resource. GET is safe. Safety describes the method's intended effect, not whether a server does absolutely no internal work.

## Idempotence

A method is idempotent when repeating the same request has the same intended effect as making it once. GET, PUT, and DELETE have idempotent semantics; POST is generally not idempotent. Idempotence is about the intended effect, not identical response bytes.

## REST API design practices covered

- Use readable, resource-focused paths such as `/notes`.
- Choose the HTTP method to match the requested operation.
- Return status codes that communicate the outcome.
- Return a consistent representation, such as JSON.
- Keep requests understandable without relying on prior conversational state.

These are concepts learned, not a certification that every route currently follows every best practice. For the exact endpoint implementation and known differences, see [learning-journey.md](learning-journey.md#repository-and-learning-notes).
