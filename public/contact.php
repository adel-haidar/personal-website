<?php
// Emails a message from the idea form. Nothing is stored on the server.
header('Content-Type: application/json');

function reply(int $status, bool $ok): void {
    http_response_code($status);
    echo json_encode(['ok' => $ok]);
    exit;
}

function field(string $name, int $max): string {
    $value = $_POST[$name] ?? '';
    return is_string($value) ? substr(trim($value), 0, $max) : '';
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') reply(405, false);
if (field('website', 200) !== '') reply(200, true); // a bot took the bait

// Line breaks are removed from one-line fields so nobody can add mail headers.
$oneLine = fn(string $value): string => str_replace(["\r", "\n"], ' ', $value);
$name = $oneLine(field('name', 100));
$topic = $oneLine(field('topic', 50));
$email = field('email', 200);
$message = field('message', 16000);

if ($message === '') reply(400, false);
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) reply(400, false);

$to = 'info@adel-haidar.com';
$headers = ["From: Website <$to>", 'MIME-Version: 1.0', 'Content-Type: text/plain; charset=UTF-8'];
if ($email !== '') $headers[] = "Reply-To: $email";
$body = "Topic: $topic\nName: $name\nEmail: $email\n\n$message\n";

$sent = mail($to, 'Website idea', $body, implode("\r\n", $headers), "-f$to");
reply($sent ? 200 : 500, $sent);
