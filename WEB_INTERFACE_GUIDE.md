# Student Management System - Web Interface

A modern, responsive web interface for managing students, courses, and enrollments.

## Features

### 📊 Dashboard
- Real-time statistics showing total students, courses, and enrollments
- System status monitoring (API status, database connection, server time)
- Quick action buttons for common operations
- Feature overview and system information

### 👥 Student Management
- **View all students** with detailed information
- **Add new students** with email, name, phone, and address
- **Edit student records** with inline updates
- **Delete students** (with confirmation)
- **Search students** by name or email
- Automatic cascading deletion of related enrollments

### 📖 Course Management
- **View all courses** with complete details
- **Add new courses** including code, name, credits, and capacity
- **Edit course information** in real-time
- **Delete courses** safely
- **Search courses** by name or course code
- Track course capacity and enrollment limits

### ✅ Enrollment Management
- **Create new enrollments** for students in courses
- **View all enrollments** with student and course details
- **Filter enrollments** by status (Active, Completed, Dropped)
- **Add grades** to enrollments (A+, A, B+, B, etc.)
- **Update enrollment status** as students progress
- **Delete enrollments** when needed
- Automatic duplicate enrollment prevention
- Course capacity validation

## File Structure

```
static/
├── index.html              # Dashboard page
├── students.html           # Student management page
├── courses.html            # Course management page
├── enrollments.html        # Enrollment management page
├── css/
│   └── style.css          # Complete styling for all pages
└── js/
    ├── api.js             # API client and utilities
    ├── dashboard.js       # Dashboard logic
    ├── students.js        # Student management logic
    ├── courses.js         # Course management logic
    └── enrollments.js     # Enrollment management logic
```

## Technology Stack

- **HTML5**: Semantic markup
- **CSS3**: Responsive design with Flexbox and Grid
- **Vanilla JavaScript**: No frameworks, lightweight and fast
- **Fetch API**: REST API communication
- **Spring Boot Static Files**: Served by the backend application

## How to Use

### Starting the Application

1. Ensure the backend Spring Boot application is running on port 5003:
   ```bash
   mvn spring-boot:run
   ```

2. Open your browser and navigate to:
   ```
   http://localhost:5003/index.html
   ```

### Navigation

- **Dashboard**: Overview of system statistics
- **Students**: Manage student records
- **Courses**: Manage course information
- **Enrollments**: Manage student enrollments

## API Integration

The application communicates with the backend REST API:

### Base URL
```
http://localhost:5003/api
```

### Endpoints Used

**Students**:
- `GET /students` - Get all students
- `GET /students/{id}` - Get student by ID
- `POST /students` - Create student
- `PUT /students/{id}` - Update student
- `DELETE /students/{id}` - Delete student

**Courses**:
- `GET /courses` - Get all courses
- `GET /courses/{id}` - Get course by ID
- `POST /courses` - Create course
- `PUT /courses/{id}` - Update course
- `DELETE /courses/{id}` - Delete course

**Enrollments**:
- `GET /enrollments` - Get all enrollments
- `GET /enrollments/{id}` - Get enrollment by ID
- `POST /enrollments?studentId=X&courseId=Y` - Create enrollment
- `PUT /enrollments/{id}` - Update enrollment
- `DELETE /enrollments/{id}` - Delete enrollment

## Features in Detail

### Student Management

**Adding a Student**:
1. Click "➕ Add New Student" button
2. Fill in student details:
   - Email (required, unique)
   - First Name (required)
   - Last Name (required)
   - Phone (optional)
   - Address (optional)
3. Click "Save Student"

**Editing a Student**:
1. Find the student in the table
2. Click the "Edit" button
3. Modify the desired fields
4. Click "Save Student"

**Deleting a Student**:
1. Click the "Delete" button next to the student
2. Confirm the deletion
3. All related enrollments will be automatically removed

**Searching Students**:
1. Type in the search box (searches by name or email)
2. Click "Search" or press Enter
3. Click "Reset" to see all students again

### Course Management

**Adding a Course**:
1. Click "➕ Add New Course" button
2. Fill in course details:
   - Course Code (required, unique) - e.g., CS101
   - Course Name (required)
   - Credits (required) - number of credits
   - Max Capacity (optional) - enrollment limit
   - Instructor (required)
   - Description (optional)
3. Click "Save Course"

**Editing a Course**:
1. Find the course in the table
2. Click the "Edit" button
3. Update the information as needed
4. Click "Save Course"

