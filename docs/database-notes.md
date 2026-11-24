# Database Introduction Notes

These notes cover only the database topics introduced by Day 5. The project has not yet implemented database persistence.

## What is a database?

A database is an organized system for storing and retrieving application data. Applications commonly use databases when data needs to be retained and accessed beyond a single process run.

## Why applications use databases

The Notes API currently stores records in a JavaScript array. This is useful for a first exercise, but the array exists in the running Node.js process. When the process restarts, the notes are lost. A database is a separate place for application data to be stored so an application can retrieve it later.

## MongoDB Atlas

MongoDB Atlas is MongoDB's hosted cloud database service. The Day 5 learning context says Atlas was introduced and a database hosted on AWS infrastructure was connected to through Compass. That experience is part of the learning record; the source code does not show an Atlas connection.

## MongoDB Compass

MongoDB Compass is a graphical application for connecting to and inspecting MongoDB databases. It was used in the learning context to connect to the Atlas database. Compass is a client tool; it does not itself mean the Express application is connected to that database.

## Atlas and Compass

| MongoDB Atlas | MongoDB Compass |
|---|---|
| Hosted database service | Desktop graphical client |
| Holds the database in the cloud | Connects to and displays database contents |
| The learning context mentions an Atlas database hosted on AWS infrastructure | The learning context says Compass was used to connect to Atlas |

## My connection experience

During Day 5, MongoDB Atlas and MongoDB Compass were explored, and Compass was connected to the Atlas database hosted on AWS infrastructure, according to the learning notes. This was a separate learning activity from running the Express Notes API. No connection string or credentials are included in this documentation.

## How the Notes API stores data now

The Day 5 source has:

```js
const notes = [];
```

POST appends the request body to this array. GET reads it, and the update and delete handlers work with array indexes. The array is held in application memory and is reset when the server process restarts.

## Current integration status

**MongoDB CRUD operations have not been implemented in the Express application.** Day 5 does not import a MongoDB driver, connect to Atlas, or read and write notes in a database. The current Notes API still uses an in-memory JavaScript array. Atlas and Compass were explored separately.

See the [Day 5 source notes](learning-journey.md#day-5-rest-api-concepts-and-database-introduction) and the [interview answers](interview-questions.md#database-fundamentals).

