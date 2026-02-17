// Enrollment Management Functions
let enrollments = [];
let students = [];
let courses = [];
let currentEditingEnrollmentId = null;

// Load all enrollments
async function loadEnrollments() {
    try {
        const filterType = document.getElementById('filterType')?.value || 'all';
        let allEnrollments = await API.getEnrollments();
        
        if (filterType !== 'all') {
            enrollments = allEnrollments.filter(e => e.status === filterType);
        } else {
            enrollments = allEnrollments;
        }
        
        renderEnrollmentsTable();
    } catch (error) {
        showAlert('Error loading enrollments: ' + error.message, 'error');
    }
}

// Render enrollments table
function renderEnrollmentsTable() {
    const tbody = document.getElementById('enrollmentsTable');
    
    if (!enrollments || enrollments.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center">No enrollments found.</td></tr>';
        return;
    }

    tbody.innerHTML = enrollments.map(enrollment => `
        <tr>
            <td>${enrollment.id || 'N/A'}</td>
            <td>${enrollment.student?.firstName || 'N/A'} ${enrollment.student?.lastName || ''}</td>
            <td>${enrollment.course?.courseName || 'N/A'}</td>
            <td>${formatDate(enrollment.enrollmentDate)}</td>
            <td>${enrollment.grade || '-'}</td>
            <td>
                <span class="status-badge status-${enrollment.status?.toLowerCase()}">
                    ${enrollment.status || 'N/A'}
                </span>
            </td>
            <td>
                <div class="action-btns">
                    <button class="btn btn-primary btn-sm" onclick="editEnrollment(${enrollment.id})">Edit</button>
                    <button class="btn btn-danger btn-sm" onclick="deleteEnrollment(${enrollment.id})">Delete</button>
                </div>
            </td>
        </tr>
    `).join('');
}

// Load students and courses for dropdown
async function loadDropdownData() {
    try {
        students = await API.getStudents();
        courses = await API.getCourses();

        const studentSelect = document.getElementById('enrollmentStudent');
        const courseSelect = document.getElementById('enrollmentCourse');

        // Populate student dropdown
        studentSelect.innerHTML = '<option value="">-- Select a Student --</option>' +
            students.map(s => `<option value="${s.id}">${s.firstName} ${s.lastName} (${s.email})</option>`).join('');

        // Populate course dropdown
        courseSelect.innerHTML = '<option value="">-- Select a Course --</option>' +
            courses.map(c => `<option value="${c.id}">${c.courseCode} - ${c.courseName}</option>`).join('');
    } catch (error) {
        console.error('Error loading dropdown data:', error);
    }
}

// Open add enrollment modal
async function openAddEnrollmentModal() {
    currentEditingEnrollmentId = null;
    document.getElementById('modalTitle').textContent = 'New Enrollment';
    document.getElementById('enrollmentForm').reset();
    document.getElementById('enrollmentId').value = '';
    document.getElementById('enrollmentSubmitBtn').textContent = 'Create Enrollment';
    
    await loadDropdownData();
    document.getElementById('enrollmentModal').classList.add('show');
}

// Close enrollment modal
function closeEnrollmentModal() {
    document.getElementById('enrollmentModal').classList.remove('show');
    document.getElementById('enrollmentForm').reset();
}

// Edit enrollment
async function editEnrollment(id) {
    try {
        const enrollment = await API.getEnrollmentById(id);
        if (enrollment) {
            currentEditingEnrollmentId = id;
            document.getElementById('modalTitle').textContent = 'Edit Enrollment';
            document.getElementById('enrollmentSubmitBtn').textContent = 'Update Enrollment';
            
            await loadDropdownData();
            
            document.getElementById('enrollmentId').value = enrollment.id || '';
            document.getElementById('enrollmentStudent').value = enrollment.student?.id || '';
            document.getElementById('enrollmentCourse').value = enrollment.course?.id || '';
            document.getElementById('enrollmentGrade').value = enrollment.grade || '';
            document.getElementById('enrollmentStatus').value = enrollment.status || 'ACTIVE';
            document.getElementById('enrollmentModal').classList.add('show');
        }
    } catch (error) {
        showAlert('Error loading enrollment: ' + error.message, 'error');
    }
}

// Save enrollment
async function saveEnrollment(event) {
    event.preventDefault();
    
    const studentId = parseInt(document.getElementById('enrollmentStudent').value);
    const courseId = parseInt(document.getElementById('enrollmentCourse').value);
    const grade = document.getElementById('enrollmentGrade').value;
    const status = document.getElementById('enrollmentStatus').value;

    if (!studentId || !courseId) {
        showAlert('Please select both student and course', 'error');
        return;
    }

    try {
        if (currentEditingEnrollmentId) {
            // Update existing enrollment
            const enrollmentData = {
                grade: grade || null,
                status: status
            };
            await API.updateEnrollment(currentEditingEnrollmentId, enrollmentData);
            showAlert('Enrollment updated successfully!', 'success');
        } else {
            // Create new enrollment
            await API.createEnrollment(studentId, courseId);
            showAlert('Enrollment created successfully!', 'success');
        }
        closeEnrollmentModal();
        loadEnrollments();
    } catch (error) {
        if (error.message.includes('409') || error.message.includes('should not be empty')) {
            showAlert('This student is already enrolled in this course', 'error');
        } else if (error.message.includes('403')) {
            showAlert('Course is full - enrollment capacity reached', 'error');
        } else {
            showAlert('Error saving enrollment: ' + error.message, 'error');
        }
    }
}

// Delete enrollment
async function deleteEnrollment(id) {
    if (confirm('Are you sure you want to delete this enrollment?')) {
        try {
            await API.deleteEnrollment(id);
            showAlert('Enrollment deleted successfully!', 'success');
            loadEnrollments();
        } catch (error) {
            showAlert('Error deleting enrollment: ' + error.message, 'error');
        }
    }
}

// Load enrollments on page load
document.addEventListener('DOMContentLoaded', loadEnrollments);

// Close modal when clicking outside
window.addEventListener('click', (event) => {
    const modal = document.getElementById('enrollmentModal');
    if (event.target === modal) {
        closeEnrollmentModal();
    }
});

// Add CSS for status badges
const style = document.createElement('style');
style.textContent = `
    .status-badge {
        display: inline-block;
        padding: 4px 12px;
        border-radius: 20px;
        font-size: 12px;
        font-weight: 500;
    }
    .status-active {
        background-color: #d4edda;
        color: #155724;
    }
    .status-completed {
        background-color: #d1ecf1;
        color: #0c5460;
    }
    .status-dropped {
        background-color: #f8d7da;
        color: #721c24;
    }
`;
document.head.appendChild(style);
