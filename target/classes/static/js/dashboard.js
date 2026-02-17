// Dashboard Statistics
async function loadDashboardStats() {
    try {
        const students = await API.getStudents();
        const courses = await API.getCourses();
        const enrollments = await API.getEnrollments();

        document.getElementById('totalStudents').textContent = students.length;
        document.getElementById('totalCourses').textContent = courses.length;
        document.getElementById('totalEnrollments').textContent = enrollments.length;

        // Update API status
        document.getElementById('apiStatus').textContent = 'Connected ✓';
        document.getElementById('dbStatus').textContent = 'Active ✓';
        document.getElementById('serverTime').textContent = new Date().toLocaleString();
    } catch (error) {
        console.error('Error loading dashboard stats:', error);
        document.getElementById('apiStatus').textContent = 'Connection Error';
        document.getElementById('dbStatus').textContent = 'Disconnected';
    }
}

// Load stats on page load
document.addEventListener('DOMContentLoaded', () => {
    loadDashboardStats();
    // Refresh stats every 30 seconds
    setInterval(loadDashboardStats, 30000);
});
