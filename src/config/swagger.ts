const numericStringPattern =
  "^[+-]?(?:\\d+(?:\\.\\d*)?|\\.\\d+)(?:[eE][+-]?\\d+)?$";

const openApiSpec = {
  openapi: "3.0.3",
  info: {
    title: "Foreign Education Student Management API",
    version: "1.0.0",
    description:
      "Admin and staff authentication, student records, and student document management.",
  },
  servers: [{ url: "/", description: "Current server" }],
  tags: [
    { name: "Admin" },
    { name: "Staff" },
    { name: "Students" },
    { name: "Student documents" },
  ],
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
      Staff: {
        type: "object",
        required: ["staffCode", "firstName", "lastName", "email", "phone", "password"],
        properties: {
          staffCode: { type: "string", example: "STF-001" },
          firstName: { type: "string", example: "Asha" },
          lastName: { type: "string", example: "Sharma" },
          email: { type: "string", format: "email" },
          phone: { type: "string", example: "+9779812345678" },
          password: { type: "string", format: "password", minLength: 8 },
          designation: { type: "string", example: "Education Consultant" },
          department: { type: "string", example: "Admissions" },
          role: { type: "string", example: "consultant" },
          employmentStatus: { type: "string", example: "active" },
        },
      },
      StaffUpdate: {
        type: "object",
        properties: {
          staffCode: { type: "string" },
          firstName: { type: "string" },
          lastName: { type: "string" },
          email: { type: "string", format: "email" },
          phone: { type: "string" },
          password: { type: "string", format: "password", minLength: 8 },
          role: { type: "string" },
          accountStatus: { type: "boolean" },
          designation: { type: "string", nullable: true },
          department: { type: "string", nullable: true },
          employmentStatus: { type: "string" },
        },
      },
      Student: {
        type: "object",
        required: ["username", "email", "phone"],
        properties: {
          username: { type: "string", example: "Maya Rai" },
          email: { type: "string", format: "email", example: "maya@example.com" },
          phone: { type: "string", example: "+9779812345678" },
          dateOfBirth: { type: "string", format: "date", nullable: true },
          gender: { type: "string", nullable: true },
          nationality: { type: "string", nullable: true },
          address: { type: "string", nullable: true },
          country: { type: "string", nullable: true },
          fatherName: { type: "string", nullable: true },
          motherName: { type: "string", nullable: true },
          guardianName: { type: "string", nullable: true },
          annualFamilyIncome: {
            oneOf: [
              { type: "string", pattern: numericStringPattern, example: "25000" },
              { type: "number", example: 25000 },
            ],
            nullable: true,
          },
          highestEducation: { type: "string", nullable: true },
          institutionName: { type: "string", nullable: true },
          educationBoard: { type: "string", nullable: true },
          graduationYear: { type: "integer", nullable: true },
          academicPercentage: {
            oneOf: [
              { type: "string", pattern: numericStringPattern, example: "82.5" },
              { type: "number", example: 82.5 },
            ],
            nullable: true,
          },
          academicGpa: {
            oneOf: [
              { type: "string", pattern: numericStringPattern, example: "3.5" },
              { type: "number", example: 3.5 },
            ],
            nullable: true,
          },
          firstChoiceCountry: { type: "string", nullable: true },
          secondChoiceCountry: { type: "string", nullable: true },
          thirdChoiceCountry: { type: "string", nullable: true },
          preferredCourse: { type: "string", nullable: true },
          preferredStudyLevel: { type: "string", nullable: true },
          preferredIntake: { type: "string", nullable: true },
          estimatedBudget: {
            oneOf: [
              { type: "string", pattern: numericStringPattern, example: "25000" },
              { type: "number", example: 25000 },
            ],
            nullable: true,
          },
          budgetCurrency: { type: "string", example: "NPR" },
        },
      },
      StudentUpdate: {
        type: "object",
        properties: {
          username: { type: "string" },
          email: { type: "string", format: "email" },
          phone: { type: "string" },
          dateOfBirth: { type: "string", format: "date", nullable: true },
          gender: { type: "string", nullable: true },
          nationality: { type: "string", nullable: true },
          address: { type: "string", nullable: true },
          country: { type: "string", nullable: true },
          highestEducation: { type: "string", nullable: true },
          institutionName: { type: "string", nullable: true },
          educationBoard: { type: "string", nullable: true },
          graduationYear: { type: "integer", nullable: true },
          firstChoiceCountry: { type: "string", nullable: true },
          secondChoiceCountry: { type: "string", nullable: true },
          thirdChoiceCountry: { type: "string", nullable: true },
          preferredCourse: { type: "string", nullable: true },
          secondPreferredCourse: { type: "string", nullable: true },
          preferredStudyLevel: { type: "string", nullable: true },
          preferredIntake: { type: "string", nullable: true },
        },
      },
      StudentDocumentMetadata: {
        type: "object",
        properties: {
          title: { type: "string", maxLength: 150, example: "Passport" },
          description: { type: "string", nullable: true },
        },
      },
    },
  },
  paths: {
    "/api/admin": {
      post: {
        tags: ["Admin"],
        summary: "Create the initial admin account",
        description: "Available only while no admin account exists.",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/Credentials" },
            },
          },
        },
        responses: {
          "200": { description: "Initial admin created" },
          "422": { description: "An admin already exists or input is invalid" },
        },
      },
      get: {
        tags: ["Admin"],
        summary: "List admin accounts",
        security: [{ bearerAuth: [] }],
        parameters: [
          { in: "query", name: "page", schema: { type: "integer", default: 1 } },
          { in: "query", name: "limit", schema: { type: "integer", default: 20, maximum: 100 } },
        ],
        responses: { "200": { description: "Paginated admin list" } },
      },
    },
    "/api/admin/login": {
      post: {
        tags: ["Admin"],
        summary: "Log in as admin",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/Credentials" },
            },
          },
        },
        responses: { "200": { description: "JWT and admin account" } },
      },
    },
    "/api/staff": {
      get: {
        tags: ["Staff"],
        summary: "List staff accounts",
        security: [{ bearerAuth: [] }],
        parameters: [
          { in: "query", name: "page", schema: { type: "integer", default: 1 } },
          { in: "query", name: "limit", schema: { type: "integer", default: 20, maximum: 100 } },
          { in: "query", name: "search", schema: { type: "string" } },
        ],
        responses: { "200": { description: "Paginated staff list" } },
      },
      post: {
        tags: ["Staff"],
        summary: "Create a staff account (admin only)",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/Staff" },
            },
          },
        },
        responses: { "200": { description: "Staff account created" } },
      },
    },
    "/api/staff/login": {
      post: {
        tags: ["Staff"],
        summary: "Log in as staff",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["email", "password"],
                properties: {
                  email: { type: "string", format: "email" },
                  password: { type: "string", format: "password" },
                },
              },
            },
          },
        },
        responses: { "200": { description: "JWT and staff account" } },
      },
    },
    "/api/staff/me": {
      get: {
        tags: ["Staff"],
        summary: "Get the signed-in staff profile",
        security: [{ bearerAuth: [] }],
        responses: { "200": { description: "Staff profile" } },
      },
      patch: {
        tags: ["Staff"],
        summary: "Update the signed-in staff profile",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  firstName: { type: "string" },
                  lastName: { type: "string" },
                  phone: { type: "string" },
                  address: { type: "string", nullable: true },
                  city: { type: "string", nullable: true },
                  country: { type: "string", nullable: true },
                  profilePhoto: { type: "string", nullable: true },
                },
              },
            },
          },
        },
        responses: { "200": { description: "Updated staff profile" } },
      },
    },
    "/api/staff/{id}": {
      parameters: [
        { in: "path", name: "id", required: true, schema: { type: "integer" } },
      ],
      get: {
        tags: ["Staff"],
        summary: "Get a staff account (admin only)",
        security: [{ bearerAuth: [] }],
        responses: { "200": { description: "Staff account" } },
      },
      patch: {
        tags: ["Staff"],
        summary: "Update a staff account (admin only)",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/StaffUpdate" },
            },
          },
        },
        responses: { "200": { description: "Updated staff account" } },
      },
      delete: {
        tags: ["Staff"],
        summary: "Delete a staff account (admin only)",
        security: [{ bearerAuth: [] }],
        responses: { "200": { description: "Staff account deleted" } },
      },
    },
    "/api/user": {
      get: {
        tags: ["Students"],
        summary: "List students",
        security: [{ bearerAuth: [] }],
        parameters: [
          { in: "query", name: "page", schema: { type: "integer", default: 1 } },
          { in: "query", name: "limit", schema: { type: "integer", default: 20, maximum: 100 } },
        ],
        responses: { "200": { description: "Paginated student list" } },
      },
      post: {
        tags: ["Students"],
        summary: "Create a student",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/Student" },
            },
          },
        },
        responses: { "200": { description: "Student created" } },
      },
    },
    "/api/user/{id}": {
      parameters: [
        { in: "path", name: "id", required: true, schema: { type: "integer" } },
      ],
      get: {
        tags: ["Students"],
        summary: "Get a student",
        security: [{ bearerAuth: [] }],
        responses: { "200": { description: "Student details" } },
      },
      patch: {
        tags: ["Students"],
        summary: "Update a student",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/StudentUpdate" },
            },
          },
        },
        responses: { "200": { description: "Student updated" } },
      },
      delete: {
        tags: ["Students"],
        summary: "Delete a student",
        security: [{ bearerAuth: [] }],
        responses: { "200": { description: "Student deleted" } },
      },
    },
    "/api/documents/student/{studentId}": {
      parameters: [
        { in: "path", name: "studentId", required: true, schema: { type: "integer" } },
      ],
      get: {
        tags: ["Student documents"],
        summary: "List a student's documents",
        security: [{ bearerAuth: [] }],
        responses: { "200": { description: "Student documents" } },
      },
      post: {
        tags: ["Student documents"],
        summary: "Upload a PDF or image for a student",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "multipart/form-data": {
              schema: {
                type: "object",
                required: ["file"],
                properties: {
                  file: {
                    type: "string",
                    format: "binary",
                    description: "PDF, JPG, PNG, or WEBP; maximum 10 MB",
                  },
                  title: { type: "string", maxLength: 150 },
                  description: { type: "string", maxLength: 2000 },
                },
              },
            },
          },
        },
        responses: { "200": { description: "Document uploaded" } },
      },
    },
    "/api/documents/{id}": {
      parameters: [
        { in: "path", name: "id", required: true, schema: { type: "integer" } },
      ],
      get: {
        tags: ["Student documents"],
        summary: "Get a student document",
        security: [{ bearerAuth: [] }],
        responses: { "200": { description: "Document metadata" } },
      },
      patch: {
        tags: ["Student documents"],
        summary: "Update document title or description",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/StudentDocumentMetadata" },
            },
          },
        },
        responses: { "200": { description: "Document updated" } },
      },
      delete: {
        tags: ["Student documents"],
        summary: "Delete a student document",
        security: [{ bearerAuth: [] }],
        responses: { "200": { description: "Document deleted" } },
      },
    },
  },
};

export default openApiSpec;
