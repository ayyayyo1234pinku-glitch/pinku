// API Configuration
// backend runs on port configured in `application.properties` (server.port=9005)
const API_BASE_URL = 'http://localhost:9005/api';

// API Helper Functions
const API = {
    // Students API
    getStudents: async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/students`);
            if (!response.ok) throw new Error('Failed to fetch students');
            return await response.json();
        } catch (error) {
            console.error('Error fetching students:', error);
            return [];
        }
    },

    getStudentById: async (id) => {
        try {
            const response = await fetch(`${API_BASE_URL}/students/${id}`);
            if (!response.ok) throw new Error('Failed to fetch student');
            return await response.json();
        } catch (error) {
            console.error('Error fetching student:', error);
            return null;
        }
    },

    createStudent: async (student) => {
        try {
            const response = await fetch(`${API_BASE_URL}/students`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(student)
            });
            if (!response.ok) throw new Error('Failed to create student');
            return await response.json();
        } catch (error) {
            console.error('Error creating student:', error);
            throw error;
        }
    },

    updateStudent: async (id, student) => {
        try {
            const response = await fetch(`${API_BASE_URL}/students/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(student)
            });
            if (!response.ok) throw new Error('Failed to update student');
            return await response.json();
        } catch (error) {
            console.error('Error updating student:', error);
            throw error;
        }
    },

    deleteStudent: async (id) => {
        try {
            const response = await fetch(`${API_BASE_URL}/students/${id}`, {
                method: 'DELETE'
            });
            if (!response.ok) throw new Error('Failed to delete student');
            return true;
        } catch (error) {
            console.error('Error deleting student:', error);
            throw error;
        }
    },

    // Courses API
    getCourses: async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/courses`);
            if (!response.ok) throw new Error('Failed to fetch courses');
            return await response.json();
        } catch (error) {
            console.error('Error fetching courses:', error);
            return [];
        }
    },

    getCourseById: async (id) => {
        try {
            const response = await fetch(`${API_BASE_URL}/courses/${id}`);
            if (!response.ok) throw new Error('Failed to fetch course');
            return await response.json();
        } catch (error) {
            console.error('Error fetching course:', error);
            return null;
        }
    },

    createCourse: async (course) => {
        try {
            const response = await fetch(`${API_BASE_URL}/courses`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(course)
            });
            if (!response.ok) throw new Error('Failed to create course');
            return await response.json();
        } catch (error) {
            console.error('Error creating course:', error);
            throw error;
        }
    },

    updateCourse: async (id, course) => {
        try {
            const response = await fetch(`${API_BASE_URL}/courses/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(course)
            });
            if (!response.ok) throw new Error('Failed to update course');
            return await response.json();
        } catch (error) {
            console.error('Error updating course:', error);
            throw error;
        }
    },

    deleteCourse: async (id) => {
        try {
            const response = await fetch(`${API_BASE_URL}/courses/${id}`, {
                method: 'DELETE'
            });
            if (!response.ok) throw new Error('Failed to delete course');
            return true;
        } catch (error) {
            console.error('Error deleting course:', error);
            throw error;
        }
    },

    // Enrollments API
    getEnrollments: async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/enrollments`);
            if (!response.ok) throw new Error('Failed to fetch enrollments');
            return await response.json();
        } catch (error) {
            console.error('Error fetching enrollments:', error);
            return [];
        }
    },

    getEnrollmentById: async (id) => {
        try {
            const response = await fetch(`${API_BASE_URL}/enrollments/${id}`);
            if (!response.ok) throw new Error('Failed to fetch enrollment');
            return await response.json();
        } catch (error) {
            console.error('Error fetching enrollment:', error);
            return null;
        }
    },

    getEnrollmentsByStudent: async (studentId) => {
        try {
            const response = await fetch(`${API_BASE_URL}/enrollments/student/${studentId}`);
            if (!response.ok) throw new Error('Failed to fetch enrollments');
            return await response.json();
        } catch (error) {
            console.error('Error fetching enrollments:', error);
            return [];
        }
    },

    getEnrollmentsByCourse: async (courseId) => {
        try {
            const response = await fetch(`${API_BASE_URL}/enrollments/course/${courseId}`);
            if (!response.ok) throw new Error('Failed to fetch enrollments');
            return await response.json();
        } catch (error) {
            console.error('Error fetching enrollments:', error);
            return [];
        }
    },

    createEnrollment: async (studentId, courseId) => {
        try {
            const response = await fetch(`${API_BASE_URL}/enrollments?studentId=${studentId}&courseId=${courseId}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' }
            });
            if (!response.ok) {
                const text = await response.text();
                throw new Error(`Failed to create enrollment: ${response.status} ${text}`);
            }
            return await response.json();
        } catch (error) {
            console.error('Error creating enrollment:', error);
            throw error;
        }
    },

    updateEnrollment: async (id, enrollment) => {
        try {
            const response = await fetch(`${API_BASE_URL}/enrollments/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(enrollment)
            });
            if (!response.ok) throw new Error('Failed to update enrollment');
            return await response.json();
        } catch (error) {
            console.error('Error updating enrollment:', error);
            throw error;
        }
    },

    deleteEnrollment: async (id) => {
        try {
            const response = await fetch(`${API_BASE_URL}/enrollments/${id}`, {
                method: 'DELETE'
            });
            if (!response.ok) throw new Error('Failed to delete enrollment');
            return true;
        } catch (error) {
            console.error('Error deleting enrollment:', error);
            throw error;
        }
    }
};

// Notification Functions
function showAlert(message, type = 'success') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.textContent = message;
    
    const container = document.querySelector('.container') || document.body;
    container.insertBefore(alertDiv, container.firstChild);
    
    setTimeout(() => {
        alertDiv.remove();
    }, 3000);
}

// Format Date
function formatDate(dateString) {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// Format DateTime
function formatDateTime(dateString) {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toISOString().split('T')[0];
}
