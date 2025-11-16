<?php
require_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $student_id = $_GET['student_id'];
    
    try {
        // Get student info
        $stmt = $pdo->prepare("SELECT * FROM students WHERE student_id = ?");
        $stmt->execute([$student_id]);
        $student = $stmt->fetch();
        
        if (!$student) {
            echo json_encode(['success' => false, 'message' => 'Student not found']);
            exit;
        }
        
        // Get semesters and calculate CGPA
        $stmt = $pdo->prepare("
            SELECT s.*, 
                   (SELECT SUM(c.credit_hours) FROM courses c WHERE c.semester_id = s.id) as credits,
                   (SELECT SUM(c.credit_hours * c.grade_points) FROM courses c WHERE c.semester_id = s.id) as weighted
            FROM semesters s 
            WHERE s.student_id = ?
        ");
        $stmt->execute([$student['id']]);
        $semesters = $stmt->fetchAll();
        
        // Calculate CGPA
        $total_credits = 0;
        $total_weighted = 0;
        
        foreach ($semesters as $semester) {
            $total_credits += $semester['credits'];
            $total_weighted += $semester['weighted'];
        }
        
        $cgpa = $total_credits > 0 ? $total_weighted / $total_credits : 0;
        
        echo json_encode([
            'success' => true,
            'student' => $student,
            'semesters' => $semesters,
            'cgpa' => round($cgpa, 2)
        ]);
        
    } catch(PDOException $e) {
        echo json_encode(['success' => false, 'message' => 'Error: ' . $e->getMessage()]);
    }
}
?>