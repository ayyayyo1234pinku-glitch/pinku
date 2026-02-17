package com.wipro.capstone.controller;

import com.wipro.capstone.entity.Student;
import com.wipro.capstone.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/students")
@CrossOrigin(origins = "*")
public class StudentController {

    @Autowired
    private StudentRepository studentRepository;

    // Get all students
    @GetMapping
    public ResponseEntity<List<Student>> getAllStudents() {
        List<Student> students = studentRepository.findAll();
        return new ResponseEntity<>(students, HttpStatus.OK);
    }

    // Get student by ID
    @GetMapping("/{id}")
    public ResponseEntity<Student> getStudentById(@PathVariable Long id) {
        Optional<Student> student = studentRepository.findById(id);
        return student.map(value -> new ResponseEntity<>(value, HttpStatus.OK))
                .orElseGet(() -> new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    // Get student by email
    @GetMapping("/email/{email}")
    public ResponseEntity<Student> getStudentByEmail(@PathVariable String email) {
        Optional<Student> student = studentRepository.findByEmail(email);
        return student.map(value -> new ResponseEntity<>(value, HttpStatus.OK))
                .orElseGet(() -> new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    // Create a new student
    @PostMapping
    public ResponseEntity<?> createStudent(@RequestBody Student student) {
        try {
            // Validate required fields
            if (student.getEmail() == null || student.getEmail().isEmpty()) {
                return new ResponseEntity<>(Map.of("error", "Email is required"), HttpStatus.BAD_REQUEST);
            }
            if (student.getFirstName() == null || student.getFirstName().isEmpty()) {
                return new ResponseEntity<>(Map.of("error", "First name is required"), HttpStatus.BAD_REQUEST);
            }
            if (student.getLastName() == null || student.getLastName().isEmpty()) {
                return new ResponseEntity<>(Map.of("error", "Last name is required"), HttpStatus.BAD_REQUEST);
            }
            
            Student savedStudent = studentRepository.save(student);
            return new ResponseEntity<>(savedStudent, HttpStatus.CREATED);
        } catch (org.springframework.dao.DataIntegrityViolationException e) {
            return new ResponseEntity<>(Map.of("error", "Email already exists"), HttpStatus.CONFLICT);
        } catch (Exception e) {
            e.printStackTrace();
            return new ResponseEntity<>(Map.of("error", "Error saving student: " + e.getMessage()), HttpStatus.BAD_REQUEST);
        }
    }

    // Update student
    @PutMapping("/{id}")
    public ResponseEntity<Student> updateStudent(@PathVariable Long id, @RequestBody Student student) {
        Optional<Student> existingStudent = studentRepository.findById(id);
        if (existingStudent.isPresent()) {
            Student studentToUpdate = existingStudent.get();
            if (student.getFirstName() != null) studentToUpdate.setFirstName(student.getFirstName());
            if (student.getLastName() != null) studentToUpdate.setLastName(student.getLastName());
            if (student.getEmail() != null) studentToUpdate.setEmail(student.getEmail());
            if (student.getPhone() != null) studentToUpdate.setPhone(student.getPhone());
            if (student.getAddress() != null) studentToUpdate.setAddress(student.getAddress());
            
            Student updated = studentRepository.save(studentToUpdate);
            return new ResponseEntity<>(updated, HttpStatus.OK);
        }
        return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }

    // Delete student
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteStudent(@PathVariable Long id) {
        if (studentRepository.existsById(id)) {
            studentRepository.deleteById(id);
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        }
        return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }
}
