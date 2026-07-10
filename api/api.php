<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
    //echo json_encode(["error" => "Options"]);
}

require_once "db.php";

$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$method = $_SERVER['REQUEST_METHOD'];

function getJsonBody() {
    return json_decode(file_get_contents("php://input"), true);
}

// -------- /api/signup1 --------
if ($path === '/api/signup1' && $method === 'POST') {
    $data = getJsonBody();
    $sql = "CALL crear_solicitud(?,?,?,?,?,?)";
    $stmt = $conn->prepare($sql);
    $stmt->execute([
        $data['nombre_asistente'] ?? null,
        $data['apellidos'] ?? null,
        $data['correo_electronico'] ?? null,
        $data['telefono'] ?? null,
        $data['institucion_origen'] ?? null,
        $data['comprobante_pago'] ?? null
    ]);
    echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
    exit;
}

// -------- /api/signupcode --------
if ($path === '/api/signupcode' && $method === 'POST') {
    $data = getJsonBody();
    $sql = "CALL codigo_a_id_asistente(?)";
    $stmt = $conn->prepare($sql);
    $stmt->execute([$data['codigo'] ?? null]);
    echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
    exit;
}

// -------- /api/workshops --------
if ($path === '/api/workshops' && $method === 'GET') {
    $sql = "SELECT * FROM talleres_cupo_disponible";
    $stmt = $conn->query($sql);
    echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
    exit;
}

// -------- /api/signup2 --------
if ($path === '/api/signup2' && $method === 'POST') {
    $data = getJsonBody();
    $sql = "CALL registrar_a_talleres(?,?,?)";
    $stmt = $conn->prepare($sql);
    $stmt->execute([
        $data['id_asistente'] ?? null,
        $data['id_taller_dia_1'] ?? null,
        $data['id_taller_dia_2'] ?? null
    ]);
    echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
    exit;
}

// -------- Ruta no encontrada --------
http_response_code(404);
echo json_encode(["error" => "Ruta no encontrada", $path, $method]);
?>
