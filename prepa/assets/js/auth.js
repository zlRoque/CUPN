/**
 *
 * Maneja login, logout y verificación de sesión activa
 *  sessionStorage para mantener la sesión durante la pestaña
 * ============================================================
 */

const SESSION_KEY = 'cupn_session';

const auth = {

    /**
     * Intenta hacer login con la matrícula y contraseña dadas
     * Si es válido, guarda la sesión y redirige al dashboard
     * @returns {string|null} - mensaje de error, o null si fue exitoso
     */
    login(matricula, password) {
        const user = api.login(matricula.trim().toUpperCase(), password);
        if (!user) return 'Matrícula o contraseña incorrectos.';

        // Guardar sesión (sin la contraseña)
        const session = { ...user };
        delete session.password;
        sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));

        // Redirigir según rol
        switch (user.rol) {
            case 'alumno':
                window.location.href = 'alumno.html';
                break;
            case 'maestro':
                window.location.href = 'maestro.html';
                break;
            case 'admin':
                window.location.href = 'maestro.html'; // admin usa panel de maestro por ahora no tengo aun diseñado algo para el admin es prototipo
                break;
            default:
                return 'Rol desconocido.';
        }
        return null;
    },

    /**
     * Cierra la sesión activa y redirige al login
     */
    logout() {
        sessionStorage.removeItem(SESSION_KEY);
        window.location.href = 'login.html';
    },

    /**
     * Devuelve el usuario actualmente en sesión, o null
     */
    getSession() {
        const raw = sessionStorage.getItem(SESSION_KEY);
        return raw ? JSON.parse(raw) : null;
    },

    /**
     * Verifica que haya sesión activa con el rol esperado
     * Si no, redirige al login. Llamar al inicio de cada página protegida
     * @param {string|null} rolRequerido - 'alumno', 'maestro', 'admin' o null 
     */
    checkAuth(rolRequerido = null) {
        const session = auth.getSession();
        if (!session) {
            window.location.href = 'login.html';
            return null;
        }
        if (rolRequerido && session.rol !== rolRequerido) {
            // Sesión de otro rol → manda al destino correcto
            switch (session.rol) {
                case 'alumno': window.location.href = 'alumno.html'; break;
                case 'maestro': window.location.href = 'maestro.html'; break;
                case 'admin': window.location.href = 'maestro.html'; break;
                default: window.location.href = 'login.html';
            }
            return null;
        }
        return session;
    }
};
