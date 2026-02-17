# Student Management System

A comprehensive web application for managing students, courses, and enrollment details using Spring Boot REST APIs with Spring Data JPA and MySQL.

## Features

- **Student Management**: Create, read, update, and delete student records
- **Course Management**: Manage courses with course codes, descriptions, credits, and instructor information
- **Enrollment System**: Handle student enrollments with grade tracking and status management
- **Course Capacity**: Track course enrollment limits and prevent over-enrollment
- **RESTful APIs**: Complete REST API endpoints for all operations
- **Data Validation**: Unique email and course codes to prevent duplicates
- **Relationship Management**: Handle complex relationships between students, courses, and enrollments

## Technology Stack

- **Framework**: Spring Boot 3.5.10
- **Language**: Java 17
- **ORM**: Spring Data JPA (Hibernate)
- **Database**: MySQL 8
- **Build Tool**: Maven
- **Additional Libraries**: Lombok (reduces boilerplate code)

## Project Structure

```
src/
├── main/
│   ├── java/com/wipro/capstone/
│   │   ├── entity/
│   │   │   ├── Student.java        # Student entity
│   │   │   ├── Course.java         # Course entity
│   │   │   └── Enrollment.java     # Enrollment entity
│   │   ├── repository/
│   │   │   ├── StudentRepository.java
│   │   │   ├── CourseRepository.java
│   │   │   └── EnrollmentRepository.java
│   │   ├── controller/
│   │   │   ├── StudentController.java
│   │   │   ├── CourseController.java
│   │   │   └── EnrollmentController.java
│   │   └── CapstoneApplication.java
│   └── resources/
│       └── application.properties     # Configuration file
└── test/
    └── java/...
```

## Setup Instructions

### Prerequisites

- Java 17 or higher
- MySQL 8.0 or higher
- Maven 3.6 or higher

### Database Setup

1. Create a MySQL database:
```sql
CREATE DATABASE student_management_db;
```

2. Update the database credentials in `application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/student_management_db
spring.datasource.username=root
spring.datasource.password=root
```

### Application Setup

1. Navigate to the project directory:
```bash
cd capstone
```

2. Build the project:
```bash
mvn clean install
```

3. Run the application:
```bash
mvn spring-boot:run
```

The application will start on `http://localhost:8080`

## REST API Endpoints

### Student Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/students` | Get all students |
| GET | `/api/students/{id}` | Get student by ID |
| GET | `/api/students/email/{email}` | Get student by email |
| POST | `/api/students` | Create a new student |
| PUT | `/api/students/{id}` | Update a student |
| DELETE | `/api/students/{id}` | Delete a student |

#### Example: Create a Student
```json
POST /api/students
Content-Type: application/json

{
  "email": "john.doe@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "phone": "1234567890",
  "address": "123 Main St, City, State 12345"
}
```

#### Example: Response
```json
{
  "id": 1,
  "email": "john.doe@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "phone": "1234567890",
  "address": "123 Main St, City, State 12345",
  "courses": [],
  "enrollments": []
}
```

### Course Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/courses` | Get all courses |
| GET | `/api/courses/{id}` | Get course by ID |
| GET | `/api/courses/code/{courseCode}` | Get course by course code |
| POST | `/api/courses` | Create a new course |
| PUT | `/api/courses/{id}` | Update a course |
| DELETE | `/api/courses/{id}` | Delete a course |

#### Example: Create a Course
```json
POST /api/courses
Content-Type: application/json

{
  "courseCode": "CS101",
  "courseName": "Introduction to Computer Science",
  "description": "Fundamentals of computer science",
  "credits": 3,
  "instructor": "Dr. Smith",
  "maxCapacity": 30
}
```

#### Example: Response
```json
{
  "id": 1,
  "courseCode": "CS101",
  "courseName": "Introduction to Computer Science",
  "description": "Fundamentals of computer science",
  "credits": 3,
  "instructor": "Dr. Smith",
  "maxCapacity": 30,
  "students": [],
  "enrollments": []
}
```

