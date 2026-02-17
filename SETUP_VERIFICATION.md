# Setup Verification Checklist

Run this checklist to verify the Student Management System is properly set up.

## Pre-Setup Requirements

- [ ] Java 17 installed: `java -version`
- [ ] MySQL 8.0+ installed and running
- [ ] Maven 3.6+ installed: `mvn -version`
- [ ] Git available: `git --version` (optional)

## Database Setup

- [ ] MySQL is running
- [ ] Database created: `CREATE DATABASE student_management_db;`
- [ ] Connection parameters verified in `application.properties`
  - [ ] URL: `jdbc:mysql://localhost:3306/student_management_db`
  - [ ] Username: `root` (or your configured user)
  - [ ] Password: Matches your MySQL setup

## Project Files Verification

### Entity Classes
- [ ] `src/main/java/com/wipro/capstone/entity/Student.java` exists
- [ ] `src/main/java/com/wipro/capstone/entity/Course.java` exists
- [ ] `src/main/java/com/wipro/capstone/entity/Enrollment.java` exists
- [ ] All entities have proper JPA annotations

### Repository Classes
- [ ] `src/main/java/com/wipro/capstone/repository/StudentRepository.java` exists
- [ ] `src/main/java/com/wipro/capstone/repository/CourseRepository.java` exists
- [ ] `src/main/java/com/wipro/capstone/repository/EnrollmentRepository.java` exists
- [ ] All repositories extend JpaRepository

### Controller Classes
- [ ] `src/main/java/com/wipro/capstone/controller/StudentController.java` exists
- [ ] `src/main/java/com/wipro/capstone/controller/CourseController.java` exists
- [ ] `src/main/java/com/wipro/capstone/controller/EnrollmentController.java` exists
- [ ] All controllers have @RestController annotation

### Configuration Files
- [ ] `pom.xml` includes MySQL driver dependency
- [ ] `pom.xml` includes Lombok dependency
- [ ] `pom.xml` includes Spring Data JPA dependency
- [ ] `application.properties` has MySQL configuration
- [ ] `application.properties` has Hibernate configuration

### Documentation Files
- [ ] `API_DOCUMENTATION.md` created
- [ ] `QUICKSTART.md` created
- [ ] `IMPLEMENTATION_NOTES.md` created
- [ ] `PROJECT_SUMMARY.md` created

## Build Verification

### Maven Build
```bash
cd capstone
mvn clean install
```
- [ ] Build completes without errors
- [ ] All dependencies downloaded successfully
- [ ] No compilation errors reported

### Specific Results
- [ ] Maven says "BUILD SUCCESS"
- [ ] JAR created in `target/capstone-0.0.1-SNAPSHOT.jar`
- [ ] No test failures (if tests exist)

## Application Startup

### Running the Application
```bash
mvn spring-boot:run
```
- [ ] Application starts without errors
- [ ] Says "Started CapstoneApplication in X.XXX seconds"
- [ ] No database connection errors
- [ ] Port 8080 is available and listening
- [ ] No error stack traces in console

### Database Initialization
- [ ] Check MySQL:
  ```sql
  USE student_management_db;
  SHOW TABLES;
  ```
- [ ] Table `students` created ✓
- [ ] Table `courses` created ✓
- [ ] Table `enrollments` created ✓
- [ ] Table `student_course` created ✓

## Endpoint Testing

### Test Student Endpoints

#### Create Student
```bash
curl -X POST http://localhost:8080/api/students \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","firstName":"Test","lastName":"User"}'
```
- [ ] Returns 201 Created with student ID
- [ ] Response contains the created student data

#### Get All Students
```bash
curl http://localhost:8080/api/students
```
- [ ] Returns 200 OK with student list (might be empty)

