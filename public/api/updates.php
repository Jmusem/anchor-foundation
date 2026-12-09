<?php
declare(strict_types=1);
date_default_timezone_set('Africa/Nairobi');

/*
 * Live updates for the Anchor Foundation website and app: events, match fixtures and results, merchandise.
 *   GET  /api/updates.php            public: the current content (JSON)
 *   POST /api/updates.php            the team's admin page: setup, login, save, upload
 * The saved content lives outside the website folder, so a new deploy never overwrites it.
 */

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method === 'GET' || $method === 'OPTIONS') {
    header('Access-Control-Allow-Origin: *'); // the Android app reads this from its own address
    header('Access-Control-Allow-Methods: GET, OPTIONS');
}
if ($method === 'OPTIONS') { http_response_code(204); exit; }

function fail(int $code, string $message): never
{
    http_response_code($code);
    echo json_encode(['error' => $message], JSON_UNESCAPED_UNICODE);
    exit;
}

/** Folder for the saved content: next to the website folder when possible, else a protected folder here. */
function store_dir(): string
{
    $forced = getenv('ANCHOR_DATA_DIR');
    if ($forced) { @mkdir($forced, 0700, true); return rtrim($forced, '/\\'); }
    $root = rtrim((string)($_SERVER['DOCUMENT_ROOT'] ?? ''), '/\\');
    $home = $root !== '' ? dirname($root) . '/anchor-data' : '';
    if ($home !== '') {
        if (!is_dir($home)) @mkdir($home, 0700, true);
        if (is_dir($home) && is_writable($home)) return $home;
    }
    $local = __DIR__ . '/data';
    if (!is_dir($local)) @mkdir($local, 0700, true);
    @file_put_contents($local . '/.htaccess', "Require all denied\nDeny from all\n");
    return $local;
}

function read_json(string $file): ?array
{
    if (!is_file($file)) return null;
    $data = json_decode((string)file_get_contents($file), true);
    return is_array($data) ? $data : null;
}

function write_json(string $file, array $data): void
{
    $tmp = $file . '.' . bin2hex(random_bytes(4)) . '.tmp';
    if (file_put_contents($tmp, json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES), LOCK_EX) === false) fail(500, 'Could not save. Please try again.');
    @chmod($tmp, 0600);
    if (!rename($tmp, $file)) { @unlink($tmp); fail(500, 'Could not save. Please try again.'); }
}

$dir = store_dir();
$authFile = $dir . '/auth.json';
$contentFile = $dir . '/updates.json';