### Enrollment Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/enrollments` | Get all enrollments |
| GET | `/api/enrollments/{id}` | Get enrollment by ID |
| GET | `/api/enrollments/student/{studentId}` | Get enrollments for a student |
| GET | `/api/enrollments/course/{courseId}` | Get enrollments for a course |
| POST | `/api/enrollments?studentId=1&courseId=1` | Enroll a student in a course |
| PUT | `/api/enrollments/{id}` | Update enrollment (grade/status) |
| DELETE | `/api/enrollments/{id}` | Delete enrollment |

#### Example: Create an Enrollment
```
POST /api/enrollments?studentId=1&courseId=1
```

#### Example: Response
```json
{
  "id": 1,
  "student": { "id": 1, "email": "john.doe@example.com", ... },
  "course": { "id": 1, "courseCode": "CS101", ... },
  "enrollmentDate": "2026-02-10T10:30:00",
  "grade": null,
  "status": "ACTIVE"
}
```

#### Example: Update Enrollment (Add Grade)
```json
PUT /api/enrollments/1
Content-Type: application/json

{
  "grade": "A",
  "status": "COMPLETED"
}
```

## HTTP Status Codes

- **200 OK**: Request successful
- **201 Created**: Resource created successfully
- **204 No Content**: Request successful with no content to return
- **400 Bad Request**: Invalid request data
- **404 Not Found**: Resource not found
- **409 Conflict**: Resource already exists (e.g., duplicate enrollment)
- **500 Internal Server Error**: Server error

## Error Handling

The API returns appropriate HTTP status codes for different scenarios:
- Missing or invalid data: 400 Bad Request
- Resource not found: 404 Not Found
- Duplicate enrollment: 409 Conflict
- Course capacity exceeded: 403 Forbidden

## Configuration

Key configuration in `application.properties`:

```properties
# Server
server.port=8080

# Database
spring.jpa.hibernate.ddl-auto=update  # Database schema auto-update
spring.jpa.show-sql=true              # Log SQL queries

# Hibernate
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQL8Dialect
spring.jpa.properties.hibernate.format_sql=true
```

## Database Schema

### Students Table
- `id`: Auto-generated primary key
- `email`: Unique email address
- `first_name`: Student's first name
- `last_name`: Student's last name
- `phone`: Contact phone number
- `address`: Student's address

### Courses Table
- `id`: Auto-generated primary key
- `course_code`: Unique course code
- `course_name`: Name of the course
- `description`: Course description
- `credits`: Number of credits
- `instructor`: Instructor's name
- `max_capacity`: Maximum student capacity

### Enrollments Table
- `id`: Auto-generated primary key
- `student_id`: Foreign key to Student
- `course_id`: Foreign key to Course
- `enrollment_date`: Date of enrollment
- `grade`: Student's grade
- `status`: Enrollment status (ACTIVE, COMPLETED, DROPPED)

### Student-Course Junction Table
- `student_id`: Foreign key to Student
- `course_id`: Foreign key to Course

## Testing

You can test the API using tools like:
- **Postman**: Import API endpoints and test manually
- **cURL**: Command-line HTTP client
- **REST Client VS Code Extension**: Built-in test capability

### Example cURL Tests

```bash
# Get all students
curl http://localhost:8080/api/students

# Create a student
curl -X POST http://localhost:8080/api/students \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","firstName":"Test","lastName":"User"}'

# Get all courses
curl http://localhost:8080/api/courses

# Enroll student in course
curl -X POST "http://localhost:8080/api/enrollments?studentId=1&courseId=1"
```

## Notes

- The application uses `ddl-auto=update` to automatically create/update database schema
- CORS is enabled for cross-origin requests
- Enrollments prevent duplicate enrollments for the same student-course pair
- Course capacity is checked during enrollment creation
- Automatic timestamp creation for enrollment dates

## Future Enhancements

- Add authentication and authorization
- Implement search and filter functionality
- Add pagination to list endpoints
- Create service layer for business logic
- Add comprehensive exception handling
- Implement transaction management
- Add API documentation with Swagger/Springdoc
- Create a frontend UI with React or Angular
- Add student grades and GPA calculation
- Implement course prerequisites

## License

This project is part of a Wipro Capstone assignment.

## Support

For issues or questions, please contact the development team.
