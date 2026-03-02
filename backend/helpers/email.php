<?php
function sendEmail(string $to, string $toName, string $subject, string $htmlBody): bool {
    // Mailtrap SMTP for testing
    $host     = 'sandbox.smtp.mailtrap.io';
    $port     = 2525;
    $username = 'YOUR_MAILTRAP_USERNAME'; // from mailtrap.io
    $password = 'YOUR_MAILTRAP_PASSWORD'; // from mailtrap.io

    $socket = fsockopen($host, $port, $errno, $errstr, 10);
    if (!$socket) return false;

    $send = function($cmd) use ($socket) {
        fwrite($socket, $cmd . "\r\n");
        return fgets($socket, 1024);
    };

    $send('');
    $send('EHLO localhost');
    $send('AUTH LOGIN');
    $send(base64_encode($username));
    $send(base64_encode($password));
    $send("MAIL FROM: <noreply@sangamvivah.in>");
    $send("RCPT TO: <{$to}>");
    $send('DATA');

    $message  = "From: Sangam Vivah <noreply@sangamvivah.in>\r\n";
    $message .= "To: {$toName} <{$to}>\r\n";
    $message .= "Subject: {$subject}\r\n";
    $message .= "MIME-Version: 1.0\r\n";
    $message .= "Content-Type: text/html; charset=UTF-8\r\n\r\n";
    $message .= $htmlBody . "\r\n.\r\n";

    $send($message);
    $send('QUIT');
    fclose($socket);
    return true;
}

function welcomeEmailTemplate(string $name): string {
    return "
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset='UTF-8'>
      <style>
        body { font-family: Arial, sans-serif; background: #f5f5f5; margin: 0; padding: 0; }
        .wrapper { max-width: 600px; margin: 40px auto; background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.08); }
        .header  { background: linear-gradient(135deg, #e85d9a, #6c5ce7); padding: 40px 30px; text-align: center; }
        .header h1 { color: #fff; margin: 0; font-size: 28px; }
        .header p  { color: rgba(255,255,255,0.85); margin: 8px 0 0; font-size: 15px; }
        .body    { padding: 35px 30px; }
        .body h2 { color: #333; font-size: 22px; margin-bottom: 12px; }
        .body p  { color: #666; line-height: 1.7; font-size: 15px; }
        .steps   { background: #fdf0f6; border-radius: 8px; padding: 20px 25px; margin: 25px 0; }
        .steps h3 { color: #e85d9a; margin: 0 0 12px; font-size: 16px; }
        .step    { display: flex; align-items: flex-start; margin-bottom: 10px; font-size: 14px; color: #555; }
        .step-num { background: #e85d9a; color: #fff; border-radius: 50%; width: 22px; height: 22px; display: inline-flex; align-items: center; justify-content: center; font-size: 12px; font-weight: bold; margin-right: 10px; flex-shrink: 0; margin-top: 2px; }
        .btn-wrap { text-align: center; margin: 30px 0; }
        .btn     { background: #e85d9a; color: #fff; padding: 14px 35px; border-radius: 8px; text-decoration: none; font-weight: bold; font-size: 16px; display: inline-block; }
        .footer  { background: #fafafa; border-top: 1px solid #eee; padding: 20px 30px; text-align: center; font-size: 13px; color: #999; }
        .footer a { color: #e85d9a; text-decoration: none; }
      </style>
    </head>
    <body>
      <div class='wrapper'>
        <div class='header'>
          <h1>💍 Sangam Vivah</h1>
          <p>Trusted Matrimony Service Since 2000</p>
        </div>
        <div class='body'>
          <h2>Welcome, {$name}! 🎉</h2>
          <p>Thank you for registering with <strong>Sangam Vivah</strong>. We are delighted to have you as part of our family. Our team of expert matchmakers is here to help you find your perfect life partner.</p>

          <div class='steps'>
            <h3>What happens next?</h3>
            <div class='step'><span class='step-num'>1</span> Complete your profile with all details</div>
            <div class='step'><span class='step-num'>2</span> Our team will review your profile</div>
            <div class='step'><span class='step-num'>3</span> We will personally shortlist compatible matches</div>
            <div class='step'><span class='step-num'>4</span> We will contact you with the best matches</div>
          </div>

          <p>If you have any questions or need assistance, please don't hesitate to contact us. We are available Monday to Saturday, 9 AM to 6 PM.</p>

          <div class='btn-wrap'>
            <a href='https://sangamvivah.in/profile/edit' class='btn'>Complete Your Profile →</a>
          </div>

          <p style='font-size:14px; color:#888;'>📞 Call us: +91 9876543210<br>📧 Email: info@sangamvivah.in<br>📍 Mumbai, India</p>
        </div>
        <div class='footer'>
          <p>© 2024 <a href='https://sangamvivah.in'>Sangam Vivah</a>. All rights reserved.</p>
          <p>You received this email because you registered on our website.</p>
        </div>
      </div>
    </body>
    </html>
    ";
}

function forgotPasswordEmailTemplate(string $name, string $resetLink): string {
    return "
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset='UTF-8'>
      <style>
        body { font-family: Arial, sans-serif; background: #f5f5f5; margin: 0; padding: 0; }
        .wrapper { max-width: 600px; margin: 40px auto; background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.08); }
        .header  { background: linear-gradient(135deg, #6c5ce7, #e85d9a); padding: 40px 30px; text-align: center; }
        .header h1 { color: #fff; margin: 0; font-size: 28px; }
        .header p  { color: rgba(255,255,255,0.85); margin: 8px 0 0; }
        .body    { padding: 35px 30px; }
        .body h2 { color: #333; font-size: 22px; }
        .body p  { color: #666; line-height: 1.7; font-size: 15px; }
        .alert   { background: #fff8e1; border: 1px solid #ffd54f; border-radius: 8px; padding: 15px 20px; font-size: 14px; color: #795548; margin: 20px 0; }
        .btn-wrap { text-align: center; margin: 30px 0; }
        .btn     { background: #6c5ce7; color: #fff; padding: 14px 35px; border-radius: 8px; text-decoration: none; font-weight: bold; font-size: 16px; display: inline-block; }
        .link-box { background: #f5f5f5; border-radius: 6px; padding: 12px 15px; word-break: break-all; font-size: 13px; color: #555; margin: 15px 0; }
        .footer  { background: #fafafa; border-top: 1px solid #eee; padding: 20px 30px; text-align: center; font-size: 13px; color: #999; }
        .footer a { color: #e85d9a; }
      </style>
    </head>
    <body>
      <div class='wrapper'>
        <div class='header'>
          <h1>💍 Sangam Vivah</h1>
          <p>Password Reset Request</p>
        </div>
        <div class='body'>
          <h2>Reset Your Password</h2>
          <p>Hello <strong>{$name}</strong>,</p>
          <p>We received a request to reset the password for your Sangam Vivah account. Click the button below to reset your password:</p>

          <div class='btn-wrap'>
            <a href='{$resetLink}' class='btn'>Reset My Password →</a>
          </div>

          <p>Or copy and paste this link in your browser:</p>
          <div class='link-box'>{$resetLink}</div>

          <div class='alert'>
            ⚠️ This link will expire in <strong>1 hour</strong>. If you did not request a password reset, please ignore this email — your account is safe.
          </div>
        </div>
        <div class='footer'>
          <p>© 2024 <a href='https://sangamvivah.in'>Sangam Vivah</a>. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
    ";
}