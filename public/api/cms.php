<?php
require_once __DIR__ . '/config.php';

header('Content-Type: application/json; charset=UTF-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// Função auxiliar para validar token simples HMAC
function validateToken($token) {
    if (!$token) return false;
    $parts = explode('.', $token);
    if (count($parts) !== 2) return false;
    $payload = $parts[0];
    $sig = $parts[1];
    $expectedSig = hash_hmac('sha256', $payload, CMS_SECRET_KEY);
    if (!hash_equals($expectedSig, $sig)) return false;
    
    $data = json_decode(base64_decode($payload), true);
    if (!$data || !isset($data['exp']) || $data['exp'] < time()) return false;
    return true;
}

function generateToken($user) {
    $payload = base64_encode(json_encode([
        'user' => $user,
        'exp' => time() + (86400 * 7) // 7 dias de validade
    ]));
    $sig = hash_hmac('sha256', $payload, CMS_SECRET_KEY);
    return $payload . '.' . $sig;
}

function getBearerToken() {
    $headers = null;
    if (isset($_SERVER['Authorization'])) {
        $headers = trim($_SERVER['Authorization']);
    } else if (isset($_SERVER['HTTP_AUTHORIZATION'])) {
        $headers = trim($_SERVER['HTTP_AUTHORIZATION']);
    } else if (function_exists('apache_request_headers')) {
        $reqHeaders = apache_request_headers();
        $headers = isset($reqHeaders['Authorization']) ? trim($reqHeaders['Authorization']) : null;
    }
    
    if (!empty($headers)) {
        if (preg_match('/Bearer\s(\S+)/', $headers, $matches)) {
            return $matches[1];
        }
    }
    return null;
}

$action = isset($_GET['action']) ? $_GET['action'] : '';

switch ($action) {
    case 'login':
        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            http_response_code(405);
            echo json_encode(['success' => false, 'message' => 'Método não permitido']);
            exit;
        }

        $input = json_decode(file_get_contents('php://input'), true);
        $user = isset($input['username']) ? trim($input['username']) : '';
        $pass = isset($input['password']) ? trim($input['password']) : '';

        // Validação (aceita CMS_USER ou 'admin')
        if (($user === CMS_USER || $user === 'admin') && password_verify($pass, CMS_PASSWORD_HASH)) {
            $token = generateToken($user);
            echo json_encode([
                'success' => true,
                'message' => 'Login efectuado com sucesso',
                'token' => $token,
                'user' => $user
            ]);
        } else {
            http_response_code(401);
            echo json_encode(['success' => false, 'message' => 'Utilizador ou palavra-passe incorretos']);
        }
        break;

    case 'get_content':
        header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
        if (!file_exists(DATA_FILE)) {
            http_response_code(404);
            echo json_encode(['success' => false, 'message' => 'Ficheiro de dados não encontrado']);
            exit;
        }
        $content = file_get_contents(DATA_FILE);
        echo $content;
        break;

    case 'save_content':
        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            http_response_code(405);
            echo json_encode(['success' => false, 'message' => 'Método não permitido']);
            exit;
        }

        $token = getBearerToken();
        if (!validateToken($token)) {
            http_response_code(401);
            echo json_encode(['success' => false, 'message' => 'Sessão expirada ou não autorizada']);
            exit;
        }

        $inputJSON = file_get_contents('php://input');
        $decoded = json_decode($inputJSON, true);

        if (!$decoded || !is_array($decoded)) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Conteúdo JSON inválido']);
            exit;
        }

        // Criar backup do ficheiro atual antes de sobrescrever
        if (file_exists(DATA_FILE)) {
            copy(DATA_FILE, DATA_BACKUP_FILE);
        }

        // Assegurar directório
        $dataDir = dirname(DATA_FILE);
        if (!is_dir($dataDir)) {
            mkdir($dataDir, 0755, true);
        }

        $saved = file_put_contents(DATA_FILE, json_encode($decoded, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES));

        if ($saved !== false) {
            echo json_encode(['success' => true, 'message' => 'Conteúdo guardado com sucesso']);
        } else {
            http_response_code(500);
            echo json_encode(['success' => false, 'message' => 'Erro ao escrever no ficheiro de dados']);
        }
        break;

    case 'upload_image':
        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            http_response_code(405);
            echo json_encode(['success' => false, 'message' => 'Método não permitido']);
            exit;
        }

        $token = getBearerToken();
        if (!validateToken($token)) {
            http_response_code(401);
            echo json_encode(['success' => false, 'message' => 'Sessão expirada ou não autorizada']);
            exit;
        }

        if (!isset($_FILES['image']) || $_FILES['image']['error'] !== UPLOAD_ERR_OK) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Nenhum ficheiro válido enviado']);
            exit;
        }

        $file = $_FILES['image'];
        $allowedExts = ['jpg', 'jpeg', 'png', 'webp', 'svg'];
        $ext = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));

        if (!in_array($ext, $allowedExts)) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Formato não suportado. Use JPG, PNG, WEBP ou SVG.']);
            exit;
        }

        // Limite de 8MB
        if ($file['size'] > 8 * 1024 * 1024) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Tamanho máximo excedido (máx. 8MB)']);
            exit;
        }

        if (!is_dir(UPLOADS_DIR)) {
            mkdir(UPLOADS_DIR, 0755, true);
        }

        $cleanName = preg_replace('/[^a-zA-Z0-9_-]/', '-', pathinfo($file['name'], PATHINFO_FILENAME));
        $newFileName = $cleanName . '-' . time() . '.' . $ext;
        $destination = UPLOADS_DIR . $newFileName;

        if (move_uploaded_file($file['tmp_name'], $destination)) {
            echo json_encode([
                'success' => true,
                'message' => 'Imagem carregada com sucesso',
                'url' => '/uploads/' . $newFileName
            ]);
        } else {
            http_response_code(500);
            echo json_encode(['success' => false, 'message' => 'Erro ao guardar ficheiro']);
        }
        break;

    case 'list_media':
        $allowedExts = ['jpg', 'jpeg', 'png', 'webp', 'svg', 'gif'];
        $items = [];

        if (is_dir(UPLOADS_DIR)) {
            foreach (scandir(UPLOADS_DIR) as $f) {
                $full = UPLOADS_DIR . $f;
                $ext = strtolower(pathinfo($f, PATHINFO_EXTENSION));
                if (is_file($full) && in_array($ext, $allowedExts)) {
                    $items[] = [
                        'url' => '/uploads/' . $f,
                        'name' => $f,
                        'folder' => 'uploads',
                        'size' => filesize($full)
                    ];
                }
            }
        }

        $lecasuDir = __DIR__ . '/../lecasu/';
        if (is_dir($lecasuDir)) {
            foreach (scandir($lecasuDir) as $f) {
                $full = $lecasuDir . $f;
                $ext = strtolower(pathinfo($f, PATHINFO_EXTENSION));
                if (is_file($full) && in_array($ext, $allowedExts)) {
                    $items[] = [
                        'url' => '/lecasu/' . $f,
                        'name' => $f,
                        'folder' => 'lecasu',
                        'size' => filesize($full)
                    ];
                }
            }
        }

        echo json_encode(['success' => true, 'items' => $items]);
        break;

    case 'delete_media':
        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            http_response_code(405);
            echo json_encode(['success' => false, 'message' => 'Método não permitido']);
            exit;
        }

        $token = getBearerToken();
        if (!validateToken($token)) {
            http_response_code(401);
            echo json_encode(['success' => false, 'message' => 'Sessão expirada ou não autorizada']);
            exit;
        }

        $input = json_decode(file_get_contents('php://input'), true);
        $url = isset($input['url']) ? $input['url'] : '';
        if (strpos($url, '/uploads/') === 0) {
            $target = UPLOADS_DIR . basename($url);
            if (file_exists($target) && is_file($target)) {
                unlink($target);
                echo json_encode(['success' => true]);
                exit;
            }
        }
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Ficheiro não encontrado ou não removível']);
        break;

    default:
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Acção não especificada']);
        break;
}
