# Task Management REST API

A RESTful task service built with Node.js, Express, MongoDB and Mongoose.

## Requirements
- Node.js 18 or later
- npm
- MongoDB Community Server running locally, or a MongoDB Atlas connection string
- Postman (optional; an `api.http` file is also included)

## Setup
1. Install Node.js and MongoDB, or create a MongoDB Atlas cluster.
2. Open this folder in VS Code.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Copy `.env.example` to `.env`.
5. Set `MONGODB_URI` in `.env`.

   Local MongoDB example:
   `MONGODB_URI=mongodb://127.0.0.1:27017/task_manager`

   Atlas example:
   `MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-host>/task_manager?retryWrites=true&w=majority`

   Replace the placeholders with your own Atlas credentials. Do not commit `.env`.

6. Start the API:

   ```bash
   npm run dev
   ```

7. Visit `http://localhost:5000/`. The API base URL is `http://localhost:5000/api/tasks`.

## Endpoints

| Method | URL | Purpose |
|---|---|---|
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | List all tasks |
| GET | `/api/tasks?completed=true` | Filter completed tasks |
| GET | `/api/tasks/:id` | Get one task |
| PUT | `/api/tasks/:id` | Update task fields |
| PATCH | `/api/tasks/:id` | Partially update task fields |
| DELETE | `/api/tasks/:id` | Delete a task |

### Example create request
```json
{
  "title": "Complete REST API assignment",
  "description": "Implement and test all task endpoints",
  "isCompleted": false,
  "dueDate": "2026-12-20T12:00:00.000Z"
}
```

The title is required, trimmed, and limited to 100 characters. `createdAt` and `updatedAt` are maintained automatically by Mongoose.

## Expected status codes
- `201 Created`: task successfully created
- `200 OK`: successful reads, updates, and deletion
- `400 Bad Request`: invalid input, malformed JSON, or invalid ObjectId
- `404 Not Found`: task or route does not exist
- `500 Internal Server Error`: unexpected server-side failure

## Testing
Import `postman/Task-Management-API.postman_collection.json` into Postman. Set the collection variable `baseUrl` to `http://localhost:5000`. Run Create Task first; then copy its returned `_id` into the `taskId` collection variable to test the individual, update, and delete requests. The collection's create request automatically stores the returned ID when successful.

Alternatively, use the `api.http` file with the VS Code REST Client extension. Replace the `taskId` variable with an ID returned by the create request.

## Notes
MongoDB ObjectId is used as the unique resource identifier and is exposed as `_id` in API responses. The application uses Express JSON parsing, centralized 404 handling, and a global error handler. For production, add authentication, authorization, rate limiting, structured logging, automated tests, and stricter CORS settings.
