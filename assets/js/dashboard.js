const ESTADOS = {
    ONLINE: { icono: 'fa-check-circle', clases: 'bg-green-50 text-green-700 border-green-200' },
    WARNING: { icono: 'fa-exclamation-triangle', clases: 'bg-amber-50 text-amber-800 border-amber-200' },
    OFFLINE: { icono: 'fa-times-circle', clases: 'bg-red-50 text-red-700 border-red-200' },
    PENDIENTE: { icono: 'fa-clock', clases: 'bg-slate-100 text-slate-600 border-slate-200' },
};

function celda(contenido, clases = '') {
    const td = document.createElement('td');
    td.className = `px-6 py-4 ${clases}`;
    td.append(contenido); // append() trata el texto como texto, nunca como HTML
    return td;
}

function etiquetaEstado(estado) {
    const { icono, clases } = ESTADOS[estado];
    const etiqueta = document.createElement('span');
    etiqueta.className = `inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-semibold ${clases}`;
    const i = document.createElement('i');
    i.className = `fas ${icono}`;
    etiqueta.append(i, estado);
    return etiqueta;
}

function pintarPanel() {
    const filas = dispositivosDemo().map(d => {
        const tr = document.createElement('tr');
        tr.append(
            celda(`#${d.id}`, 'font-mono text-slate-500'),
            celda(d.empresa, 'font-semibold text-brand-dark'),
            celda(d.hostname),
            celda(d.ip || 'N/A', 'font-mono text-slate-500'),
            celda(d.sistema),
            celda(etiquetaEstado(d.estado), 'text-center'),
        );
        return tr;
    });
    document.getElementById('dashboard-data').replaceChildren(...filas);
}

document.getElementById('reiniciar-demo').addEventListener('click', () => {
    borrarDemo();
    pintarPanel();
});

pintarPanel();
