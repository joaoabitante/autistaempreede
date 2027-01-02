<?php
// O visitante consulta apenas este domínio. Nunca repassar cabeçalhos do navegador.
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: public, max-age=60');
$cache = sys_get_temp_dir().'/aetv-'.hash('sha256', __DIR__).'.json';
function validFeed($raw) {
    if (!$raw || strlen($raw)>2000000) return false;
    $v=json_decode($raw,true);
    if (!isset($v['checked'],$v['recent']) || !is_array($v['recent'])) return false;
    $entries=$v['full'] ?? $v['recent'];
    if (!$entries || !is_array($entries)) return false;
    foreach (array_merge($entries,$v['recent']) as $item) {
        if (!is_array($item) || !isset($item[0],$item[1]) || !is_string($item[0]) ||
            !preg_match('/^[a-zA-Z0-9_-]{11}$/D',$item[0]) || !is_string($item[1])) return false;
    }
    return true;
}
$old = @file_get_contents($cache);
if (validFeed($old) && filemtime($cache)>time()-3600) { echo $old; exit; }
if (function_exists('curl_init')) {
    $ch=curl_init('https://autistaempreende.vercel.app/api/videos');
    curl_setopt_array($ch,[CURLOPT_RETURNTRANSFER=>true,CURLOPT_TIMEOUT=>14,CURLOPT_CONNECTTIMEOUT=>4]);
    $raw=curl_exec($ch);
    if (curl_getinfo($ch,CURLINFO_RESPONSE_CODE)===200 && validFeed($raw)) {
        $data=json_decode($raw,true);
        if (!$data['full'] && validFeed($old)) {
            $data['full']=json_decode($old,true)['full'] ?? null;
            $data['partial']=true;
            $raw=json_encode($data);
        }
        $tmp=@tempnam(sys_get_temp_dir(),'aetv');
        if ($tmp && @file_put_contents($tmp,$raw)!==false) @rename($tmp,$cache);
        echo $raw;
        exit;
    }
}
if (validFeed($old)) {echo $old;exit;}
http_response_code(503);
header('Cache-Control: no-store');
echo '{"error":"Acervo indisponível"}';
