// Student Management Functions
let students = [];
let currentEditingStudentId = null;

// Load all students
async function loadStudents() {
    try {
        students = await API.getStudents();
        renderStudentsTable();
    } catch (error) {
        showAlert('Error loading students: ' + error.message, 'error');
    }
}

// Render students table
function renderStudentsTable() {
    const tbody = document.getElementById('studentsTable');
    
    if (!students || students.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center">No students found.</td></tr>';
        return;
    }

    tbody.innerHTML = students.map(student => `
        <tr>
            <td>${student.id || 'N/A'}</td>
            <td>${student.email || 'N/A'}</td>
            <td>${student.firstName || 'N/A'}</td>
            <td>${student.lastName || 'N/A'}</td>
            <td>${student.phone || 'N/A'}</td>
            <td>${student.address || 'N/A'}</td>
            <td>
                <div class="action-btns">
                    <button class="btn btn-primary btn-sm" onclick="editStudent(${student.id})">Edit</button>
                    <button class="btn btn-danger btn-sm" onclick="deleteStudent(${student.id})">Delete</button>
                </div>
            </td>
        </tr>
    `).join('');
}

// Open add student modal
function openAddStudentModal() {
    currentEditingStudentId = null;
    document.getElementById('modalTitle').textContent = 'Add New Student';
    document.getElementById('studentForm').reset();
    document.getElementById('studentId').value = '';
    document.getElementById('studentModal').classList.add('show');
}

// Close student modal
function closeStudentModal() {
    document.getElementById('studentModal').classList.remove('show');
    document.getElementById('studentForm').reset();
}

// Edit student
async function editStudent(id) {
    try {
        const student = await API.getStudentById(id);
        if (student) {
            currentEditingStudentId = id;
            document.getElementById('modalTitle').textContent = 'Edit Student';
            document.getElementById('studentId').value = student.id || '';
            document.getElementById('studentEmail').value = student.email || '';
            document.getElementById('studentFirstName').value = student.firstName || '';
            document.getElementById('studentLastName').value = student.lastName || '';
            document.getElementById('studentPhone').value = student.phone || '';
            document.getElementById('studentAddress').value = student.address || '';
            document.getElementById('studentModal').classList.add('show');
        }
    } catch (error) {
        showAlert('Error loading student: ' + error.message, 'error');
    }
}

// Save student
async function saveStudent(event) {
    event.preventDefault();
    
    const studentData = {
        email: document.getElementById('studentEmail').value,
        firstName: document.getElementById('studentFirstName').value,
        lastName: document.getElementById('studentLastName').value,
        phone: document.getElementById('studentPhone').value,
        address: document.getElementById('studentAddress').value
    };

    try {
        if (currentEditingStudentId) {
            // Update existing student
            await API.updateStudent(currentEditingStudentId, studentData);
            showAlert('Student updated successfully!', 'success');
        } else {
            // Create new student
            await API.createStudent(studentData);
            showAlert('Student created successfully!', 'success');
        }
        closeStudentModal();
        loadStudents();
    } catch (error) {
        showAlert('Error saving student: ' + error.message, 'error');
    }
}

// Delete student
async function deleteStudent(id) {
    if (confirm('Are you sure you want to delete this student?')) {
        try {
            await API.deleteStudent(id);
            showAlert('Student deleted successfully!', 'success');
            loadStudents();
        } catch (error) {
            showAlert('Error deleting student: ' + error.message, 'error');
        }
    }
}

// Search students
async function searchStudents() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    
    const filtered = students.filter(student => 
        (student.firstName && student.firstName.toLowerCase().includes(searchTerm)) ||
        (student.lastName && student.lastName.toLowerCase().includes(searchTerm)) ||
        (student.email && student.email.toLowerCase().includes(searchTerm))
    );

    const tbody = document.getElementById('studentsTable');
    if (filtered.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center">No students found matching your search.</td></tr>';
    } else {
        students = filtered;
        renderStudentsTable();
    }
}

// Load students on page load
document.addEventListener('DOMContentLoaded', loadStudents);

// Close modal when clicking outside
window.addEventListener('click', (event) => {
    const modal = document.getElementById('studentModal');
    if (event.target === modal) {
        closeStudentModal();
    }
});
