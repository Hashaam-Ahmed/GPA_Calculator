<?php
require_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $student_id = $_POST['student_id'];
    $semester_name = $_POST['semester_name'];
    $courses = json_decode($_POST['courses'], true);
    
    try {
        // Calculate GPA
        $total_credits = 0;
        $weighted_grades = 0;
        
        foreach ($courses as $course) {
            $total_credits += $course['credit_hours'];
            $weighted_grades += $course['credit_hours'] * $course['grade_points'];
        }
        
        $semester_gpa = $total_credits > 0 ? $weighted_grades / $total_credits : 0;
        
        // Get student database ID
        $stmt = $pdo->prepare("SELECT id FROM students WHERE student_id = ?");
        $stmt->execute([$student_id]);
        $student = $stmt->fetch();
        
        if (!$student) {
            echo json_encode(['success' => false, 'message' => 'Student not found']);
            exit;
        }
        
        // Save semester
        $stmt = $pdo->prepare("INSERT INTO semesters (student_id, semester_name, semester_gpa, total_credits) VALUES (?, ?, ?, ?)");
        $stmt->execute([$student['id'], $semester_name, $semester_gpa, $total_credits]);
        $semester_id = $pdo->lastInsertId();
        
        // Save courses
        foreach ($courses as $course) {
            $stmt = $pdo->prepare("INSERT INTO courses (semester_id, course_name, credit_hours, grade_points) VALUES (?, ?, ?, ?)");
            $stmt->execute([$semester_id, $course['course_name'], $course['credit_hours'], $course['grade_points']]);
        }
        
        echo json_encode([
            'success' => true, 
            'message' => 'Semester data saved successfully',
            'gpa' => round($semester_gpa, 2)
        ]);
        
    } catch(PDOException $e) {
        echo json_encode(['success' => false, 'message' => 'Error: ' . $e->getMessage()]);
    }
}
?>