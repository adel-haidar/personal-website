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
    if (!is_string($value)) return '';
    // Cut by characters where possible, so an Arabic or French name is not split mid-letter.
    return function_exists('mb_substr') ? mb_substr(trim($value), 0, $max, 'UTF-8') : substr(trim($value), 0, $max);
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') reply(405, false);
// Browsers say where a form was sent from; other sites may not use this one.
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$host = $_SERVER['HTTP_HOST'] ?? '';
if ($origin !== '' && !in_array($origin, ["https://$host", "http://$host"], true)) reply(403, false);
if (field('website', 200) !== '') reply(200, true); // a bot took the bait

// Line breaks are removed from one-line fields so nobody can add mail headers.
$oneLine = fn(string $value): string => str_replace(["\r", "\n"], ' ', $value);
$name = $oneLine(field('name', 100));
$topic = $oneLine(field('topic', 50));
$email = field('email', 200);
$message = field('message', 16000);

if ($message === '') reply(400, false);
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) reply(400, false);

// At most 20 messages an hour in total, so a script cannot use up the mailbox. No addresses are kept.
function throttled(string $file): bool {
    $handle = @fopen($file, 'c+');
    if (!$handle) return false; // never lose real messages because the counter is unavailable
    flock($handle, LOCK_EX);
    $recent = array_filter(explode("\n", (string) stream_get_contents($handle)), fn($time) => (int) $time > time() - 3600);
    $full = count($recent) >= 20;
    if (!$full) $recent[] = (string) time();
    ftruncate($handle, 0);
    rewind($handle);
    fwrite($handle, implode("\n", $recent));
    fclose($handle);
    return $full;
}
if (throttled(sys_get_temp_dir() . '/idea-form-' . md5(__DIR__))) reply(429, false);

$to = 'info@adel-haidar.com';
$headers = ["From: Website <$to>", 'MIME-Version: 1.0', 'Content-Type: text/plain; charset=UTF-8', 'Content-Transfer-Encoding: base64'];
if ($email !== '') $headers[] = "Reply-To: $email";
$body = "Topic: $topic\nName: $name\nEmail: $email\n\n$message\n";

// Encoded in short lines: mail servers reject or break lines over 998 bytes.
$sent = mail($to, 'Website idea', chunk_split(base64_encode($body)), implode("\r\n", $headers), "-f$to");
reply($sent ? 200 : 500, $sent);
