<?php
// Mailing-list sign-up for WPX hosting → Brevo (double opt-in). Mirrors api/subscribe.js (used on the Vercel preview).
// Secrets come from ot-config.php, written by the deploy workflow (see ot_config()):
//   <?php return ['BREVO_API_KEY' => '...', 'BREVO_LIST_EN' => 3, 'BREVO_LIST_TR' => 4, 'BREVO_DOI_TEMPLATE_ID' => 0];
declare(strict_types=1);
// Server config: prefer one level above the web root; WPX's SFTP user can only write inside it,
// so the deploy puts it in /_private/, which _private/.htaccess denies to the web.
function ot_config(): array {
  foreach ([dirname($_SERVER['DOCUMENT_ROOT']) . '/ot-config.php', $_SERVER['DOCUMENT_ROOT'] . '/_private/ot-config.php'] as $f) {
    if (is_file($f)) return (array)(require $f);
  }
  return [];
}
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') { header('Allow: POST'); http_response_code(405); exit; }

// Browsers send Origin with every form POST; scripts that fire sign-ups at this URL often don't.
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (!preg_match('#^https://((www|new)\.)?orangetree\.events$#', $origin)) { http_response_code(403); exit; }
if ((int)($_SERVER['CONTENT_LENGTH'] ?? 0) > 4096) { http_response_code(413); exit; }
date_default_timezone_set('Australia/Sydney');

$lang = (($_POST['lang'] ?? '') === 'tr') ? 'tr' : 'en';
$back = $lang === 'tr' ? '/tr/thanks/' : '/thanks/';
$go = function (string $to): void { header('Location: ' . $to, true, 303); exit; };

if (!empty($_POST['website'])) $go($back); // honeypot
// The page sets t (ms) when it is ready; no t, or a post within 1.5 s of loading, is a script.
$t = (string)($_POST['t'] ?? '');
$age = ctype_digit($t) ? microtime(true) * 1000 - (float)$t : -1e12;
if (abs($age) > 864e5 || ($age >= 0 && $age < 1500)) $go($back);
$email = strtolower(trim((string)($_POST['email'] ?? '')));
if (strlen($email) > 254 || !filter_var($email, FILTER_VALIDATE_EMAIL)) $go($back . '?error=email');

// Limits, so the form can't be used to send confirmation emails to strangers (list bombing):
// one confirmation per address a day, 3 sign-ups per IP an hour, 100 confirmations a day in all.
// Counters are hashed (no addresses or IPs stored) in the deny-all _private folder, prefixed rl-.
$store = $_SERVER['DOCUMENT_ROOT'] . '/_private';
if (!is_dir($store)) @mkdir($store, 0700, true);
$bump = function (string $key, int $max) use ($store): bool {
  $f = $store . '/rl-' . hash('sha256', $key); $n = (int)@file_get_contents($f);
  if ($n >= $max) return false; @file_put_contents($f, (string)($n + 1), LOCK_EX); return true;
};
$ip = (string)($_SERVER['REMOTE_ADDR'] ?? '');
if (!$bump('sub-ip|' . $ip . '|' . date('YmdH'), 3)) $go($back . '?error=busy');
if (!$bump('sub-em|' . $email . '|' . date('Ymd'), 1)) $go($back); // already sent today: say thanks, send nothing
if (!$bump('sub-day|' . date('Ymd'), 100)) { error_log('subscribe: daily cap reached'); $go($back . '?error=busy'); }
// Old counters: remove files older than two days now and then.
if (mt_rand(1, 50) === 1) foreach (glob($store . '/rl-*') ?: [] as $f) if (@filemtime($f) < time() - 172800) @unlink($f);

$cfg = ot_config();
$key = (string)($cfg['BREVO_API_KEY'] ?? '');
if ($key === '') { error_log('subscribe: missing Brevo config'); $go($back . '?error=server'); }

// Language is carried by the list itself (EN or TR), so no custom Brevo attributes are needed.
$attributes = new stdClass();
$listId = (int)($lang === 'tr' ? ($cfg['BREVO_LIST_TR'] ?? 0) : ($cfg['BREVO_LIST_EN'] ?? 0));
// Brevo template #3 "Mailing list double opt-in (EN+TR)" (tagged optin). Config can override it; 0 there means use #3.
$doi = (int)($cfg['BREVO_DOI_TEMPLATE_ID'] ?? 0) ?: 3;
$host = $_SERVER['HTTP_HOST'] ?? 'orangetree.events';

if ($doi) {
  $url = 'https://api.brevo.com/v3/contacts/doubleOptinConfirmation';
  $body = ['email' => $email, 'attributes' => $attributes, 'includeListIds' => [$listId], 'templateId' => $doi, 'redirectionUrl' => 'https://' . $host . $back . '?confirmed=1'];
} else {
  $url = 'https://api.brevo.com/v3/contacts';
  $body = ['email' => $email, 'attributes' => $attributes, 'listIds' => [$listId], 'updateEnabled' => true];
}
$ch = curl_init($url);
curl_setopt_array($ch, [
  CURLOPT_POST => true,
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_TIMEOUT => 8,
  CURLOPT_HTTPHEADER => ['api-key: ' . $key, 'content-type: application/json', 'accept: application/json'],
  CURLOPT_POSTFIELDS => json_encode($body),
]);
$res = (string)curl_exec($ch);
$status = (int)curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
curl_close($ch);
$code = (string)(json_decode($res, true)['code'] ?? '');
if ($status >= 300 && $code !== 'duplicate_parameter') { error_log('subscribe: brevo ' . $status . ' ' . $code); $go($back . '?error=server'); } // duplicate = already on the list
$go($back);
