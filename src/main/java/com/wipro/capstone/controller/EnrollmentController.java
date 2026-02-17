package com.wipro.capstone.controller;

import com.wipro.capstone.entity.Enrollment;
import com.wipro.capstone.entity.Student;
import com.wipro.capstone.entity.Course;
import com.wipro.capstone.repository.EnrollmentRepository;
import com.wipro.capstone.repository.StudentRepository;
import com.wipro.capstone.repository.CourseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/enrollments")
@CrossOrigin(origins = "*")
public class EnrollmentController {

    @Autowired
    private EnrollmentRepository enrollmentRepository;

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private CourseRepository courseRepository;

    // Get all enrollments
    @GetMapping
    public ResponseEntity<List<Enrollment>> getAllEnrollments() {
        List<Enrollment> enrollments = enrollmentRepository.findAll();
        return new ResponseEntity<>(enrollments, HttpStatus.OK);
    }

    // Get enrollment by ID
    @GetMapping("/{id}")
    public ResponseEntity<Enrollment> getEnrollmentById(@PathVariable Long id) {
        Optional<Enrollment> enrollment = enrollmentRepository.findById(id);
        return enrollment.map(value -> new ResponseEntity<>(value, HttpStatus.OK))
                .orElseGet(() -> new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    // Get enrollments by student ID
    @GetMapping("/student/{studentId}")
    public ResponseEntity<List<Enrollment>> getEnrollmentsByStudent(@PathVariable Long studentId) {
        Optional<Student> student = studentRepository.findById(studentId);
        if (student.isPresent()) {
            List<Enrollment> enrollments = enrollmentRepository.findByStudent(student.get());
            return new ResponseEntity<>(enrollments, HttpStatus.OK);
        }
        return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }

    // Get enrollments by course ID
    @GetMapping("/course/{courseId}")
    public ResponseEntity<List<Enrollment>> getEnrollmentsByCourse(@PathVariable Long courseId) {
        Optional<Course> course = courseRepository.findById(courseId);
        if (course.isPresent()) {
            List<Enrollment> enrollments = enrollmentRepository.findByCourse(course.get());
            return new ResponseEntity<>(enrollments, HttpStatus.OK);
        }
        return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }

    // Create a new enrollment
    @PostMapping
    public ResponseEntity<Enrollment> createEnrollment(@RequestParam Long studentId, @RequestParam Long courseId) {
        try {
            Optional<Student> student = studentRepository.findById(studentId);
            Optional<Course> course = courseRepository.findById(courseId);

            if (student.isPresent() && course.isPresent()) {
                // Check if enrollment already exists
                Optional<Enrollment> existingEnrollment = enrollmentRepository.findByStudentAndCourse(student.get(), course.get());
                if (existingEnrollment.isPresent()) {
                    return new ResponseEntity<>(HttpStatus.CONFLICT); // Already enrolled
                }

                // Check course capacity
                if (course.get().getMaxCapacity() != null) {
                    long enrolledCount = enrollmentRepository.findByCourse(course.get()).size();
                    if (enrolledCount >= course.get().getMaxCapacity()) {
                        return new ResponseEntity<>(HttpStatus.FORBIDDEN); // Course is full
                    }
                }

                Enrollment enrollment = new Enrollment();
                enrollment.setStudent(student.get());
                enrollment.setCourse(course.get());
                enrollment.setStatus("ACTIVE");

                Enrollment savedEnrollment = enrollmentRepository.save(enrollment);
                return new ResponseEntity<>(savedEnrollment, HttpStatus.CREATED);
            }
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
        }
    }

    // Update enrollment
    @PutMapping("/{id}")
    public ResponseEntity<Enrollment> updateEnrollment(@PathVariable Long id, @RequestBody Enrollment enrollment) {
        Optional<Enrollment> existingEnrollment = enrollmentRepository.findById(id);
        if (existingEnrollment.isPresent()) {
            Enrollment enrollmentToUpdate = existingEnrollment.get();
            if (enrollment.getGrade() != null) enrollmentToUpdate.setGrade(enrollment.getGrade());
            if (enrollment.getStatus() != null) enrollmentToUpdate.setStatus(enrollment.getStatus());
            
            Enrollment updated = enrollmentRepository.save(enrollmentToUpdate);
            return new ResponseEntity<>(updated, HttpStatus.OK);
        }
        return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }

    // Delete enrollment
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEnrollment(@PathVariable Long id) {
        if (enrollmentRepository.existsById(id)) {
            enrollmentRepository.deleteById(id);
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        }
        return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }
}
