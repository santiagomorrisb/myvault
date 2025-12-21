// Credenciales "Hardcoded" para la demo (En producción esto va con PHP/Base de datos real)
const VALID_USER = "admin";
const VALID_PASS = "admin123";

// Función de Login (Usada en login.html)
if (document.getElementById('login-form')) {
    document.getElementById('login-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const user = document.getElementById('username').value;
        const pass = document.getElementById('password').value;

        if (user === VALID_USER && pass === VALID_PASS) {
            // Guardamos un "Token" falso en el navegador
            localStorage.setItem('mv_token', 'session_active_secure_hash_123');
            window.location.href = 'dashboard.html';
        } else {
            document.getElementById('error-msg').classList.remove('d-none');
        }
    });
}

// Función de Verificación (Usada en dashboard.html y registro_cliente.html)
function checkAuth() {
    const token = localStorage.getItem('mv_token');
    if (!token) {
        window.location.href = 'login.html'; // Si no hay token, te manda al login
    }
}

// Función Logout
function logout() {
    localStorage.removeItem('mv_token');
    window.location.href = 'index.html';
}