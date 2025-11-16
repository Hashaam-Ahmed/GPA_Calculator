GPA & CGPA Calculator - README
📋 Project Overview
The GPA & CGPA Calculator is a web-based application that allows students to calculate their semester GPA and overall CGPA. The system stores student information, semester data, and course details in a database for persistent tracking of academic performance.

🚀 Features
Student Registration: Register students with ID, name, and email

Semester GPA Calculation: Calculate GPA for individual semesters

CGPA Tracking: Maintain and display cumulative GPA across all semesters

Data Persistence: Store all academic records in a MySQL database

Responsive Design: Clean and user-friendly interface

🛠️ Technology Stack
Frontend: HTML, CSS, JavaScript

Backend: PHP

Database: MySQL

Server: Apache (with InfinityFree hosting)
Installation & Setup
Prerequisites
Web server with PHP support (Apache/Nginx)

MySQL database

Web browser

Setup Steps
Database Configuration:

Update config.php with your database credentials

Create the necessary tables using the schema above

File Upload:

Upload all files to your web server

Ensure proper file permissions

Access Application:

Navigate to gpa.html in your web browser
📖 How to Use
1. Student Registration
Enter Student ID, Full Name, and Email

Click "Register" to create student profile

2. Calculate Semester GPA
Enter semester name (e.g., "Fall 2024")

Specify number of courses

Input course details when prompted:

Course name

Credit hours

Grade points (0.0 - 4.0 scale)

3. Save Semester Data
Click "Save Semester Data" to store in database

4. View Academic History
Click "Load My Data" to view all semesters and CGPA

🔄 API Endpoints
POST student_registration.php - Register new student

POST save_semester.php - Save semester and course data

GET get_student_data.php - Retrieve student academic history
