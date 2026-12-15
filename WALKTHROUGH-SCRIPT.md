# 3–5 Minute Operational Walkthrough Script

**Before recording:** Start MongoDB, run `npm run dev`, open Postman, and ensure the collection variable `baseUrl` is `http://localhost:5000`. Use a screen recorder such as OBS Studio or the built-in Windows Snipping Tool screen recording feature.

## Suggested recording (about 4 minutes)

**0:00–0:25 — Introduction**
“Hello, this is my Task Management REST API project. It is built with Node.js, Express, MongoDB and Mongoose. It allows users to create, retrieve, update, filter and delete tasks.”

**0:25–1:05 — Project structure and database**
Show the VS Code Explorer. Briefly show `models/Task.js`, highlighting the required title, optional description, completion status, due date and automatic timestamps. Show `.env.example`, but never reveal your real `.env` credentials. Show the terminal confirming the server and MongoDB connection.

**1:05–1:40 — Create and read**
In Postman, send `POST /api/tasks` with a title and other sample fields. Point out the `201 Created` status and returned `_id`. Send `GET /api/tasks`, then `GET /api/tasks/:id` using the ID created by the POST request.

**1:40–2:10 — Filtering**
Send `GET /api/tasks?completed=true`. Explain that the query parameter returns only completed tasks. If the result is empty, first mark a task completed using PATCH.

**2:10–2:55 — Update and delete**
Send PUT or PATCH to update the task. Show the returned updated object and `200 OK`. Then send DELETE for that task and show the success response.

**2:55–3:35 — Validation and errors**
Try POST with an empty title and show `400 Bad Request`. Try a valid-format but non-existent ObjectId and show `404 Not Found`. Optionally show malformed JSON or a non-existent route. Explain that centralized middleware returns consistent error messages.

**3:35–4:00 — Conclusion**
“The project demonstrates persistent MongoDB storage, RESTful CRUD operations, query filtering, input validation and centralized error handling. Thank you.”

## Evidence screenshots to capture for the report
1. VS Code project structure.
2. Task Mongoose schema.
3. Server running and MongoDB connected (hide secrets).
4. Successful POST response showing 201.
5. GET all or filtered response.
6. GET one and PUT/PATCH response.
7. DELETE response.
8. Invalid title response showing 400 and missing task response showing 404.

Do not fabricate screenshots. Capture your own running application and insert the images into the report before submission.
