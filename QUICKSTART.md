# Quick Start Guide - Student Management System

## Prerequisites Checklist

Before starting, ensure you have:
- [ ] Java 17 installed (`java -version`)
- [ ] MySQL 8.0+ installed and running
- [ ] Maven 3.6+ installed (`mvn -version`)
- [ ] Port 8080 is available
- [ ] Port 3306 (MySQL) is available

## Step 1: Database Setup

Open MySQL command line or MySQL Workbench and execute:

```sql
CREATE DATABASE student_management_db;
USE student_management_db;
```

That's it! The application will automatically create tables on startup.

## Step 2: Verify Database Credentials

Edit `src/main/resources/application.properties` and ensure these match your MySQL setup:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/student_management_db
spring.datasource.username=root
spring.datasource.password=root
```

## Step 3: Build and Run

```bash
# Navigate to project directory
cd capstone

# Build the project
mvn clean install

# Run the application
mvn spring-boot:run
```

You should see output like:
```
2026-02-10 10:30:45.123  INFO 12345 --- [main] c.wipro.capstone.CapstoneApplication : Started CapstoneApplication in 3.456 seconds
```

## Step 4: Test the Application

### Option A: Using cURL commands

```bash
# 1. Create a Student
curl -X POST http://localhost:8080/api/students \
  -H "Content-Type: application/json" \
  -d '{"email":"alice@example.com","firstName":"Alice","lastName":"Smith","phone":"1111111111"}'

# 2. Create a Course
curl -X POST http://localhost:8080/api/courses \
  -H "Content-Type: application/json" \
  -d '{"courseCode":"CS101","courseName":"Introduction to CS","credits":3,"instructor":"Dr. Smith","maxCapacity":30}'

# 3. Get all students
curl http://localhost:8080/api/students

# 4. Get all courses
curl http://localhost:8080/api/courses

# 5. Enroll a student (replace IDs with actual values)
curl -X POST "http://localhost:8080/api/enrollments?studentId=1&courseId=1"
```

### Option B: Using Postman

1. Download and install Postman
2. Create a new collection
3. Add the endpoints from API_DOCUMENTATION.md
4. Test each endpoint

## Common Issues and Solutions

### Issue 1: "Connection refused" or "Cannot connect to database"

**Symptoms:**
```
ERROR com.mysql.cj.jdbc.exceptions.CommunicationsException: 
Communications link failure
```

**Solutions:**
1. Check MySQL is running:
   - Windows: Check Services for MySQL or run `mysql -u root -p`
   - macOS: `brew services list`
   - Linux: `sudo systemctl status mysql`

2. Verify connection parameters in `application.properties`

3. Ensure database `student_management_db` exists

### Issue 2: "Access denied for user 'root'@'localhost'"

**Solution:**
Update username and password in `application.properties` to match your MySQL credentials:
```properties
spring.datasource.username=your_username
spring.datasource.password=your_password
```

### Issue 3: "port 8080 is already in use"

**Solutions:**
1. Kill the process using port 8080 or
2. Change port in `application.properties`:
   ```properties
   server.port=8081
   ```

### Issue 4: "Build failure - Maven not found"

**Solution:**
- Ensure Maven is installed: `mvn -version`
- Or use Maven wrapper: `./mvnw clean install` (Windows: `mvnw.cmd clean install`)

### Issue 5: "Java version not supported"

**Error:**
```
Unsupported class version 61.0 (Java 17 required)
```

**Solution:**
Ensure Java 17 is installed and set as JAVA_HOME:
```bash
java -version
echo %JAVA_HOME%
```

## API Usage Examples

### Create Student
```bash
curl -X POST http://localhost:8080/api/students \
  -H "Content-Type: application/json" \
  -d '{
    "email": "bob@example.com",
    "firstName": "Bob",
    "lastName": "Johnson",
    "phone": "2222222222",
    "address": "456 Oak Ave"
  }'
```

### Update Student Grade in Enrollment
```bash
curl -X PUT http://localhost:8080/api/enrollments/1 \
  -H "Content-Type: application/json" \
  -d '{
    "grade": "A+",
    "status": "COMPLETED"
  }'
```

### Get Student's Enrollments
```bash
curl http://localhost:8080/api/enrollments/student/1
```

### Get Course Enrollments
```bash
curl http://localhost:8080/api/enrollments/course/1
```

## Stop the Application

Press `Ctrl+C` in the terminal where the application is running.

## Next Steps

1. **Explore the codebase**: Review the entity, repository, and controller classes
2. **Customize the API**: Add new fields or endpoints as needed
3. **Add more features**: 
   - Service layer with business logic
   - Exception handling
   - Input validation with @Valid annotations
   - API documentation with Springdoc-OpenAPI
4. **Deploy**: Package as JAR and deploy to a server

## Additional Commands

```bash
# Run tests
mvn test

# Check Maven dependencies
mvn dependency:tree

# Create executable JAR
mvn clean package

# Run the generated JAR
java -jar target/capstone-0.0.1-SNAPSHOT.jar

# Enable debug logging (add to application.properties)
logging.level.com.wipro.capstone=DEBUG
```

## Performance Tips

1. Add indexes to frequently queried columns (email, courseCode)
2. Enable connection pooling in `application.properties`:
   ```properties
   spring.datasource.hikari.maximum-pool-size=10
   ```
3. Consider pagination for large result sets
4. Use database query monitoring to identify slow queries

## Getting Help

1. Check application logs in console output
2. Review `API_DOCUMENTATION.md` for endpoint details
3. Check `application.properties` for configuration issues
4. Verify database connectivity with MySQL client

## Success Indicators

When running successfully, you should see:
- ✅ No errors in console
- ✅ Application starts in a few seconds
- ✅ Endpoints respond to curl/Postman requests
- ✅ Database receives and stores data
