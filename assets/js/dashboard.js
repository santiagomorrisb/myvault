document.addEventListener('DOMContentLoaded', () => {
    cargarDatos();
    setInterval(cargarDatos, 10000); // Refresco automático
});

function cargarDatos() {
    // Apuntamos a la carpeta API
    fetch('api/dashboard.php')
        .then(res => res.json())
        .then(data => {
            const tbody = document.getElementById('dashboard-data');
            const timeDisplay = document.getElementById('last-update');
            
            // Actualizar hora
            const now = new Date();
            timeDisplay.innerHTML = `<i class="fas fa-sync-alt me-1"></i> Sincronizado: ${now.toLocaleTimeString()}`;

            if (data.error) {
                tbody.innerHTML = `<tr><td colspan="6" class="text-center text-danger">${data.error}</td></tr>`;
                return;
            }

            if (data.length === 0) {
                tbody.innerHTML = `<tr><td colspan="6" class="text-center text-muted">Sin activos registrados.</td></tr>`;
                return;
            }

            tbody.innerHTML = '';
            data.forEach(row => {
                // Lógica visual de estado
                let badgeColor = 'bg-secondary';
                let icon = 'fa-question';

                if(row.estado === 'ONLINE') { badgeColor = 'bg-success bg-opacity-25 text-success border border-success'; icon = 'fa-check-circle'; }
                if(row.estado === 'OFFLINE') { badgeColor = 'bg-danger bg-opacity-25 text-danger border border-danger'; icon = 'fa-times-circle'; }
                if(row.estado === 'WARNING') { badgeColor = 'bg-warning bg-opacity-25 text-warning border border-warning'; icon = 'fa-exclamation-triangle'; }

                const tr = `
                    <tr>
                        <td class="font-monospace text-muted">#${row.id_disp}</td>
                        <td class="fw-bold text-white">${row.empresa}</td>
                        <td class="text-info">${row.hostname}</td>
                        <td class="font-monospace text-muted">${row.ip_vpn || 'N/A'}</td>
                        <td><i class="fab fa-windows me-2 text-muted"></i>${row.so_version}</td>
                        <td>
                            <span class="badge ${badgeColor} p-2">
                                <i class="fas ${icon} me-1"></i> ${row.estado}
                            </span>
                        </td>
                    </tr>
                `;
                tbody.innerHTML += tr;
            });
        })
        .catch(err => console.error("Error API:", err));
}