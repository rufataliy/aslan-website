<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name = htmlspecialchars($_POST['name']);
    $email = htmlspecialchars($_POST['email']);
    $message = htmlspecialchars($_POST['message']);
    
    $to = "info@aslanaslanov.com";
    $from = "noreply@aslanaslanov.com"; // Use your domain email
    $subject = "New Contact Form Message from $name";
    
    $email_content = "Name: $name\n";
    $email_content .= "Email: $email\n\n";
    $email_content .= "Message:\n$message\n";
    
    // Headers
    $headers = "MIME-Version: 1.0" . "\r\n";
    $headers .= "Content-type:text/plain;charset=UTF-8" . "\r\n";
    $headers .= "From: $from" . "\r\n";
    $headers .= "Reply-To: $email" . "\r\n";
    $headers .= "X-Mailer: PHP/" . phpversion();
    
    try {
        if (mail($to, $subject, $email_content, $headers)) {
            header('Location: /#contact?status=success');
        } else {
            throw new Exception('Mail sending failed');
        }
    } catch (Exception $e) {
        header('Location: /#contact?status=error');
    }
} else {
    header('Location: /');
}
?>