#### Get Student by ID
```bash
curl http://localhost:8080/api/students/1
```
- [ ] Returns 200 OK with student details (if exists)
- [ ] Returns 404 Not Found (if doesn't exist)

### Test Course Endpoints

#### Create Course
```bash
curl -X POST http://localhost:8080/api/courses \
  -H "Content-Type: application/json" \
  -d '{"courseCode":"CS101","courseName":"Intro to CS","credits":3,"instructor":"Dr. Smith","maxCapacity":30}'
```
- [ ] Returns 201 Created with course ID

#### Get All Courses
```bash
curl http://localhost:8080/api/courses
```
- [ ] Returns 200 OK with course list

### Test Enrollment Endpoints

#### Create Enrollment
```bash
curl -X POST "http://localhost:8080/api/enrollments?studentId=1&courseId=1"
```
- [ ] Returns 201 Created with enrollment details
- [ ] Enrollment date is set automatically

#### Get Enrollments for Student
```bash
curl http://localhost:8080/api/enrollments/student/1
```
- [ ] Returns 200 OK with enrollment list

#### Get Enrollments for Course
```bash
curl http://localhost:8080/api/enrollments/course/1
```
- [ ] Returns 200 OK with enrollment list

### Test Schema Validation

#### Verify Unique Email Constraint
```bash
# Try to create another student with same email
curl -X POST http://localhost:8080/api/students \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","firstName":"Another","lastName":"User"}'
```
- [ ] Returns 400 Bad Request (duplicate email)

#### Verify Duplicate Enrollment Prevention
```bash
# Try to enroll same student in same course again
curl -X POST "http://localhost:8080/api/enrollments?studentId=1&courseId=1"
```
- [ ] Returns 409 Conflict (already enrolled)

## Database Content Verification

In MySQL Workbench or command line:

```sql
USE student_management_db;
SELECT * FROM students;
SELECT * FROM courses;
SELECT * FROM enrollments;
```

- [ ] Students table has your created test student
- [ ] Courses table has your created test course
- [ ] Enrollments table has your created enrollment
- [ ] Enrollment has automatic timestamp

## Update Operations

### Update Student
```bash
curl -X PUT http://localhost:8080/api/students/1 \
  -H "Content-Type: application/json" \
  -d '{"phone":"1234567890"}'
```
- [ ] Returns 200 OK
- [ ] Student phone number updated in database

### Update Enrollment
```bash
curl -X PUT http://localhost:8080/api/enrollments/1 \
  -H "Content-Type: application/json" \
  -d '{"grade":"A","status":"COMPLETED"}'
```
- [ ] Returns 200 OK
- [ ] Grade and status updated

## Delete Operations

### Delete Enrollment
```bash
curl -X DELETE http://localhost:8080/api/enrollments/1
```
- [ ] Returns 204 No Content
- [ ] Enrollment removed from database

### Delete Student
```bash
curl -X DELETE http://localhost:8080/api/students/1
```
- [ ] Returns 204 No Content (if no related enrollments)
- [ ] Student removed from database
- [ ] Related enrollments cascade deleted

## Performance & Logs

### Console Output
- [ ] No error messages
- [ ] No warning messages (except expected Spring messages)
- [ ] SQL queries are logged (if show-sql=true)
- [ ] Connection pool initialized

### Response Times
- [ ] GET requests return in <500ms
- [ ] POST requests return in <500ms
- [ ] No timeout errors

## Documentation Verification

### API_DOCUMENTATION.md
- [ ] Contains all endpoint descriptions
- [ ] Includes request/response examples
- [ ] Documents HTTP status codes
- [ ] Provides usage examples

### QUICKSTART.md
- [ ] Database setup instructions clear
- [ ] Build instructions correct
- [ ] Troubleshooting section helpful
- [ ] cURL examples work

### IMPLEMENTATION_NOTES.md
- [ ] Architecture explained clearly
- [ ] Entity relationships documented
- [ ] Features explained with code examples
- [ ] Future enhancements listed

### PROJECT_SUMMARY.md
- [ ] Lists all created files
- [ ] Summarizes implemented features
- [ ] Provides endpoint count summary
- [ ] Lists technology stack

## Cleanup & Prepارation

- [ ] Stopped the application (Ctrl+C)
- [ ] Terminal is clean and ready
- [ ] No MySQL errors in logs
- [ ] Code is properly formatted
- [ ] All files are saved

## Final Verification Commands

Run these to confirm everything works:

```bash
# Check project structure
mvn clean compile

# Verify dependencies
mvn dependency:tree

# Run the application
mvn spring-boot:run

# In another terminal, test:
curl http://localhost:8080/api/students
```

- [ ] Compilation successful
- [ ] All dependencies resolved
- [ ] Application starts
- [ ] API responds

## Common Issues Checklist

If something doesn't work, verify:

### Build Issues
- [ ] Java version is 17: `java -version`
- [ ] Maven is in PATH: `mvn -version`
- [ ] No network issues downloading dependencies
- [ ] pom.xml has no syntax errors

### Database Issues
- [ ] MySQL server is running
- [ ] Port 3306 is accessible
- [ ] Database `student_management_db` exists
- [ ] Username/password correct in application.properties

### Runtime Issues
- [ ] Port 8080 is not in use
- [ ] No MySQL connection errors
- [ ] Check `application.properties` HibernateSettings
- [ ] Check logs for specific errors

### API Issues
- [ ] Content-Type header is application/json
- [ ] JSON syntax is valid
- [ ] Required fields are provided
- [ ] IDs exist in database before referencing

## ✅ Sign-Off

Once all items above are checked:

- **Date Verified**: _____________
- **Verified By**: _____________
- **Environment**: Windows / macOS / Linux
- **Java Version**: ______________
- **MySQL Version**: ______________

**Application Status**: ☐ Ready for Development
                      ☐ Ready for Testing
                      ☐ Ready for Production (after security enhancements)

## Next Steps

1. Implement Service layer for business logic
2. Add input validation with @Valid
3. Implement global exception handling
4. Add API documentation with Swagger
5. Create frontend UI
6. Deploy to cloud (AWS, Azure, GCP)
7. Set up CI/CD pipeline
8. Add monitoring and logging
9. Implement security (Spring Security)
10. Performance optimization

---

**Congratulations! Your Student Management System is ready to use!** 🎉
