# Foreign Education Management API

Frontend reference for the active admin, staff, student, and student-document APIs.

## Base URL and interactive API docs

The API base URL is:

```text
http://localhost:9000/api
```

Use the configured `PORT` if the server runs on a different port.

- Swagger UI: `http://localhost:9000/api-docs`
- OpenAPI JSON: `http://localhost:9000/api-docs.json`

Swagger UI lets you submit requests directly. For protected endpoints, use the **Authorize** button and enter `Bearer <token>`.

## Authentication

Protected endpoints require this HTTP header:

```http
Authorization: Bearer <JWT>
```

1. If no admin account exists, create the initial one with `POST /api/admin`.
2. Log in using `POST /api/admin/login` or `POST /api/staff/login`.
3. Read the returned `data.token` and send it as a bearer token.

Admins can create and manage staff. Admins and staff can manage students and student documents. A staff member can read and update their own profile through `/api/staff/me`; only admins can manage other staff accounts.

There is no student login endpoint in this API. Students are records managed by staff/admin.
Admin and staff JWTs expire after 7 days. There is no refresh-token or logout endpoint.

## Standard responses

Successful requests return HTTP 200 with this envelope:

```json
{
  "data": {},
  "message": "SUCCESS"
}
```

List endpoints put pagination information inside `data`:

```json
{
  "data": {
    "items": [],
    "page": 1,
    "totalItems": 0,
    "totalPages": 0
  },
  "message": "SUCCESS"
}
```

Errors return `{ "success": false, "error": "...", "message": "..." }`. Missing/invalid authentication returns 401, missing records return 404, and invalid input returns 422. The current role-check middleware may return 500 for an authenticated account with the wrong role; frontends should handle every non-2xx response as an error.

## Endpoint summary

| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| POST | `/api/admin` | Public, first admin only | Create the initial admin |
| POST | `/api/admin/login` | Public | Admin login |
| GET | `/api/admin?page=&limit=` | Admin | List admin accounts |
| POST | `/api/staff` | Admin | Create a staff account |
| POST | `/api/staff/login` | Public | Staff login |
| GET | `/api/staff?page=&limit=&search=` | Admin | Search/list staff |
| GET | `/api/staff/me` | Staff | Get own staff profile |
| PATCH | `/api/staff/me` | Staff | Update own permitted profile fields |
| GET | `/api/staff/{id}` | Admin | Get a staff account |
| PATCH | `/api/staff/{id}` | Admin | Update a staff account |
| DELETE | `/api/staff/{id}` | Admin | Delete a staff account |
| GET | `/api/user?page=&limit=` | Admin or staff | List students |
| POST | `/api/user` | Admin or staff | Create a student |
| GET | `/api/user/{id}` | Admin or staff | Get a student |
| PATCH | `/api/user/{id}` | Admin or staff | Update a student |
| DELETE | `/api/user/{id}` | Admin or staff | Delete a student |
| GET | `/api/documents/student/{studentId}` | Admin or staff | List a student's documents |
| POST | `/api/documents/student/{studentId}` | Admin or staff | Upload a PDF/image |
| GET | `/api/documents/{id}` | Admin or staff | Get document metadata |
| PATCH | `/api/documents/{id}` | Admin or staff | Update document title/description |
| DELETE | `/api/documents/{id}` | Admin or staff | Delete a document and its stored file |

`{id}` and `{studentId}` are positive integer path parameters.

## Admin endpoints

### `POST /api/admin` - Create the initial admin

This public bootstrap endpoint works only while the admin table is empty. The password must contain at least 8 characters.

```json
{
  "email": "admin@example.com",
  "password": "change-this-password"
}
```

### `POST /api/admin/login` - Log in

```json
{
  "email": "admin@example.com",
  "password": "change-this-password"
}
```

The response contains `data.token` and `data.user`.

### `GET /api/admin` - List admin accounts

Admin bearer token required.

| Query | Type | Default | Limits |
|---|---|---:|---|
| `page` | integer | 1 | Must be positive |
| `limit` | integer | 20 | 1-100 |

