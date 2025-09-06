# Healthcare Backend API

A comprehensive healthcare management system backend built with Node.js, Express, PostgreSQL, and JWT authentication.

## Features

- **User Authentication**: JWT-based authentication with secure password hashing
- **Patient Management**: Full CRUD operations for patient records
- **Doctor Management**: Complete doctor profile management
- **Patient-Doctor Mapping**: Assign doctors to patients with tracking
- **Data Validation**: Comprehensive input validation using express-validator
- **Security**: Protected routes with JWT middleware

## Tech Stack

- **Backend**: Node.js with Express.js v4.18.2
- **Database**: PostgreSQL with Sequelize ORM
- **Authentication**: JWT (jsonwebtoken) + bcrypt
- **Validation**: express-validator
- **Environment**: dotenv for configuration
- **CORS**: Cross-origin resource sharing enabled

## Prerequisites

- Node.js (v14 or higher)
- PostgreSQL database
- npm or yarn package manager

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd healthcare-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory with the following variables:
   ```env
   PORT=5000
   DB_HOST=localhost
   DB_USER=postgres
   DB_PASSWORD=yourpassword
   DB_NAME=healthcare
   DB_PORT=5432
   JWT_SECRET=your_jwt_secret_key_here_make_it_long_and_secure
   ```

4. **Database Setup**
   - Create a PostgreSQL database named `healthcare`
   - Update the database credentials in your `.env` file
   - The application will automatically create tables on first run

5. **Start the server**
   ```bash
   # Development mode with auto-restart
   npm run dev
   
   # Production mode
   npm start
   ```

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get current user profile (protected)

### Patients (Protected Routes)
- `POST /api/patients/` - Add a new patient
- `GET /api/patients/` - Get all patients for logged-in user
- `GET /api/patients/:id` - Get patient by ID
- `PUT /api/patients/:id` - Update patient
- `DELETE /api/patients/:id` - Delete patient

### Doctors (Protected Routes)
- `POST /api/doctors/` - Add a new doctor
- `GET /api/doctors/` - Get all doctors
- `GET /api/doctors/:id` - Get doctor by ID
- `PUT /api/doctors/:id` - Update doctor
- `DELETE /api/doctors/:id` - Delete doctor

### Patient-Doctor Mapping (Protected Routes)
- `POST /api/mappings/` - Assign doctor to patient
- `GET /api/mappings/` - Get all mappings
- `GET /api/mappings/:patient_id` - Get doctors assigned to a patient
- `DELETE /api/mappings/:id` - Remove doctor from patient

### Health Check
- `GET /api/health` - API health status

##  Authentication

All routes except authentication and health check require a JWT token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## Example API Usage

### 1. Register a User
```bash
POST /api/auth/register
Content-Type: application/json

{
  "name": "Ayan Yadav",
  "email": "ayan@mail.com",
  "password": "password123"
}
```

### 2. Login
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "ayan@mail.com",
  "password": "password123"
}
```

### 3. Add a Patient (with JWT token)
```bash
POST /api/patients/
Authorization: Bearer <your_jwt_token>
Content-Type: application/json

{
  "name": "Ayan Yadav",
  "age": 30,
  "gender": "Male",
  "phone": "+1234567890",
  "address": "Uttar Pradesh",
  "medicalHistory": "No significant history",
  "allergies": "None known",
  "emergencyContact": "Abhishek",
  "emergencyPhone": "+911234567891"
}
```

### 4. Add a Doctor
```bash
POST /api/doctors/
Authorization: Bearer <your_jwt_token>
Content-Type: application/json

{
  "name": "Dr. Ayan",
  "specialization": "Cardiology",
  "qualification": "MD, PhD",
  "experience": 7,
  "phone": "+911234567892",
  "email": "ayan.yadav@hospital.com",
  "address": "ABC Medical Center, UP",
  "consultationFee": 450.00,
  "availability": "Mon-Fri 9AM-5PM"
}
```

### 5. Assign Doctor to Patient
```bash
POST /api/mappings/
Authorization: Bearer <your_jwt_token>
Content-Type: application/json

{
  "patientId": 1,
  "doctorId": 1,
  "notes": "Initial consultation scheduled"
}
```

## 🗄️ Database Schema

### Users Table
- id (Primary Key)
- name
- email (Unique)
- password (Hashed)
- createdAt, updatedAt

### Patients Table
- id (Primary Key)
- name
- age
- gender (Male/Female/Other)
- phone
- address
- medicalHistory
- allergies
- emergencyContact
- emergencyPhone
- userId (Foreign Key to Users)
- createdAt, updatedAt

### Doctors Table
- id (Primary Key)
- name
- specialization
- qualification
- experience
- phone
- email
- address
- consultationFee
- availability
- createdAt, updatedAt

### Mappings Table (Patient-Doctor Junction)
- id (Primary Key)
- patientId (Foreign Key to Patients)
- doctorId (Foreign Key to Doctors)
- assignedDate
- status (Active/Inactive/Completed)
- notes
- createdAt, updatedAt

## Security Features

- Password hashing with bcrypt
- JWT token authentication
- Input validation and sanitization
- Protected routes with middleware
- SQL injection prevention with Sequelize ORM

## Testing with Postman

1. Import the API endpoints into Postman
2. Start with registration/login to get JWT token
3. Use the token in Authorization header for protected routes
4. Test all CRUD operations for patients, doctors, and mappings

## Production Deployment

1. Set `NODE_ENV=production` in your environment
2. Use a production PostgreSQL database
3. Set a strong JWT_SECRET
4. Configure proper CORS settings
5. Use a process manager like PM2

## Support

For issues and questions, please check the API documentation or contact me.
Gmail : ayan24092003@gmail.com

---
