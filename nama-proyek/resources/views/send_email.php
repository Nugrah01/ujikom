<?php
if($_SERVER["REQUEST_METHOD"] == "POST"){
    $to = "nugrahcandraw@gmail.com"; // ganti dengan email tujuan
    $subject = $_POST['subject'];
    $message = "Nama: " . $_POST['name'] . "\n";
    $message .= "Email: " . $_POST['email'] . "\n";
    $message .= "Pesan: " . $_POST['message'];
    $headers = "From: ".$_POST['email'];

    if(mail($to, $subject, $message, $headers)){
        echo "<script>alert('Pesan berhasil dikirim!'); window.location='contact.html';</script>";
    } else {
        echo "<script>alert('Gagal mengirim email.'); window.location='contact.html';</script>";
    }
}
?>
