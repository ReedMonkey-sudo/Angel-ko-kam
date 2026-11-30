const openApiSpec = {
  openapi: "3.0.3",
  info: {
    title: "JsRecon API",
    version: "1.0.0",
    description:
      "JavaScript security analysis platform: single-user authentication and scan management.",
  },
  servers: [{ url: "/", description: "Current server" }],
  tags: [{ name: "User" }],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
      },
    },
    schemas: {
      ApiResponse: {
        type: "object",
        properties: {
          data: {},
          message: { type: "string", example: "SUCCESS" },
        },
      },
      Credentials: {
        type: "object",
        required: ["email", "password"],
        properties: {
          email: { type: "string", format: "email", example: "admin@example.com" },
          password: { type: "string", format: "password", minLength: 8 },
        },
      },
      User: {
        type: "object",
        properties: {
          id: { type: "integer" },
          email: { type: "string", format: "email" },
          createdAt: { type: "string", format: "date-time" },
          updatedAt: { type: "string", format: "date-time" },
        },
      },
    },
  },
  paths: {
    "/api/user": {
      post: {
        tags: ["User"],
        summary: "Create the initial user account",
        description: "Available only while no user exists.",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/Credentials" },
            },
          },
        },
        responses: {
          "200": { description: "Initial user created" },
          "422": { description: "A user already exists or input is invalid" },
        },
      },
      get: {
        tags: ["User"],
        summary: "List users",
        security: [{ bearerAuth: [] }],
        parameters: [
          { in: "query", name: "page", schema: { type: "integer", default: 1 } },
          {
            in: "query",
            name: "limit",
            schema: { type: "integer", default: 20, maximum: 100 },
          },
        ],
        responses: { "200": { description: "Paginated user list" } },
      },
    },
    "/api/user/login": {
      post: {
        tags: ["User"],
        summary: "Log in",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/Credentials" },
            },
          },
        },
        responses: { "200": { description: "JWT and user account" } },
      },
    },
    "/api/user/{id}": {
      parameters: [
        { in: "path", name: "id", required: true, schema: { type: "integer" } },
      ],
      get: {
        tags: ["User"],
        summary: "Get a user",
        security: [{ bearerAuth: [] }],
        responses: { "200": { description: "User details" } },
      },
      patch: {
        tags: ["User"],
        summary: "Update a user",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  email: { type: "string", format: "email" },
                  password: { type: "string", format: "password", minLength: 8 },
                },
              },
            },
          },
        },
        responses: { "200": { description: "User updated" } },
      },
      delete: {
        tags: ["User"],
        summary: "Delete a user",
        security: [{ bearerAuth: [] }],
        responses: { "200": { description: "User deleted" } },
      },
    },
  },
};

export default openApiSpec;