## Staff endpoints

### `POST /api/staff` - Create staff

Admin bearer token required. Required fields are `staffCode`, `firstName`, `lastName`, `email`, `phone`, and `password`. Password length is 8-255 characters.

Example:

```json
{
  "staffCode": "STF-001",
  "firstName": "Asha",
  "lastName": "Sharma",
  "email": "asha@example.com",
  "phone": "+9779812345678",
  "password": "change-this-password",
  "designation": "Education Consultant",
  "department": "Admissions",
  "role": "consultant",
  "employmentStatus": "active",
  "employmentType": "full-time",
  "joiningDate": "2026-01-15",
  "assignedCountries": "Australia, Canada",
  "languages": "English, Nepali",
  "experienceYears": 3
}
```

Optional staff fields:

| Field | Type / constraints |
|---|---|
| `alternativePhone` | string, max 20, or `null` |
| `gender` | string, max 20, or `null` |
| `dateOfBirth`, `joiningDate`, `leavingDate` | `YYYY-MM-DD`, ISO datetime, or `null` |
| `address` | string, max 255, or `null` |
| `city` | string, max 100, or `null` |
| `country` | string, max 100, or `null` |
| `profilePhoto` | string or `null` |
| `role` | string, max 50; job role, not the login permission |
| `accountStatus`, `isEmailVerified` | boolean |
| `designation` | string, max 100, or `null` |
| `department` | string, max 100, or `null` |
| `employmentStatus` | string, max 30 |
| `employmentType` | string, max 50, or `null` |
| `managerId` | positive integer or `null` |
| `specialization` | string, max 255, or `null` |
| `assignedCountries`, `languages`, `notes` | string or `null` |
| `experienceYears` | non-negative integer or `null` |
| `emergencyContactName` | string, max 100, or `null` |
| `emergencyContactPhone` | string, max 20, or `null` |

Staff code, email, and phone must be unique.

### `POST /api/staff/login` - Log in

```json
{
  "email": "asha@example.com",
  "password": "change-this-password"
}
```

The response contains `data.token` and `data.staff`. Inactive staff cannot log in.

### Staff listing and management

- `GET /api/staff`: admin-only. Optional query parameters: `page` (positive integer, default 1), `limit` (1-100, default 20), `search` (matches staff code, first/last name, email, or phone).
- `GET /api/staff/{id}`: admin-only.
- `PATCH /api/staff/{id}`: admin-only. Accepts any optional field from the staff creation list; send at least one field. Password, if provided, is hashed before saving.
- `DELETE /api/staff/{id}`: admin-only.

### Staff's own profile

`GET /api/staff/me` returns the authenticated staff member's profile. `PATCH /api/staff/me` accepts one or more of these fields:

```json
{
  "firstName": "Asha",
  "phone": "+9779812345678",
  "address": "Kathmandu",
  "emergencyContactName": "Rita Sharma",
  "emergencyContactPhone": "+9779800000000"
}
```

Permitted fields: `firstName`, `lastName`, `phone`, `alternativePhone`, `gender`, `dateOfBirth`, `address`, `city`, `country`, `profilePhoto`, `emergencyContactName`, `emergencyContactPhone`, and `notes`. Staff cannot change their own staff code, login email/password, account status, or job role here.

## Student endpoints

### `POST /api/user` - Create a student

Admin or staff bearer token required. `username`, `email`, and `phone` are required. Email and phone must be unique. The server generates and hashes an internal password; it is not returned.

```json
{
  "username": "Maya Rai",
  "email": "maya@example.com",
  "phone": "+9779812345678",
  "dateOfBirth": "2005-04-21",
  "gender": "Female",
  "nationality": "Nepali",
  "address": "Kathmandu, Nepal",
  "fatherName": "Hari Rai",
  "fatherOccupation": "Business owner",
  "fatherContact": "+9779800000001",
  "highestEducation": "High school",
  "institutionName": "Example College",
  "educationBoard": "NEB",
  "graduationYear": 2025,
  "academicPercentage": 82.5,
  "firstChoiceCountry": "Australia",
  "preferredCourse": "Bachelor of Information Technology",
  "preferredStudyLevel": "Bachelor",
  "preferredIntake": "February 2027",
  "estimatedBudget": 25000,
  "budgetCurrency": "AUD"
}
```

