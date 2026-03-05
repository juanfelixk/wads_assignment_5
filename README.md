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

# API Design Table

| Method | Endpoint | Description | Request Body | Success Response | Error Response |
|------|------|-------------|-------------|-------------|-------------|
| GET | /api/v1/assignments | Get all assignments | None | { "data": [{"id":"1", "title":"WADS Final Project", "course":"Web Application Development", "dueDate":"2026-03-10", "status":"pending", "createdAt":"2026-03-05"}]} | { "error":"Failed to retrieve assignments" } |