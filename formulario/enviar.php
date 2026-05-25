<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require '../PHPMailer/PHPMailer.php';
require '../PHPMailer/SMTP.php';
require '../PHPMailer/Exception.php';

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    header("Location: FORM1.html");
    exit;
}

$nome           = htmlspecialchars(trim($_POST['nome'] ?? ''));
$telefone       = htmlspecialchars(trim($_POST['telefone'] ?? ''));
$email          = htmlspecialchars(trim($_POST['email'] ?? ''));
$cep            = htmlspecialchars(trim($_POST['cep'] ?? ''));
$veiculo        = htmlspecialchars(trim($_POST['veiculo'] ?? ''));
$modelo_veiculo = htmlspecialchars(trim($_POST['modelo_veiculo'] ?? ''));
$ano_veiculo    = htmlspecialchars(trim($_POST['ano_veiculo'] ?? ''));
$mensagem       = htmlspecialchars(trim($_POST['mensagem'] ?? ''));
$curriculo      = $_FILES['curriculo'] ?? null;

$mail = new PHPMailer(true);

try {
    $mail->CharSet  = 'UTF-8';
    $mail->isSMTP();
    $mail->Host       = 'smtp.hostinger.com'; // ajuste conforme seu provedor
    $mail->SMTPAuth   = true;
    $mail->Username   = 'lvstransportes@lvstransportes.com.br';
    $mail->Password   = 'SUA_SENHA_AQUI'; // substitua pela senha real
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port       = 587;

    $mail->setFrom('lvstransportes@lvstransportes.com.br', 'LVS Transportes');
    $mail->addReplyTo($email, $nome);
    $mail->addAddress('tettmannr@gmail.com', 'LVS Transportes');

    if ($curriculo && !empty($curriculo['tmp_name']) && is_uploaded_file($curriculo['tmp_name'])) {
        $mail->addAttachment($curriculo['tmp_name'], $curriculo['name']);
    }

    $mail->isHTML(true);
    $mail->Subject = "Novo currículo recebido — $nome";
    $mail->Body = "
        <h2 style='color:#4247cb;'>Novo Currículo Recebido</h2>
        <table style='font-family:Arial,sans-serif;font-size:15px;border-collapse:collapse;width:100%'>
            <tr><td style='padding:8px;font-weight:bold;'>Nome:</td><td style='padding:8px;'>$nome</td></tr>
            <tr style='background:#f9f9f9'><td style='padding:8px;font-weight:bold;'>Telefone:</td><td style='padding:8px;'>$telefone</td></tr>
            <tr><td style='padding:8px;font-weight:bold;'>E-mail:</td><td style='padding:8px;'>$email</td></tr>
            <tr style='background:#f9f9f9'><td style='padding:8px;font-weight:bold;'>CEP:</td><td style='padding:8px;'>$cep</td></tr>
            <tr><td style='padding:8px;font-weight:bold;'>Veículo:</td><td style='padding:8px;'>$veiculo</td></tr>
            <tr style='background:#f9f9f9'><td style='padding:8px;font-weight:bold;'>Modelo:</td><td style='padding:8px;'>$modelo_veiculo</td></tr>
            <tr><td style='padding:8px;font-weight:bold;'>Ano:</td><td style='padding:8px;'>$ano_veiculo</td></tr>
            <tr style='background:#f9f9f9'><td style='padding:8px;font-weight:bold;'>Mensagem:</td><td style='padding:8px;'>$mensagem</td></tr>
        </table>
    ";

    $mail->send();

    header("Location: obrigado.html");
    exit;

} catch (Exception $e) {
    echo "Erro ao enviar o e-mail: {$mail->ErrorInfo}";
}