Optional student fields:

- Personal/contact: `dateOfBirth` (`YYYY-MM-DD` or `null`), `gender`, `nationality`, `location`, `country`, `city`, `address`, `photo`, `legalPhoto`.
- Family: `fatherName`, `fatherOccupation`, `fatherContact`, `motherName`, `motherOccupation`, `motherContact`, `guardianName`, `guardianOccupation`, `guardianContact`, `maritalStatus`.
- Finance/sponsor: `annualFamilyIncome`, `incomeCurrency`, `sponsorName`, `sponsorRelationship`, `sponsorOccupation`, `sponsorAnnualIncome`, `estimatedBudget`, `budgetCurrency`.
- Education: `highestEducation`, `institutionName`, `educationBoard`, `graduationYear`, `academicPercentage`, `academicGpa`.
- Study plans: `firstChoiceCountry`, `secondChoiceCountry`, `thirdChoiceCountry`, `preferredCourse`, `secondPreferredCourse`, `preferredStudyLevel`, `preferredIntake`.

Income, GPA, percentage, and budget values accept JSON numbers or strings; `graduationYear` must be a JSON integer. Nullable profile fields can be sent as `null`.

### Student CRUD

- `GET /api/user`: list students. Optional `page` (positive integer, default 1) and `limit` (1-100, default 20).
- `GET /api/user/{id}`: get one student.
- `PATCH /api/user/{id}`: send any one or more of the student fields above. The request cannot be empty. Email and phone must remain unique.
- `DELETE /api/user/{id}`: delete the student. Student-linked documents are also removed from the database.

Student responses exclude passwords.

## Student documents

All document endpoints require an admin or staff bearer token.

### `GET /api/documents/student/{studentId}`

Returns the student's documents, newest first. The student must exist.

### `POST /api/documents/student/{studentId}` - Upload

Send `multipart/form-data` with a single file field named `file`. Accepted file types are PDF, JPG/JPEG, PNG, and WEBP. Maximum file size is 10 MB. Optional form fields:

| Field | Type / constraints |
|---|---|
| `title` | string, 1-150 characters; defaults to the uploaded filename |
| `description` | string up to 2000 characters, or `null` |

Example using `fetch`:

```js
const form = new FormData();
form.append("file", fileInput.files[0]);
form.append("title", "Passport");
form.append("description", "Passport scan for the application");

const response = await fetch(
  `${API_BASE_URL}/documents/student/${studentId}`,
  {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: form
  }
);
const result = await response.json();
```

Do not set the multipart `Content-Type` header manually; the browser adds its boundary.

### Document read/update/delete

- `GET /api/documents/{id}`: returns document metadata, including `fileUrl`.
- `PATCH /api/documents/{id}`: JSON body with at least one field:

  ```json
  {
    "title": "Updated passport",
    "description": "Replacement scan"
  }
  ```

  `title` is 1-150 characters; `description` is up to 2000 characters or `null`.
- `DELETE /api/documents/{id}`: deletes the stored file and its database record.

## Frontend request examples

```js
const API_BASE_URL = "http://localhost:9000/api";

async function loginStaff(email, password) {
  const response = await fetch(`${API_BASE_URL}/staff/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.message || "Login failed");
  return result.data.token;
}

async function listStudents(token, page = 1, limit = 20) {
  const response = await fetch(
    `${API_BASE_URL}/user?page=${page}&limit=${limit}`,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  const result = await response.json();
  if (!response.ok) throw new Error(result.message || "Could not load students");
  return result.data;
}
```

For JSON requests, send `Content-Type: application/json`. Use the bearer token for all protected endpoints. Keep tokens out of URLs and do not send a student's internal password from the frontend.