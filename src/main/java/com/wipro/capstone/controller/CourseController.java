package com.wipro.capstone.controller;

import com.wipro.capstone.entity.Course;
import com.wipro.capstone.repository.CourseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/courses")
@CrossOrigin(origins = "*")
public class CourseController {

    @Autowired
    private CourseRepository courseRepository;

    // Get all courses
    @GetMapping
    public ResponseEntity<List<Course>> getAllCourses() {
        List<Course> courses = courseRepository.findAll();
        return new ResponseEntity<>(courses, HttpStatus.OK);
    }

    // Get course by ID
    @GetMapping("/{id}")
    public ResponseEntity<Course> getCourseById(@PathVariable Long id) {
        Optional<Course> course = courseRepository.findById(id);
        return course.map(value -> new ResponseEntity<>(value, HttpStatus.OK))
                .orElseGet(() -> new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    // Get course by course code
    @GetMapping("/code/{courseCode}")
    public ResponseEntity<Course> getCourseByCourseCode(@PathVariable String courseCode) {
        Optional<Course> course = courseRepository.findByCourseCode(courseCode);
        return course.map(value -> new ResponseEntity<>(value, HttpStatus.OK))
                .orElseGet(() -> new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    // Create a new course
    @PostMapping
    public ResponseEntity<?> createCourse(@RequestBody Course course) {
        try {
            // Validate required fields
            if (course.getCourseCode() == null || course.getCourseCode().isEmpty()) {
                return new ResponseEntity<>(Map.of("error", "Course code is required"), HttpStatus.BAD_REQUEST);
            }
            if (course.getCourseName() == null || course.getCourseName().isEmpty()) {
                return new ResponseEntity<>(Map.of("error", "Course name is required"), HttpStatus.BAD_REQUEST);
            }
            if (course.getCredits() == null) {
                return new ResponseEntity<>(Map.of("error", "Credits is required"), HttpStatus.BAD_REQUEST);
            }
            
            Course savedCourse = courseRepository.save(course);
            return new ResponseEntity<>(savedCourse, HttpStatus.CREATED);
        } catch (org.springframework.dao.DataIntegrityViolationException e) {
            return new ResponseEntity<>(Map.of("error", "Course code already exists"), HttpStatus.CONFLICT);
        } catch (Exception e) {
            e.printStackTrace();
            return new ResponseEntity<>(Map.of("error", "Error saving course: " + e.getMessage()), HttpStatus.BAD_REQUEST);
        }
    }

    // Update course
    @PutMapping("/{id}")
    public ResponseEntity<Course> updateCourse(@PathVariable Long id, @RequestBody Course course) {
        Optional<Course> existingCourse = courseRepository.findById(id);
        if (existingCourse.isPresent()) {
            Course courseToUpdate = existingCourse.get();
            if (course.getCourseName() != null) courseToUpdate.setCourseName(course.getCourseName());
            if (course.getCourseCode() != null) courseToUpdate.setCourseCode(course.getCourseCode());
            if (course.getDescription() != null) courseToUpdate.setDescription(course.getDescription());
            if (course.getCredits() != null) courseToUpdate.setCredits(course.getCredits());
            if (course.getInstructor() != null) courseToUpdate.setInstructor(course.getInstructor());
            if (course.getMaxCapacity() != null) courseToUpdate.setMaxCapacity(course.getMaxCapacity());
            
            Course updated = courseRepository.save(courseToUpdate);
            return new ResponseEntity<>(updated, HttpStatus.OK);
        }
        return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }

    // Delete course
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCourse(@PathVariable Long id) {
        if (courseRepository.existsById(id)) {
            courseRepository.deleteById(id);
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        }
        return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }
}
