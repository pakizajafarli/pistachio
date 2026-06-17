<?php

if (isset($_SERVER['HTTP_ORIGIN'])) {
    header("Access-Control-Allow-Origin: {$_SERVER['HTTP_ORIGIN']}");
    header('Access-Control-Allow-Credentials: true');
    header('Access-Control-Max-Age: 86400');    
}


if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    
    if (isset($_SERVER['HTTP_ACCESS_CONTROL_REQUEST_METHOD']))
        header("Access-Control-Allow-Methods: GET, POST, OPTIONS, PUT, DELETE");
        
    if (isset($_SERVER['HTTP_ACCESS_CONTROL_REQUEST_HEADERS']))
        header("Access-Control-Allow-Headers: {$_SERVER['HTTP_ACCESS_CONTROL_REQUEST_HEADERS']}");

    http_response_code(200);
    exit(0);
}

header("Content-Type: application/json; charset=UTF-8");


$host = "localhost";
$username = "root"; 
$password = "";     
$dbname = "pistachio_db"; 

$conn = new mysqli($host, $username, $password, $dbname);

if ($conn->connect_error) {
    echo json_encode(["status" => "error", "message" => "Bazaya qoşula bilmədi: " . $conn->connect_error]);
    exit();
}


$data = json_decode(file_get_contents("php://input"), true);

if (!empty($data['name']) && !empty($data['email']) && !empty($data['message']) && !empty($data['type'])) {
    
    $name = $conn->real_escape_string($data['name']);
    $email = $conn->real_escape_string($data['email']);
    $type = $conn->real_escape_string($data['type']); 
    $message = $conn->real_escape_string($data['message']);

    $sql = "INSERT INTO teklifler (`name`, `email`, `type`, `message`) VALUES ('$name', '$email', '$type', '$message')";

    if ($conn->query($sql) === TRUE) {
        echo json_encode(["status" => "success", "message" => "Müraciətiniz uğurla göndərildi!"]);
    } else {
        echo json_encode(["status" => "error", "message" => "Bazaya yazıla bilmədi: " . $conn->error]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "Zəhmət olmasa bütün sahələri doldurun."]);
}

$conn->close();
?>