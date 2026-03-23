# Simplified Group Medical Insurance API

## Overview
This simplified API focuses only on storing form submissions without CRUD operations. It provides a single endpoint to submit complete insurance applications.

## Base URL
```
http://localhost:3001
```

## Single Endpoint

### Submit Complete Application
```http
POST /application/submit
Content-Type: application/json
```

## Request Body Structure

```json
{
  "nationalId": "1234567890123",
  "fullName": "John Doe",
  "dateOfBirth": "1990-05-15",
  "gender": "male",
  "maritalStatus": "married",
  "height": 175.5,
  "weight": 70.2,
  "employment": {
    "companyName": "Tech Corp",
    "jobTitle": "Software Engineer",
    "salary": 75000.00
  },
  "medical": {
    "conditions": "Hypertension, Asthma",
    "allergies": "Penicillin, Peanuts"
  },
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
  ],
  "declaration": {
    "agreed": true,
    "signedAt": "2024-03-19T10:30:00Z"
  }
}
```

## Field Validation

### Applicant Information
- `nationalId`: Required, unique string
- `fullName`: Required string
- `dateOfBirth`: Required date (YYYY-MM-DD format)
- `gender`: Required enum (`male`, `female`, `other`)
- `maritalStatus`: Required enum (`single`, `married`, `divorced`, `widowed`)
- `height`: Required number (50-300 cm)
- `weight`: Required number (20-500 kg)

### Employment Information
- `companyName`: Required string
- `jobTitle`: Required string
- `salary`: Required number (>= 0)

### Medical Information
- `conditions`: Optional string
- `allergies`: Optional string

### Beneficiaries
- Array of beneficiary objects
- Each beneficiary must have:
  - `name`: Required string
  - `relationship`: Required string
  - `percentage`: Required number (1-100)
- **Total percentage for all beneficiaries cannot exceed 100%**

### Declaration
- `agreed`: Required boolean
- `signedAt`: Optional date (defaults to current date if not provided)

## Success Response

```json
{
  "message": "Application submitted successfully",
  "applicationId": "550e8400-e29b-41d4-a716-446655440000"
}
```

## Error Responses

### Validation Error (400)
```json
{
  "message": [
    "nationalId should not be empty",
    "height must not be less than 50",
    "Total beneficiary percentage cannot exceed 100%"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

### Duplicate Application (400)
```json
{
  "message": "An application with this national ID already exists",
  "error": "Bad Request",
  "statusCode": 400
}
```

## Environment Setup

Create a `.env` file:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_password
DB_DATABASE=medical_insurance
NODE_ENV=development
```

## How It Works

1. **Single Form Submission**: All data is submitted in one request
2. **Validation**: Comprehensive validation of all fields
3. **Database Storage**: Creates related records in all tables
4. **Transaction Safety**: Ensures data consistency
5. **No CRUD**: Only stores data, no read/update/delete operations

## Complete Example

### Request
```bash
curl -X POST http://localhost:3001/application/submit \
  -H "Content-Type: application/json" \
  -d '{
    "nationalId": "9876543210987",
    "fullName": "Alice Smith",
    "dateOfBirth": "1985-08-22",
    "gender": "female",
    "maritalStatus": "married",
    "height": 165.0,
    "weight": 60.5,
    "employment": {
      "companyName": "Healthcare Inc",
      "jobTitle": "Nurse Practitioner",
      "salary": 85000.00
    },
    "medical": {
      "conditions": "None",
      "allergies": "None"
    },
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
    ],
    "declaration": {
      "agreed": true,
      "signedAt": "2024-03-19T10:30:00Z"
    }
  }'
```

### Response
```json
{
  "message": "Application submitted successfully",
  "applicationId": "a1b2c3d4-e5f6-7890-abcd-ef1234567890"
}
```

## Database Tables Created

The application will create the following tables in PostgreSQL:
- `applicants` - Main applicant information
- `employment` - Employment details (linked to applicants)
- `medical` - Medical information (linked to applicants)
- `beneficiaries` - Beneficiary information (linked to applicants)
- `declarations` - Declaration agreements (linked to applicants)

All relationships are properly established with foreign key constraints.
