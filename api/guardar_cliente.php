<?php
// Indicamos que la respuesta será JSON
header('Content-Type: application/json');

// --- 1. CONFIGURACIÓN ---
$servername = "localhost";
$username = "admin";
$password = "admin123";
$dbname = "myvault_inventory";

// Array de respuesta por defecto
$response = ["status" => "error", "message" => "Error desconocido"];

// --- 2. VALIDACIÓN DEL MÉTODO ---
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    echo json_encode(["status" => "error", "message" => "Método no permitido. Usa POST."]);
    exit();
}

// --- 3. CONEXIÓN ---
$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    echo json_encode(["status" => "error", "message" => "Error de conexión DB: " . $conn->connect_error]);
    exit();
}

// --- 4. PROCESAR DATOS ---
// Usamos el operador null coalescing (??) para evitar warnings si falta algún dato
$empresa = $_POST['empresa'] ?? '';
$cif = $_POST['cif'] ?? '';
$plan = $_POST['plan'] ?? 'Essentials';

if (empty($empresa)) {
    echo json_encode(["status" => "error", "message" => "El nombre de la empresa es obligatorio."]);
    $conn->close();
    exit();
}

// --- 5. INSERTAR EN BBDD ---
$sql = "INSERT INTO clientes (empresa, cif, plan) VALUES (?, ?, ?)";

if ($stmt = $conn->prepare($sql)) {
    $stmt->bind_param("sss", $empresa, $cif, $plan);
    
    if ($stmt->execute()) {
        $response = [
            "status" => "success", 
            "message" => "Cliente <strong>" . htmlspecialchars($empresa) . "</strong> registrado correctamente."
        ];
    } else {
        // Error común: CIF duplicado
        $response = [
            "status" => "error", 
            "message" => "No se pudo guardar. Posiblemente el CIF ya existe.<br>Detalle: " . $stmt->error
        ];
    }
    $stmt->close();
} else {
    $response = ["status" => "error", "message" => "Error en la consulta SQL: " . $conn->error];
}

$conn->close();

// Devolver respuesta JSON
echo json_encode($response);
?>
