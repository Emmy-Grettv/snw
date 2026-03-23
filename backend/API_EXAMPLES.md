# Group Medical Insurance API - Example Requests

## Base URL
```
http://localhost:3001
```

## Applicants Endpoints

### Create Applicant
```http
POST /applicants
Content-Type: application/json

{
  "nationalId": "1234567890123",
  "fullName": "John Doe",
  "dateOfBirth": "1990-05-15",
  "gender": "male",
  "maritalStatus": "married",
  "height": 175.5,
  "weight": 70.2
}
```

### Get All Applicants
```http
GET /applicants
```

### Get Applicant by ID
```http
GET /applicants/{applicant-id}
```

### Update Applicant
```http
PATCH /applicants/{applicant-id}
Content-Type: application/json

{
  "weight": 72.0
}
```

### Delete Applicant
```http
DELETE /applicants/{applicant-id}
```

## Employment Endpoints

### Create Employment Record
```http
POST /employment/{applicant-id}
Content-Type: application/json

{
  "companyName": "Tech Corp",
  "jobTitle": "Software Engineer",
  "salary": 75000.00
}
```

### Update Employment Record
```http
PATCH /employment/{applicant-id}
Content-Type: application/json

{
  "salary": 80000.00
}
```

### Delete Employment Record
```http
DELETE /employment/{applicant-id}
```

## Medical Endpoints

### Create Medical Record
```http
POST /medical/{applicant-id}
Content-Type: application/json

{
  "conditions": "Hypertension, Asthma",
  "allergies": "Penicillin, Peanuts"
}
```

### Update Medical Record
```http
PATCH /medical/{applicant-id}
Content-Type: application/json

{
  "allergies": "Penicillin"
}
```

### Delete Medical Record
```http
DELETE /medical/{applicant-id}
```

## Beneficiaries Endpoints

### Create Single Beneficiary
```http
POST /beneficiaries/{applicant-id}
Content-Type: application/json

{
  "name": "Jane Doe",
  "relationship": "spouse",
  "percentage": 50
}
```

### Create Multiple Beneficiaries (Bulk)
```http
POST /beneficiaries/bulk/{applicant-id}
Content-Type: application/json

{
  "beneficiaries": [
    {
      "name": "Jane Doe",
      "relationship": "spouse",
      "percentage": 50
    },
    {
      "name": "Johnny Doe",
      "relationship": "child",
      "percentage": 30
    },
    {
      "name": "Sarah Doe",
      "relationship": "child",
      "percentage": 20
    }
  ]
}
```

### Get Beneficiaries by Applicant
```http
GET /beneficiaries/{applicant-id}
```

### Update Beneficiary
```http
PATCH /beneficiaries/{beneficiary-id}
Content-Type: application/json

{
  "percentage": 40
}
```

### Delete Beneficiary
```http
DELETE /beneficiaries/{beneficiary-id}
```

## Declarations Endpoints

### Create Declaration
```http
POST /declarations/{applicant-id}
Content-Type: application/json

{
  "agreed": true,
  "signedAt": "2024-03-19T10:30:00Z"
}
```

### Update Declaration
```http
PATCH /declarations/{applicant-id}
Content-Type: application/json

{
  "agreed": true,
  "signedAt": "2024-03-19T11:00:00Z"
}
```

### Delete Declaration
```http
DELETE /declarations/{applicant-id}
```

## Complete Application Flow Example

### 1. Create Applicant
```http
POST /applicants
Content-Type: application/json

{
  "nationalId": "9876543210987",
  "fullName": "Alice Smith",
  "dateOfBirth": "1985-08-22",
  "gender": "female",
  "maritalStatus": "married",
  "height": 165.0,
  "weight": 60.5
}
```

Response:
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "nationalId": "9876543210987",
  "fullName": "Alice Smith",
  "dateOfBirth": "1985-08-22",
  "gender": "female",
  "maritalStatus": "married",
  "height": 165,
  "weight": 60.5,
  "createdAt": "2024-03-19T10:00:00.000Z"
}
```

### 2. Add Employment Record
```http
POST /employment/550e8400-e29b-41d4-a716-446655440000
Content-Type: application/json

{
  "companyName": "Healthcare Inc",
  "jobTitle": "Nurse Practitioner",
  "salary": 85000.00
}
```

### 3. Add Medical Record
```http
POST /medical/550e8400-e29b-41d4-a716-446655440000
Content-Type: application/json

{
  "conditions": "None",
  "allergies": "None"
}
```

### 4. Add Beneficiaries
```http
POST /beneficiaries/bulk/550e8400-e29b-41d4-a716-446655440000
Content-Type: application/json

{
  "beneficiaries": [
    {
      "name": "Bob Smith",
      "relationship": "spouse",
      "percentage": 60
    },
    {
      "name": "Emma Smith",
      "relationship": "child",
      "percentage": 40
    }
  ]
}
```

### 5. Add Declaration
```http
POST /declarations/550e8400-e29b-41d4-a716-446655440000
Content-Type: application/json

{
  "agreed": true,
  "signedAt": "2024-03-19T10:30:00Z"
}
```

### 6. View Complete Application
```http
GET /applicants/550e8400-e29b-41d4-a716-446655440000
```

## Error Responses

### Validation Error (400)
```json
{
  "message": [
    "nationalId should not be empty",
    "fullName must be a string",
    "dateOfBirth must be a Date instance"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

### Conflict Error (409)
```json
{
  "message": "Applicant with this national ID already exists",
  "error": "Conflict",
  "statusCode": 409
}
```

### Not Found Error (404)
```json
{
  "message": "Applicant with ID 550e8400-e29b-41d4-a716-446655440000 not found",
  "error": "Not Found",
  "statusCode": 404
}
```

## Environment Variables

Create a `.env` file in the root directory:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_password
DB_DATABASE=medical_insurance
NODE_ENV=development
```

## Database Schema

The application uses PostgreSQL with the following tables:

- **applicants**: Main applicant information
- **employment**: Employment details linked to applicants
- **medical**: Medical history linked to applicants  
- **beneficiaries**: Beneficiary information linked to applicants
- **declarations**: Declaration agreements linked to applicants

All tables use UUID primary keys and have foreign key relationships to the applicants table.
