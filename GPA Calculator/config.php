<?php
$host = "sql308.infinityfree.com";  // your MySQL Host
$user = "if0_40411764";             // your MySQL Username
$pass = "Clarke12<";         // your MySQL Password
$db   = "if0_40411764_gpa_calculator"; // your Database Name

$conn = mysqli_connect($host, $user, $pass, $db);

if(!$conn){
    die("Connection failed: " . mysqli_connect_error());
}
?>
