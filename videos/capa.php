<?php
// Buscar apenas imagens do CDN de miniaturas, sem encaminhar dados do visitante.
header('X-Content-Type-Options: nosniff');
$id = $_GET['id'] ?? '';
if (!is_string($id) || !preg_match('/^[a-zA-Z0-9_-]{11}$/D', $id)) {
    http_response_code(400);
    exit;
}
$catalog = sys_get_temp_dir().'/aetv-'.hash('sha256', __DIR__).'.json';
$key = '"'.$id.'"';
if (!str_contains((string) @file_get_contents($catalog), $key)
    && !str_contains(file_get_contents(__DIR__.'/tv.js'), $key)) {
    http_response_code(404);
    exit;
}
$ch = curl_init('https://i.ytimg.com/vi/'.$id.'/hqdefault.jpg');
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_CONNECTTIMEOUT => 3,
    CURLOPT_TIMEOUT => 8,
    CURLOPT_MAXFILESIZE => 2000000
]);
$bytes = curl_exec($ch);
if (curl_getinfo($ch, CURLINFO_RESPONSE_CODE) !== 200 || !$bytes || !str_starts_with($bytes, "\xff\xd8\xff")) {
    header('Cache-Control: no-store');
    http_response_code(502);
    exit;
}
header('Content-Type: image/jpeg');
header('Cache-Control: public, max-age=86400, stale-while-revalidate=604800');
echo $bytes;
