<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require '../vendor/phpmailer/phpmailer/src/Exception.php';
require '../vendor/phpmailer/phpmailer/src/PHPMailer.php';
require '../vendor/phpmailer/phpmailer/src/SMTP.php';

// Ambil data dari form
$name = $_POST['name'] ?? '';
$email = $_POST['email'] ?? '';
$subject = $_POST['subject'] ?? '';
$message = $_POST['message'] ?? '';

// Buat instance PHPMailer
$mail = new PHPMailer(true);

try {
    //Server settings
    $mail->isSMTP();
    $mail->Host       = 'smtp.gmail.com';
    $mail->SMTPAuth   = true;
    $mail->Username   = 'hypemrograman@gmail.com'; // email Gmail pengirim
    $mail->Password   = 'APP_PASSWORD'; // ganti dengan App Password Gmail
    $mail->SMTPSecure = 'tls';
    $mail->Port       = 587;

    //Recipients
    $mail->setFrom($email, $name);  // Dari email pengunjung
    $mail->addAddress('hypemrograman@gmail.com', 'Hypemrograman'); // email tujuan

    // Content
    $mail->isHTML(true);
    $mail->Subject = $subject;
    $mail->Body    = "<p><b>Nama:</b> $name</p>
                      <p><b>Email:</b> $email</p>
                      <p><b>Pesan:</b><br>$message</p>";

    $mail->send();
    echo json_encode(['status' => 'success', 'message' => 'Pesan berhasil dikirim!']);
} catch (Exception $e) {
    echo json_encode(['status' => 'error', 'message' => "Pesan gagal dikirim. Error: {$mail->ErrorInfo}"]);
}
?>
