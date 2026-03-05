export const swaggerSpec = {
  openapi: "3.0.0",
  info: {
    title: "Juan Assignment Logbook API",
    version: "1.0.0",
  },
  paths: {
    "/api/v1/assignments": {
      get: { summary: "Get all assignments" },
      post: { summary: "Create assignment" },
    },
    "/api/v1/assignments/{id}": {
      get: { summary: "Get assignment detail" },
      put: { summary: "Update assignment" },
      delete: { summary: "Delete assignment" },
    },
  },
}