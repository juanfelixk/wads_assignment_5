# Juan Assignment Log Book API

## Assignment Object Schema

```json
{
  "id": "string",
  "title": "string",
  "course": "string",
  "dueDate": "YYYY-MM-DD",
  "status": "pending | completed",
  "createdAt": "timestamp"
}
```

## API Design Table

| Method | Endpoint | Description | Request Body | Success Response | Error Response |
|------|------|-------------|-------------|-------------|-------------|
| GET | /api/v1/assignments | Get all assignments | None | { "data": [{"id":"1", "title":"WADS Final Project", "course":"Web Application Development", "dueDate":"2026-03-10", "status":"pending", "createdAt":"2026-03-05"}]} | { "error":"Failed to retrieve assignments" } |
| POST | /api/v1/assignments | Create new assignment | { "title":"WADS Final Project", "course":"Web Application Development", "dueDate":"2026-03-10", "status":"pending" } | { "id":"1", "title":"WADS Final Project", "course":"Web Application Development", "dueDate":"2026-03-10", "status":"pending", "createdAt":"2026-03-05" } | { "error":"Missing required fields" }
GET | /api/v1/assignments/{id} | Get assignment details | None | { "id":"1", "title":"WADS Final Project", "course":"Web Application Development", "dueDate":"2026-03-10", "status":"pending", "createdAt":"2026-03-05" } | { "error":"Assignment not found" } |
PUT | /api/v1/assignments/{id} | Update assignment | { "title":"Updated Assignment Title", "course":"WADS", "dueDate":"2026-03-12", "status":"completed" } | { "id":"1", "title":"Updated Assignment Title", "course":"WADS", "dueDate":"2026-03-12", "status":"completed", "createdAt":"2026-03-05" } | { "error":"Assignment not found" } |
DELETE | /api/v1/assignments/{id} | Delete assignment | None | { "message":"Assignment deleted successfully" } | { "error":"Assignment not found" }