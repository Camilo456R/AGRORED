<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\SMTP;
use PHPMailer\PHPMailer\Exception;

require_once __DIR__ . '/librerias/vendor/autoload.php';

function generarCodigo($longitud = 6) {
    $caracteres = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    $codigo = '';
    $max = strlen($caracteres) - 1;
    for ($i = 0; $i < $longitud; $i++) {
        $codigo .= $caracteres[random_int(0, $max)];
    }
    return $codigo;
}

function enviarCorreoVerificacion($correoDestino, $nombreUsuario, $codigo) {
    $mail = new PHPMailer(true);

    try {
        $mail->SMTPDebug = SMTP::DEBUG_OFF;
        $mail->isSMTP();
        $mail->Host       = 'smtp.gmail.com';
        $mail->SMTPAuth   = true;
        $mail->Username   = 'agrored650@gmail.com';
        $mail->Password   = 'puapngwamafenwmf';
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
        $mail->Port       = 465;
        $mail->CharSet    = 'UTF-8';

        $mail->setFrom('agrored650@gmail.com', 'AgroRed');
        $mail->addAddress($correoDestino, $nombreUsuario);

        $mail->isHTML(true);
        $mail->Subject = 'Código de verificación - AgroRed';
        $mail->Body    = "
            <h2>¡Hola, {$nombreUsuario}!</h2>
            <p>Gracias por registrarte en <strong>AgroRed</strong>. Tu código de verificación es:</p>
            <h1 style='letter-spacing: 4px;'>{$codigo}</h1>
        ";
        $mail->AltBody = "Hola {$nombreUsuario}, tu código de verificación en AgroRed es: {$codigo}";

        $mail->send();
        return ['enviado' => true, 'error' => null];
    } catch (Exception $e) {
        return ['enviado' => false, 'error' => $mail->ErrorInfo];
    }
}