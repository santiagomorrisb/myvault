<?php
// Indicamos que vamos a devolver datos JSON, no HTML
header('Content-Type: application/json');

// Credenciales
$servername = "localhost";
$username = "admin";
$password = "admin123";
$dbname = "myvault_inventory";

// Conexión
$conn = new mysqli($servername, $username, $password, $dbname);

// Verificar conexión y devolver error JSON si falla
if ($conn->connect_error) {
    echo json_encode(["error" => "Error de conexión: " . $conn->connect_error]);
    exit();
}

// Consulta SQL
$sql = "SELECT d.id_disp, c.empresa, d.hostname, d.ip_vpn, d.so_version, c.plan, d.estado 
        FROM dispositivos d 
        JOIN clientes c ON d.id_cliente = c.id_cliente
        ORDER BY 
            CASE d.estado 
                WHEN 'OFFLINE' THEN 1 
                WHEN 'WARNING' THEN 2 
                WHEN 'UNKNOWN' THEN 3 
                ELSE 4 
            END ASC";

$result = $conn->query($sql);

$dispositivos = [];

if ($result->num_rows > 0) {
    while($row = $result->fetch_assoc()) {
        $dispositivos[] = $row;
    }
}

// Devolver los datos en formato JSON y cerrar
echo json_encode($dispositivos);
$conn->close();
?>
