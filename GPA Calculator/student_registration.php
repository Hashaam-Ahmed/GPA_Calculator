<?php
require_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $student_id = $_POST['student_id'];
    $name = $_POST['name'];
    $email = $_POST['email'];
    
    try {
        $stmt = $pdo->prepare("INSERT INTO students (student_id, name, email) VALUES (?, ?, ?)");
        $stmt->execute([$student_id, $name, $email]);
        
        echo json_encode(['success' => true, 'message' => 'Student registered successfully']);
    } catch(PDOException $e) {
        echo json_encode(['success' => false, 'message' => 'Error: ' . $e->getMessage()]);
    }
}
?>