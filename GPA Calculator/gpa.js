let currentStudent = null;
let currentCourses = [];

function registerStudent() {
    const studentId = document.getElementById('studentId').value;
    const name = document.getElementById('studentName').value;
    const email = document.getElementById('studentEmail').value;

    if (!studentId || !name) {
        alert('Please fill in all required fields');
        return;
    }

    const formData = new FormData();
    formData.append('student_id', studentId);
    formData.append('name', name);
    formData.append('email', email);

    fetch('student_registration.php', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            currentStudent = { studentId, name, email };
            document.getElementById('registrationForm').style.display = 'none';
            document.getElementById('studentInfo').style.display = 'block';
            document.getElementById('displayName').textContent = name;
            document.getElementById('displayId').textContent = studentId;
            alert('Registration successful!');
        } else {
            alert('Registration failed: ' + data.message);
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Registration failed');
    });
}

function calculateGPA() {
    if (!currentStudent) {
        alert('Please register first');
        return;
    }

    const semesterName = document.getElementById('semesterName').value;
    const courseCount = parseInt(document.getElementById('courseCount').value);

    if (!semesterName || !courseCount || courseCount <= 0) {
        alert('Please enter valid semester name and number of courses.');
        return;
    }

    currentCourses = [];
    let totalCreditHours = 0;
    let weightedGrades = 0;

    for (let i = 0; i < courseCount; i++) {
        const courseName = prompt(`Enter course name for course ${i + 1}:`);
        const creditHours = parseFloat(prompt(`Enter credit hours for ${courseName}:`));
        const gradePoints = parseFloat(prompt(`Enter grade points for ${courseName} (e.g., 4.0, 3.7):`));

        if (!courseName || isNaN(creditHours) || isNaN(gradePoints) || creditHours <= 0 || gradePoints < 0 || gradePoints > 4) {
            alert('Invalid input. Please start again.');
            return;
        }

        currentCourses.push({
            course_name: courseName,
            credit_hours: creditHours,
            grade_points: gradePoints
        });

        totalCreditHours += creditHours;
        weightedGrades += creditHours * gradePoints;
    }

    const gpa = (weightedGrades / totalCreditHours).toFixed(2);
    document.getElementById('gpaResult').innerHTML = `
        <p>Your GPA for ${semesterName} is: <strong>${gpa}</strong></p>
        <p>Total Credit Hours: <strong>${totalCreditHours}</strong></p>
    `;
    
    document.getElementById('saveSemesterBtn').style.display = 'block';
}

function saveSemesterData() {
    if (!currentStudent || currentCourses.length === 0) {
        alert('No semester data to save');
        return;
    }

    const semesterName = document.getElementById('semesterName').value;
    
    const formData = new FormData();
    formData.append('student_id', currentStudent.studentId);
    formData.append('semester_name', semesterName);
    formData.append('courses', JSON.stringify(currentCourses));

    fetch('save_semester.php', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            alert('Semester data saved successfully!');
            document.getElementById('saveSemesterBtn').style.display = 'none';
        } else {
            alert('Failed to save data: ' + data.message);
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Failed to save data');
    });
}

function loadStudentData() {
    if (!currentStudent) {
        alert('Please register first');
        return;
    }

    fetch(`get_student_data.php?student_id=${currentStudent.studentId}`)
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            displayStudentData(data);
        } else {
            alert('Failed to load data: ' + data.message);
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Failed to load data');
    });
}

function displayStudentData(data) {
    let html = `<h3>Academic History</h3>`;
    
    if (data.semesters && data.semesters.length > 0) {
        html += `<table style="width: 100%; border-collapse: collapse;">
                <tr>
                    <th style="border: 1px solid #ddd; padding: 8px;">Semester</th>
                    <th style="border: 1px solid #ddd; padding: 8px;">GPA</th>
                    <th style="border: 1px solid #ddd; padding: 8px;">Credits</th>
                </tr>`;
        
        data.semesters.forEach(semester => {
            html += `<tr>
                    <td style="border: 1px solid #ddd; padding: 8px;">${semester.semester_name}</td>
                    <td style="border: 1px solid #ddd; padding: 8px;">${semester.semester_gpa}</td>
                    <td style="border: 1px solid #ddd; padding: 8px;">${semester.credits}</td>
                </tr>`;
        });
        
        html += `</table>`;
        html += `<p><strong>Overall CGPA: ${data.cgpa}</strong></p>`;
    } else {
        html += `<p>No semester data found.</p>`;
    }
    
    document.getElementById('cgpaDisplay').innerHTML = html;
}

function calculateCGPA() {
    if (!currentStudent) {
        alert('Please register first');
        return;
    }
    loadStudentData();
}