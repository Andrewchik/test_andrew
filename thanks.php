<?php
// thanks.php

// Ставимо cookie
setcookie("quiz_submitted", "true", time() + 3600, "/"); // зберігається 1 година

// Якщо прийшов POST-запит з форми
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Тут можна зберегти дані в базу чи файл, поки просто заглушка
    // Наприклад:
    // file_put_contents("submissions.log", json_encode($_POST) . PHP_EOL, FILE_APPEND);

    header("Content-Type: application/json");
    echo json_encode(["success" => true]);
    exit;
}

?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Thanks</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            text-align: center;
            margin: 50px;
        }
        h1 {
            color: #2c7a7b;
        }
    </style>
</head>
<body>
    <h1>✅ Thank you!</h1>
    <p>Your submission was received.</p>
</body>
</html>