/* ---------- public: read ---------- */
if ($method === 'GET') {
    if (isset($_GET['status'])) { echo json_encode(['configured' => is_file($authFile)]); exit; }
    $content = read_json($contentFile) ?? read_json(__DIR__ . '/seed.json') ?? ['events' => [], 'fixtures' => [], 'merch' => [], 'articles' => [], 'quotes' => []];
    echo json_encode($content, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}
if ($method !== 'POST') fail(405, 'Not allowed.');

/* ---------- people and sign-in ---------- */
function too_many_tries(string $dir, string $who): bool
{
    $key = ($_SERVER['REMOTE_ADDR'] ?? 'x') . '|' . strtolower($who);
    $all = read_json($dir . '/tries.json') ?? [];
    $recent = array_values(array_filter($all[$key] ?? [], fn($t) => $t > time() - 900));
    return count($recent) >= 6;
}
function note_failure(string $dir, string $who): void
{
    $key = ($_SERVER['REMOTE_ADDR'] ?? 'x') . '|' . strtolower($who);
    $all = read_json($dir . '/tries.json') ?? [];
    foreach ($all as $k => $list) { $all[$k] = array_values(array_filter($list, fn($t) => $t > time() - 900)); if (!$all[$k]) unset($all[$k]); }
    $all[$key][] = time();
    write_json($dir . '/tries.json', $all);
}
function make_token(array $auth, string $uid): string
{
    $exp = (string)(time() + 12 * 3600);
    return $uid . '.' . $exp . '.' . hash_hmac('sha256', "$uid.$exp", $auth['secret']);
}
/** The signed-in person, or stop. Removing a person from the team ends their sign-in at once. */
function current_user(array $auth): array
{
    $token = (string)($_SERVER['HTTP_X_ADMIN_TOKEN'] ?? '');
    if (!preg_match('/^([a-f0-9]{8})\.(\d{10})\.([a-f0-9]{64})$/', $token, $m)) fail(401, 'Please sign in again.');
    if ((int)$m[2] < time() || !hash_equals(hash_hmac('sha256', "$m[1].$m[2]", $auth['secret']), $m[3])) fail(401, 'Please sign in again.');
    foreach ($auth['users'] as $u) if ($u['id'] === $m[1]) return $u;
    fail(401, 'Please sign in again.');
}
function public_user(array $u): array
{
    return ['id' => $u['id'], 'name' => $u['name'], 'username' => $u['username'], 'email' => $u['email'] ?? '', 'role' => $u['role']];
}
function clean_email($v): string
{
    $v = strtolower(trim((string)$v));
    if ($v === '') return '';
    if (strlen($v) > 120 || !filter_var($v, FILTER_VALIDATE_EMAIL)) fail(422, 'That email address does not look right.');
    return $v;
}
function new_user(array $in, array $existing): array
{
    $name = text($in['name'] ?? '', 60);
    $username = strtolower(trim((string)($in['username'] ?? '')));
    $password = (string)($in['password'] ?? '');
    $role = ($in['role'] ?? '') === 'admin' ? 'admin' : 'editor';
    if ($name === '') fail(422, 'Please enter the person’s name.');
    if (!preg_match('/^[a-z0-9._-]{3,30}$/', $username)) fail(422, 'The username needs 3 to 30 letters or numbers (no spaces).');
    foreach ($existing as $u) if ($u['username'] === $username) fail(409, 'That username is already used.');
    if (strlen($password) < 8) fail(422, 'Use a password of at least 8 characters.');
    $email = clean_email($in['email'] ?? '');
    return ['id' => bin2hex(random_bytes(4)), 'name' => $name, 'username' => $username, 'email' => $email, 'role' => $role, 'hash' => password_hash($password, PASSWORD_DEFAULT), 'created' => date('c')];
}
function text($v, int $max): string
{
    $v = is_string($v) ? trim(preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F]/u', '', $v) ?? '') : '';
    return mb_substr($v, 0, $max);
}

$isUpload = isset($_FILES['image']);
$in = $isUpload ? $_POST : (json_decode((string)file_get_contents('php://input'), true) ?: []);
$action = $isUpload ? 'upload' : (string)($in['action'] ?? '');

if ($action === 'setup') {
    if (is_file($authFile)) fail(409, 'The team has already been set up. Use Sign in.');
    $config = is_file(__DIR__ . '/config.php') ? require __DIR__ . '/config.php' : [];
    $want = (string)($config['setup_hash'] ?? '');
    if (too_many_tries($dir, 'setup')) fail(429, 'Too many tries. Wait 15 minutes.');
    $code = strtoupper(trim((string)($in['code'] ?? '')));
    if ($want === '' || !hash_equals($want, hash('sha256', $code))) { note_failure($dir, 'setup'); fail(403, 'That setup code is not right.'); }
    $first = new_user(['name' => $in['name'] ?? '', 'username' => $in['username'] ?? '', 'email' => $in['email'] ?? '', 'password' => $in['password'] ?? '', 'role' => 'admin'], []);
    $auth = ['secret' => bin2hex(random_bytes(32)), 'users' => [$first]];
    write_json($authFile, $auth);
    echo json_encode(['token' => make_token($auth, $first['id']), 'user' => public_user($first)]);
    exit;
}

$auth = read_json($authFile);

if ($action === 'login') {
    if (!$auth) fail(409, 'The team has not been set up yet.');
    $username = strtolower(trim((string)($in['username'] ?? '')));
    if (too_many_tries($dir, $username)) fail(429, 'Too many tries. Wait 15 minutes.');
    $found = null;
    foreach ($auth['users'] as $u) if ($u['username'] === $username) $found = $u;
    // Signing in with the email address on the account works too.
    if (!$found && $username !== '' && str_contains($username, '@')) foreach ($auth['users'] as $u) if (strtolower((string)($u['email'] ?? '')) === $username) $found = $u;
    // Always check a hash, so a wrong username takes as long as a wrong password.
    $ok = password_verify((string)($in['password'] ?? ''), $found['hash'] ?? '$2y$10$abcdefghijklmnopqrstuuVd1YfzYQ8e4RkCz0v6j6J1Zk8o5v5uK');
    if (!$found || !$ok) { note_failure($dir, $username); fail(403, 'Wrong username or password.'); }
    echo json_encode(['token' => make_token($auth, $found['id']), 'user' => public_user($found)]);
    exit;
}

if (!$auth) fail(401, 'Please sign in again.');
$me = current_user($auth);
$isAdmin = $me['role'] === 'admin';
function save_auth(string $file, array $auth): void { write_json($file, $auth); }
function admin_count(array $users): int { return count(array_filter($users, fn($u) => $u['role'] === 'admin')); }

if ($action === 'me') { echo json_encode(['user' => public_user($me)]); exit; }

if ($action === 'password') {
    if (!password_verify((string)($in['current'] ?? ''), $me['hash'])) fail(403, 'Your current password is not right.');
    $new = (string)($in['password'] ?? '');
    if (strlen($new) < 8) fail(422, 'Use a password of at least 8 characters.');
    foreach ($auth['users'] as &$u) if ($u['id'] === $me['id']) $u['hash'] = password_hash($new, PASSWORD_DEFAULT);
    unset($u);
    save_auth($authFile, $auth);
    echo json_encode(['ok' => true]); exit;
}

if (str_starts_with($action, 'user_')) {
    if (!$isAdmin) fail(403, 'Only an admin can manage people.');
    if ($action === 'user_list') { echo json_encode(['users' => array_map('public_user', $auth['users'])]); exit; }
    if ($action === 'user_add') {
        $auth['users'][] = new_user($in, $auth['users']);
        save_auth($authFile, $auth);
        echo json_encode(['users' => array_map('public_user', $auth['users'])]); exit;
    }
    $id = (string)($in['id'] ?? '');
    $idx = null;
    foreach ($auth['users'] as $i => $u) if ($u['id'] === $id) $idx = $i;
    if ($idx === null) fail(404, 'That person was not found.');
    if ($action === 'user_update') {
        $role = ($in['role'] ?? $auth['users'][$idx]['role']) === 'admin' ? 'admin' : 'editor';
        if ($auth['users'][$idx]['role'] === 'admin' && $role !== 'admin' && admin_count($auth['users']) < 2) fail(422, 'There must always be at least one admin.');
        $auth['users'][$idx]['role'] = $role;
        if (isset($in['name']) && text($in['name'], 60) !== '') $auth['users'][$idx]['name'] = text($in['name'], 60);
        if (isset($in['email'])) $auth['users'][$idx]['email'] = clean_email($in['email']);
        if (($in['password'] ?? '') !== '') {
            if (strlen((string)$in['password']) < 8) fail(422, 'Use a password of at least 8 characters.');
            $auth['users'][$idx]['hash'] = password_hash((string)$in['password'], PASSWORD_DEFAULT);
        }
    } elseif ($action === 'user_delete') {
        if ($id === $me['id']) fail(422, 'You cannot remove yourself.');
        array_splice($auth['users'], $idx, 1);
    } else fail(400, 'Unknown request.');
    save_auth($authFile, $auth);
    echo json_encode(['users' => array_map('public_user', $auth['users'])]); exit;
}

/* ---------- pictures ---------- */
if ($action === 'upload') {
    $f = $_FILES['image'];
    if (($f['error'] ?? 1) !== UPLOAD_ERR_OK) fail(422, 'The picture did not upload. Try a smaller one.');
    if ($f['size'] > 8 * 1024 * 1024) fail(422, 'The picture is too big (limit 8 MB).');
    $info = @getimagesize($f['tmp_name']);
    $types = [IMAGETYPE_JPEG => 'jpg', IMAGETYPE_PNG => 'png', IMAGETYPE_WEBP => 'webp'];
    if (!$info || !isset($types[$info[2]])) fail(422, 'Please choose a JPG, PNG or WEBP picture.');
    $root = rtrim((string)($_SERVER['DOCUMENT_ROOT'] ?? ''), '/\\');
    $folder = ($root !== '' ? $root : dirname(__DIR__)) . '/uploads';
    if (!is_dir($folder) && !@mkdir($folder, 0755, true)) fail(500, 'Could not create the pictures folder.');
    file_put_contents($folder . '/.htaccess', "Options -Indexes -ExecCGI\nRemoveHandler .php .phtml .phar\n<FilesMatch \"(?i)\\.(php|phtml|phar|cgi|pl|py|sh)$\">\n  Require all denied\n</FilesMatch>\n");
    $name = bin2hex(random_bytes(8));
    $ext = $types[$info[2]];
    $made = false;
    // Re-draw the picture (smaller, and anything hidden inside it is dropped) when the server can.
    if (function_exists('imagecreatefromstring') && ($src = @imagecreatefromstring((string)file_get_contents($f['tmp_name'])))) {
        $w = imagesx($src); $h = imagesy($src);
        $scale = min(1, 1600 / max($w, $h));
        $dst = imagecreatetruecolor((int)round($w * $scale), (int)round($h * $scale));
        imagealphablending($dst, false); imagesavealpha($dst, true);
        imagecopyresampled($dst, $src, 0, 0, 0, 0, imagesx($dst), imagesy($dst), $w, $h);
        if (function_exists('imagewebp')) { $ext = 'webp'; $made = imagewebp($dst, "$folder/$name.$ext", 82); }
        else { $ext = 'jpg'; $made = imagejpeg($dst, "$folder/$name.$ext", 84); }
    }
    if (!$made && !move_uploaded_file($f['tmp_name'], "$folder/$name.$ext")) {
        if (!@copy($f['tmp_name'], "$folder/$name.$ext")) fail(500, 'Could not store the picture.');
    }
    echo json_encode(['url' => "/uploads/$name.$ext"]);
    exit;
}

/* ---------- save ---------- */
function when($v): ?string
{
    if (!is_string($v) || !preg_match('/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?(\+03:00)?$/', $v)) return null;
    $v = strlen($v) === 16 ? $v . ':00' : $v;
    $v = str_ends_with($v, '+03:00') ? $v : $v . '+03:00';
    return strtotime($v) === false ? null : $v;
}
function picture($v): string
{
    return is_string($v) && preg_match('#^/(events|uploads)/[A-Za-z0-9._-]{1,80}\.(webp|jpe?g|png)$#', $v) ? $v : '';
}
function ident($v, string $prefix): string
{
    return is_string($v) && preg_match('/^[a-z0-9-]{1,40}$/', $v) ? $v : $prefix . '-' . bin2hex(random_bytes(4));
}
function score($v): ?int
{
    return is_numeric($v) && (int)$v >= 0 && (int)$v <= 99 ? (int)$v : null;
}

if ($action === 'save') {
    $events = []; $fixtures = []; $merch = [];
    $current = read_json($contentFile) ?? read_json(__DIR__ . '/seed.json') ?? [];
    // A request that leaves a list out keeps what is saved; it never wipes it.
    foreach (['events', 'fixtures', 'merch', 'articles', 'quotes'] as $k) if (!array_key_exists($k, $in)) $in[$k] = $current[$k] ?? [];
    $articles = []; $quotes = [];
    $day = fn($v) => is_string($v) && preg_match('/^\d{4}-\d{2}-\d{2}$/', $v) ? $v : null;
    foreach (array_slice((array)($in['quotes'] ?? []), 0, 800) as $q) {
        $d = $day($q['date'] ?? null); $t = text($q['text'] ?? '', 400);
        if (!$d || $t === '') fail(422, 'Every daily quote needs a date and the words.');
        $quotes[] = ['id' => ident($q['id'] ?? null, 'quote'), 'date' => $d, 'text' => $t, 'author' => text($q['author'] ?? '', 60)];
    }
    foreach (array_slice((array)($in['articles'] ?? []), 0, 400) as $a) {
        $d = $day($a['date'] ?? null); $t = text($a['title'] ?? '', 140);
        if (!$d || $t === '') fail(422, 'Every article needs a title and a date.');
        $articles[] = ['id' => ident($a['id'] ?? null, 'article'), 'date' => $d, 'title' => $t, 'author' => text($a['author'] ?? '', 60),
            'body' => mb_substr(trim((string)($a['body'] ?? '')), 0, 8000), 'image' => picture($a['image'] ?? '')];
    }
    foreach (array_slice((array)($in['events'] ?? []), 0, 100) as $e) {
        $start = when($e['start'] ?? null);
        $title = text($e['title'] ?? '', 120);
        if (!$start || $title === '') fail(422, 'Every event needs a name and a date.');
        $end = when($e['end'] ?? null) ?? $start;
        if (strtotime($end) < strtotime($start)) $end = $start;
        $events[] = ['id' => ident($e['id'] ?? null, 'event'), 'title' => $title, 'start' => $start, 'end' => $end, 'venue' => text($e['venue'] ?? '', 120),
            'time' => text($e['time'] ?? '', 60), 'description' => text($e['description'] ?? '', 600), 'poster' => picture($e['poster'] ?? ''), 'allDay' => !empty($e['allDay'])];
    }
    foreach (array_slice((array)($in['fixtures'] ?? []), 0, 300) as $x) {
        $start = when($x['start'] ?? null);
        $home = text($x['home'] ?? '', 60); $away = text($x['away'] ?? '', 60);
        if (!$start || $home === '' || $away === '') fail(422, 'Every match needs both teams and a date.');
        $status = in_array($x['status'] ?? '', ['upcoming', 'played', 'postponed'], true) ? $x['status'] : 'upcoming';
        $hs = score($x['homeScore'] ?? null); $as = score($x['awayScore'] ?? null);
        if ($status === 'played' && ($hs === null || $as === null)) fail(422, "Enter both scores for $home vs $away.");
        if ($status !== 'played') { $hs = null; $as = null; }
        $fixtures[] = ['id' => ident($x['id'] ?? null, 'match'), 'competition' => text($x['competition'] ?? '', 80), 'start' => $start, 'home' => $home, 'away' => $away,
            'venue' => text($x['venue'] ?? '', 80), 'status' => $status, 'homeScore' => $hs, 'awayScore' => $as];
    }
    foreach (array_slice((array)($in['merch'] ?? []), 0, 100) as $m) {
        $name = text($m['name'] ?? '', 80);
        if ($name === '') fail(422, 'Every merchandise item needs a name.');
        $merch[] = ['id' => ident($m['id'] ?? null, 'item'), 'name' => $name, 'price' => text($m['price'] ?? '', 30), 'description' => text($m['description'] ?? '', 300),
            'photo' => picture($m['photo'] ?? ''), 'available' => !isset($m['available']) || !empty($m['available'])];
    }
    $state = ['updated' => date('c'), 'events' => $events, 'fixtures' => $fixtures, 'merch' => $merch, 'articles' => $articles, 'quotes' => $quotes];
    write_json($contentFile, $state);
    echo json_encode($state, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

fail(400, 'Unknown request.');
