// Datos ficticios de la demo. No hay servidor ni base de datos:
// lo que registras se queda en esta pestaña y desaparece al cerrarla.
const DEMO_KEY = 'myvault_demo_clientes';

// Las IP 192.0.2.x están reservadas para documentación (RFC 5737).
const DEMO_DISPOSITIVOS = [
    { id: 104, empresa: 'Panadería Ejemplo', hostname: 'DEMO-TPV-01', ip: '192.0.2.24', sistema: 'Windows 10 Pro', estado: 'OFFLINE' },
    { id: 102, empresa: 'Asesoría Ficticia', hostname: 'DEMO-SRV-02', ip: '192.0.2.12', sistema: 'Windows Server 2019', estado: 'WARNING' },
    { id: 101, empresa: 'Asesoría Ficticia', hostname: 'DEMO-SRV-01', ip: '192.0.2.11', sistema: 'Windows Server 2022', estado: 'ONLINE' },
    { id: 103, empresa: 'Taller de Muestra', hostname: 'DEMO-PC-07', ip: '192.0.2.18', sistema: 'Windows 11 Pro', estado: 'ONLINE' },
    { id: 105, empresa: 'Clínica Inventada', hostname: 'DEMO-NAS-01', ip: '192.0.2.31', sistema: 'Debian 12', estado: 'ONLINE' },
];

function leerClientesDemo() {
    try {
        const clientes = JSON.parse(sessionStorage.getItem(DEMO_KEY));
        return Array.isArray(clientes) ? clientes : [];
    } catch {
        return [];
    }
}

function guardarClienteDemo(cliente) {
    sessionStorage.setItem(DEMO_KEY, JSON.stringify([...leerClientesDemo(), cliente]));
}

function borrarDemo() {
    sessionStorage.removeItem(DEMO_KEY);
}

// Un cliente recién dado de alta aparece sin equipo asignado.
function dispositivosDemo() {
    const nuevos = leerClientesDemo().map((cliente, i) => ({
        id: 200 + i, empresa: cliente.empresa, hostname: 'Sin asignar', ip: '', sistema: 'Sin asignar', estado: 'PENDIENTE',
    }));
    return [...nuevos.reverse(), ...DEMO_DISPOSITIVOS];
}
