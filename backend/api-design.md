# Task API Design

Lightweight REST API for managing tasks. Uses JSON everywhere and is designed to work with an in-memory store or a simple database.

## Data model
```json
{
  "id": 1,
  "title": "Sketch UI interactions",
  "status": "pending", // "pending" | "completed"
  "createdAt": "2024-01-01T12:00:00.000Z",
  "updatedAt": "2024-01-01T12:30:00.000Z"
}
```

## Endpoints
### GET /tasks
- **Purpose:** Fetch all tasks.
- **Response 200:** `[{...task}]`
- **Errors:** None expected.

### POST /tasks
- **Purpose:** Create a task.
- **Request body:**
```json
{ "title": "New task title" }
```
- **Validation:** `title` required, non-empty string.
- **Response 201:** `{...task}`
- **Errors:** `400` invalid payload.

### PATCH /tasks/:id
- **Purpose:** Update task status.
- **Request body:**
```json
{ "status": "completed" } // or "pending"
```
- **Response 200:** Updated task.
- **Errors:** `400` invalid status, `404` task not found.

## Error shape
```json
{ "error": "Human readable message" }
```

## Status codes
- `200` success
- `201` created
- `400` bad request / validation failure
- `404` not found
- `500` unexpected server error

## Notes for future scaling
- Add pagination and filtering to `GET /tasks`.
- Add persistence layer; swap the in-memory store for a DB-backed repository.
- Introduce optimistic concurrency (updatedAt check) if edits expand beyond status.

