// Course Management Functions
let courses = [];
let currentEditingCourseId = null;

// Load all courses
async function loadCourses() {
    try {
        courses = await API.getCourses();
        renderCoursesTable();
    } catch (error) {
        showAlert('Error loading courses: ' + error.message, 'error');
    }
}

// Render courses table
function renderCoursesTable() {
    const tbody = document.getElementById('coursesTable');
    
    if (!courses || courses.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center">No courses found.</td></tr>';
        return;
    }

    tbody.innerHTML = courses.map(course => `
        <tr>
            <td>${course.id || 'N/A'}</td>
            <td>${course.courseCode || 'N/A'}</td>
            <td>${course.courseName || 'N/A'}</td>
            <td>${course.credits || 'N/A'}</td>
            <td>${course.instructor || 'N/A'}</td>
            <td>${course.maxCapacity || 'N/A'}</td>
            <td>
                <div class="action-btns">
                    <button class="btn btn-primary btn-sm" onclick="editCourse(${course.id})">Edit</button>
                    <button class="btn btn-danger btn-sm" onclick="deleteCourse(${course.id})">Delete</button>
                </div>
            </td>
        </tr>
    `).join('');
}

// Open add course modal
function openAddCourseModal() {
    currentEditingCourseId = null;
    document.getElementById('modalTitle').textContent = 'Add New Course';
    document.getElementById('courseForm').reset();
    document.getElementById('courseId').value = '';
    document.getElementById('courseModal').classList.add('show');
}

// Close course modal
function closeCourseModal() {
    document.getElementById('courseModal').classList.remove('show');
    document.getElementById('courseForm').reset();
}

// Edit course
async function editCourse(id) {
    try {
        const course = await API.getCourseById(id);
        if (course) {
            currentEditingCourseId = id;
            document.getElementById('modalTitle').textContent = 'Edit Course';
            document.getElementById('courseId').value = course.id || '';
            document.getElementById('courseCode').value = course.courseCode || '';
            document.getElementById('courseName').value = course.courseName || '';
            document.getElementById('courseDescription').value = course.description || '';
            document.getElementById('courseCredits').value = course.credits || '';
            document.getElementById('courseMaxCapacity').value = course.maxCapacity || '';
            document.getElementById('courseInstructor').value = course.instructor || '';
            document.getElementById('courseModal').classList.add('show');
        }
    } catch (error) {
        showAlert('Error loading course: ' + error.message, 'error');
    }
}

// Save course
async function saveCourse(event) {
    event.preventDefault();
    
    const courseData = {
        courseCode: document.getElementById('courseCode').value,
        courseName: document.getElementById('courseName').value,
        description: document.getElementById('courseDescription').value,
        credits: parseInt(document.getElementById('courseCredits').value),
        instructor: document.getElementById('courseInstructor').value,
        maxCapacity: document.getElementById('courseMaxCapacity').value ? 
            parseInt(document.getElementById('courseMaxCapacity').value) : null
    };

    try {
        if (currentEditingCourseId) {
            // Update existing course
            await API.updateCourse(currentEditingCourseId, courseData);
            showAlert('Course updated successfully!', 'success');
        } else {
            // Create new course
            await API.createCourse(courseData);
            showAlert('Course created successfully!', 'success');
        }
        closeCourseModal();
        loadCourses();
    } catch (error) {
        showAlert('Error saving course: ' + error.message, 'error');
    }
}

// Delete course
async function deleteCourse(id) {
    if (confirm('Are you sure you want to delete this course?')) {
        try {
            await API.deleteCourse(id);
            showAlert('Course deleted successfully!', 'success');
            loadCourses();
        } catch (error) {
            showAlert('Error deleting course: ' + error.message, 'error');
        }
    }
}

// Search courses
async function searchCourses() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    
    const filtered = courses.filter(course => 
        (course.courseName && course.courseName.toLowerCase().includes(searchTerm)) ||
        (course.courseCode && course.courseCode.toLowerCase().includes(searchTerm))
    );

    const tbody = document.getElementById('coursesTable');
    if (filtered.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center">No courses found matching your search.</td></tr>';
    } else {
        courses = filtered;
        renderCoursesTable();
    }
}

// Load courses on page load
document.addEventListener('DOMContentLoaded', loadCourses);

// Close modal when clicking outside
window.addEventListener('click', (event) => {
    const modal = document.getElementById('courseModal');
    if (event.target === modal) {
        closeCourseModal();
    }
});
