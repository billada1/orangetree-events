<?php
// Brevo key keep-alive, run from the WPX server (30 Nov 2026). Brevo only accepts API calls from the IP
// addresses on its allow list, so GitHub's runners can't call it directly; the weekly workflow calls this
// instead and WPX makes the read-only call. Brevo switches off keys unused for 90 days.
// Proof of the caller: a token only someone holding the same Brevo key can make, valid for today (UTC):
//   hex(HMAC-SHA256(key = BREVO_API_KEY, message = "ot-keepalive|YYYY-MM-DD")) in the X-Keepalive header.
// Answers only HTTP codes and list names, never contacts.
declare(strict_types=1);
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');
header('Content-Type: application/json');

function ot_config(): array {
  foreach ([dirname($_SERVER['DOCUMENT_ROOT']) . '/ot-config.php', $_SERVER['DOCUMENT_ROOT'] . '/_private/ot-config.php'] as $f) {
    if (is_file($f)) return (array)(require $f);
  }
  return [];
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') { header('Allow: POST'); http_response_code(405); exit; }
$cfg = ot_config();
$key = (string)($cfg['BREVO_API_KEY'] ?? '');
if ($key === '') { http_response_code(503); echo '{"ok":false,"error":"config"}'; exit; }

$given = (string)($_SERVER['HTTP_X_KEEPALIVE'] ?? '');
$ok = false;
foreach ([0, -86400] as $shift) { // today, or yesterday just after midnight UTC
  $want = hash_hmac('sha256', 'ot-keepalive|' . gmdate('Y-m-d', time() + $shift), $key);
  if ($given !== '' && hash_equals($want, $given)) $ok = true;
}
if (!$ok) { http_response_code(403); echo '{"ok":false}'; exit; }

$out = [];
$all = true;
foreach ([(int)($cfg['BREVO_LIST_EN'] ?? 0), (int)($cfg['BREVO_LIST_TR'] ?? 0)] as $id) {
  if ($id <= 0) continue;
  $ch = curl_init('https://api.brevo.com/v3/contacts/lists/' . $id);
  curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT => 15,
    CURLOPT_HTTPHEADER => ['api-key: ' . $key, 'accept: application/json'],
  ]);
  $res = (string)curl_exec($ch);
  $code = (int)curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
  curl_close($ch);
  $j = json_decode($res, true);
  $out[] = ['list' => $id, 'http' => $code, 'name' => is_array($j) ? (string)($j['name'] ?? ($j['message'] ?? '')) : ''];
  if ($code !== 200) $all = false;
}
if (!$out) $all = false;
http_response_code($all ? 200 : 502);
echo json_encode(['ok' => $all, 'lists' => $out]);
