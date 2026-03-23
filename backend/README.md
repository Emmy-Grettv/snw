# Group Medical Insurance Backend

A comprehensive NestJS backend for managing group medical insurance applications with PostgreSQL database.

## Features

- **Modular Architecture**: Organized into separate modules for applicants, employment, medical, beneficiaries, and declarations
- **TypeORM Integration**: Full database ORM with PostgreSQL
- **Data Validation**: Comprehensive DTO validation using class-validator
- **Error Handling**: Proper HTTP status codes and NestJS exception handling
- **Relationship Management**: One-to-one and one-to-many relationships between entities
- **Transaction Support**: Ready for database transactions when creating complete applications

## Tech Stack

- **NestJS** - Progressive Node.js framework
- **TypeORM** - ORM for TypeScript and JavaScript
- **PostgreSQL** - Relational database
- **class-validator** - Validation decorators
- **class-transformer** - Data transformation
- **UUID** - Unique identifier generation

## Project Structure

```
src/
├── applicants/
│   ├── entity/applicant.entity.ts
│   ├── dto/create-applicant.dto.ts
│   ├── dto/update-applicant.dto.ts
│   ├── applicants.controller.ts
│   ├── applicants.service.ts
│   └── applicants.module.ts
├── employment/
│   ├── entity/employment.entity.ts
│   ├── dto/create-employment.dto.ts
│   ├── employment.controller.ts
│   ├── employment.service.ts
│   └── employment.module.ts
├── medical/
│   ├── entity/medical.entity.ts
│   ├── dto/create-medical.dto.ts
│   ├── medical.controller.ts
│   ├── medical.service.ts
│   └── medical.module.ts
├── beneficiaries/
│   ├── entity/beneficiary.entity.ts
│   ├── dto/create-beneficiary.dto.ts
│   ├── dto/create-beneficiaries-bulk.dto.ts
│   ├── beneficiaries.controller.ts
│   ├── beneficiaries.service.ts
│   └── beneficiaries.module.ts
├── declarations/
│   ├── entity/declaration.entity.ts
│   ├── dto/create-declaration.dto.ts
│   ├── declarations.controller.ts
│   ├── declarations.service.ts
│   └── declarations.module.ts
├── app.module.ts
└── main.ts
```

## Database Schema

### Applicants
- id (UUID, primary key)
- nationalId (string, unique)
- fullName (string)
- dateOfBirth (date)
- gender (enum: male, female, other)
- maritalStatus (enum: single, married, divorced, widowed)
- height (float)
- weight (float)
- createdAt (timestamp)

### Employment (One-to-One with Applicants)
- id (UUID, primary key)
- applicantId (UUID, foreign key)
- companyName (string)
- jobTitle (string)
- salary (float)

### Medical (One-to-One with Applicants)
- id (UUID, primary key)
- applicantId (UUID, foreign key)
- conditions (text)
- allergies (text)

### Beneficiaries (One-to-Many with Applicants)
- id (UUID, primary key)
- applicantId (UUID, foreign key)
- name (string)
- relationship (string)
- percentage (integer, 1-100)

### Declarations (One-to-One with Applicants)
- id (UUID, primary key)
- applicantId (UUID, foreign key)
- agreed (boolean)
- signedAt (timestamp)

## API Endpoints

### Applicants
- `POST /applicants` - Create new applicant
- `GET /applicants` - Get all applicants with relations
- `GET /applicants/:id` - Get applicant by ID with relations
- `PATCH /applicants/:id` - Update applicant
- `DELETE /applicants/:id` - Delete applicant

### Employment
- `POST /employment/:applicantId` - Create employment record
- `PATCH /employment/:applicantId` - Update employment record
- `DELETE /employment/:applicantId` - Delete employment record

### Medical
- `POST /medical/:applicantId` - Create medical record
- `PATCH /medical/:applicantId` - Update medical record
- `DELETE /medical/:applicantId` - Delete medical record

### Beneficiaries
- `POST /beneficiaries/:applicantId` - Create single beneficiary
- `POST /beneficiaries/bulk/:applicantId` - Create multiple beneficiaries
- `GET /beneficiaries/:applicantId` - Get all beneficiaries for applicant
- `PATCH /beneficiaries/:id` - Update beneficiary
- `DELETE /beneficiaries/:id` - Delete beneficiary

### Declarations
- `POST /declarations/:applicantId` - Create declaration
- `PATCH /declarations/:applicantId` - Update declaration
- `DELETE /declarations/:applicantId` - Delete declaration

## Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_password
DB_DATABASE=medical_insurance
NODE_ENV=development
```

4. Start the application:
```bash
# Development mode
npm run start:dev

# Production mode
npm run build
npm run start
```

The server will start on `http://localhost:3001`

## Validation Rules

### Applicants
- nationalId: Required, unique
- fullName: Required, string
- dateOfBirth: Required, valid date
- gender: Required, enum (male, female, other)
- maritalStatus: Required, enum (single, married, divorced, widowed)
- height: Required, number between 50-300 cm
- weight: Required, number between 20-500 kg

### Employment
- companyName: Required, string
- jobTitle: Required, string
- salary: Required, number >= 0

### Medical
- conditions: Optional, text
- allergies: Optional, text

### Beneficiaries
- name: Required, string
- relationship: Required, string
- percentage: Required, number between 1-100
- Total percentage for an applicant cannot exceed 100%

### Declarations
- agreed: Optional, boolean
- signedAt: Optional, ISO date string

## Error Handling

The API uses proper HTTP status codes:
- `200 OK` - Successful GET requests
- `201 Created` - Successful POST requests
- `204 No Content` - Successful DELETE requests
- `400 Bad Request` - Validation errors
- `404 Not Found` - Resource not found
- `409 Conflict` - Duplicate resource (e.g., national ID already exists)

## Example Usage

See `API_EXAMPLES.md` for detailed API request examples.

## Development

### Running Tests
```bash
npm test
```

### Building for Production
```bash
npm run build
```

### Database Migrations
The application uses TypeORM synchronization in development mode. For production, consider using proper migrations.

## License

MIT License