**Deleting a Course**:
1. Click the "Delete" button next to the course
2. Confirm the deletion
3. Related enrollments will be removed

### Enrollment Management

**Creating an Enrollment**:
1. Click "➕ New Enrollment" button
2. Select a Student from the dropdown
3. Select a Course from the dropdown
4. Click "Create Enrollment"
5. The system will:
   - Check if the student is already enrolled
   - Verify course capacity
   - Automatically record the enrollment date

**Updating Enrollment Details**:
1. Click the "Edit" button next to the enrollment
2. Add or update the grade (optional)
3. Update the status if needed (Active, Completed, Dropped)
4. Click "Update Enrollment"

**Filtering Enrollments**:
1. Use the filter dropdown at the top
2. Select: All, Active, Completed, or Dropped
3. Click "Refresh" to apply the filter

**Deleting an Enrollment**:
1. Click the "Delete" button next to the enrollment
2. Confirm the deletion

## Design Features

### Responsive Design
- Works on desktop, tablet, and mobile devices
- Flexible grid layouts
- Mobile-optimized navigation

### User Experience
- Modal dialogs for data entry
- Form validation
- Real-time search
- Alert notifications for success/error
- Confirmation dialogs for destructive actions
- Loading states

### Visual Elements
- Color-coded status badges
- Icons for quick recognition
- Consistent styling across all pages
- Professional color scheme
- Shadow effects for depth

## Error Handling

The application handles various error scenarios:
- **Network errors**: Shows connection error alerts
- **Duplicate enrollments**: Prevents same student from enrolling twice
- **Course capacity**: Prevents over-enrollment
- **Missing data**: Form validation prevents incomplete submissions
- **API errors**: Displays meaningful error messages to the user

## Data Validation

### Student Form
- Email is required and must be unique
- First and Last names are required
- Phone and address are optional

### Course Form
- Course Code must be unique
- Course Name, Credits, and Instructor are required
- Max Capacity is optional

### Enrollment Form
- Both Student and Course selection are required
- Prevents duplicate enrollments automatically
- Status must be one of: Active, Completed, Dropped

## Browser Compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Troubleshooting

### API Connection Issues
**Problem**: "Connection Error" in API Status
- **Solution**: Ensure the Spring Boot backend is running on port 5003
- Check that the `application.properties` file has correct settings

### No Data Displayed
**Problem**: Tables show "No data found"
- **Solution**: Create some test data using the "Add" buttons
- Check browser console (F12) for error messages

### Modal Won't Close
**Problem**: Modal stays open after saving
- **Solution**: Refresh the page
- Check browser console for JavaScript errors

### Database Connection
**Problem**: Data isn't persisting
- **Solution**: Verify MySQL is running
- Check the backend logs for database errors
- Ensure the database password is correct in `application.properties`

## Customization

### Changing Colors
Edit `css/style.css` and modify the CSS variables:
```css
:root {
    --primary-color: #3498db;
    --primary-hover: #2980b9;
    --secondary-color: #e74c3c;
    /* ... more colors ... */
}
```

### Adding New Fields
1. Update the HTML form in the relevant `.html` file
2. Update the JavaScript object in the corresponding `.js` file
3. Ensure the backend entity has the new field
4. Update the API call in `js/api.js`

### Changing API Base URL
Edit `js/api.js`:
```javascript
const API_BASE_URL = 'http://localhost:5003/api';
```

## Performance Tips

1. **Search optimization**: Use search instead of manual scrolling for large datasets
2. **Page navigation**: Use browser back button to maintain data state
3. **Modal efficiency**: Close modals after operations to free memory
4. **Connection pooling**: Backend uses HikariCP for efficient database connections

## Future Enhancements

- [ ] Export to CSV/PDF
- [ ] Batch operations
- [ ] Advanced filtering and sorting
- [ ] User authentication and roles
- [ ] Grade distribution charts
- [ ] Student transcript view
- [ ] Course prerequisites
- [ ] Schedule/timetable view
- [ ] Notifications and alerts
- [ ] Dark mode theme

## Support

For issues or questions:
1. Check the browser console (F12) for error messages
2. Review the troubleshooting section above
3. Check the backend logs for API errors
4. Ensure all services are running correctly

## Notes

- All data is stored in MySQL database
- Changes are immediately visible across all users
- Cascading deletes maintain referential integrity
- Timestamps are automatically managed by the backend
- CORS is enabled for API access from static files

---

**Web Interface Version**: 1.0  
**Last Updated**: February 2026  
**Compatible with**: Spring Boot 3.5.10+
