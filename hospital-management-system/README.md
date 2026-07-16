# Hospital Management System

A full stack system for managing patient records, doctor schedules, and appointment booking, built with **Spring Boot**, **React.js**, and **MySQL**.

## Tech Stack

**Backend:** Java 17, Spring Boot 3, Spring Data JPA, Spring Validation, MySQL
**Frontend:** React.js, React Router, Axios

## Features

- Full CRUD for patient records (name, age, gender, contact, medical history)
- Full CRUD for doctor profiles (specialization, availability, contact)
- Appointment booking with automatic conflict detection — prevents double-booking a doctor within a 30-minute window
- Appointment status tracking (Scheduled → Completed / Cancelled)
- Search patients by name or phone; filter doctors by specialization
- Centralized exception handling with meaningful HTTP status codes
- Clean, responsive React UI

## Project Structure

```
hospital-management-system/
├── backend/
│   └── src/main/java/com/hms/
│       ├── controller/     # Patient, Doctor, Appointment REST controllers
│       ├── service/        # Business logic incl. scheduling conflict checks
│       ├── repository/     # Spring Data JPA repositories
│       ├── model/          # JPA entities (Patient, Doctor, Appointment)
│       ├── dto/             # Request DTOs
│       └── exception/      # Custom exceptions & global handler
└── frontend/
    └── src/
        ├── components/     # Navbar, PatientsPage, DoctorsPage, AppointmentsPage
        └── services/          # Axios API client
```

## Getting Started

### Prerequisites
- Java 17+, Maven, MySQL 8+, Node.js 18+ and npm

### Backend Setup
1. Create the database (or let it auto-create):
   ```sql
   CREATE DATABASE hospital_management_db;
   ```
2. Update credentials in `backend/src/main/resources/application.properties`.
3. Run:
   ```bash
   cd backend
   mvn spring-boot:run
   ```
   API starts on `http://localhost:8080`.

### Frontend Setup
```bash
cd frontend
npm install
npm start
```
App opens on `http://localhost:3000`.

## API Endpoints

| Method | Endpoint                        | Description                          |
|--------|-----------------------------------|----------------------------------------|
| GET    | `/api/patients`                  | List/search patients                  |
| POST   | `/api/patients`                  | Add a patient                          |
| PUT    | `/api/patients/{id}`             | Update a patient                       |
| DELETE | `/api/patients/{id}`             | Delete a patient                       |
| GET    | `/api/doctors`                   | List/filter doctors by specialization |
| POST   | `/api/doctors`                   | Add a doctor                           |
| PUT    | `/api/doctors/{id}`              | Update a doctor                        |
| DELETE | `/api/doctors/{id}`              | Delete a doctor                        |
| GET    | `/api/appointments`              | List all appointments                  |
| POST   | `/api/appointments`              | Book an appointment (conflict-checked)|
| PUT    | `/api/appointments/{id}/status`  | Update appointment status              |
| DELETE | `/api/appointments/{id}`         | Cancel an appointment                  |

## Author

Gajjala Rohini Reddy
