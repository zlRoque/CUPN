/**
 * ============================================================
 * Base de Datos Local Simulada
 * ============================================================
 * TABLAS:
 *  - usuarios      (alumnos + maestros + admin)
 *  - grupos        (1°A, 1°B, 2°A, etc.)
 *  - materias      (una materia pertenece a un grado)
 *  - horarios      (materia_id, grupo_id, día, hora)
 *  - calificaciones (alumno_id, materia_id, p1, p2, p3)
 *  - guias         (materia_id, titulo, tipo, url)
 *  - avisos        (autor_id, grupo_id | 'todos', titulo, cuerpo, fecha)
 * ============================================================
 */


function _seed() {
    // Sólo cargar si no existe ya en localStorage
    if (localStorage.getItem('cupn_db_seeded')) return;

    const data = {

        // ── GRUPOS (Sábados y Domingos) ──────────────────────
        grupos: [
            { id: 'P1S', nombre: 'Prepa 1° — Sábado (P1S)', grado: 1, turno: 'Sabatino' },
            { id: 'P1D', nombre: 'Prepa 1° — Domingo (P1D)', grado: 1, turno: 'Dominical' },
            { id: 'P2S', nombre: 'Prepa 2° — Sábado (P2S)', grado: 2, turno: 'Sabatino' },
            { id: 'P2D', nombre: 'Prepa 2° — Domingo (P2D)', grado: 2, turno: 'Dominical' },
            { id: 'P3S', nombre: 'Prepa 3° — Sábado (P3S)', grado: 3, turno: 'Sabatino' },
            { id: 'P3D', nombre: 'Prepa 3° — Domingo (P3D)', grado: 3, turno: 'Dominical' },
        ],

        // ── MATERIAS ─────────────────────────────────────────
        materias: [
            { id: 'M101', nombre: 'Matemáticas I', grado: 1, icono: '📐', color: '#4f46e5' },
            { id: 'M102', nombre: 'Taller de Lectura y Redacción I', grado: 1, icono: '✍️', color: '#10b981' },
            { id: 'M103', nombre: 'Historia Universal I', grado: 1, icono: '🏛️', color: '#f59e0b' },
            { id: 'M104', nombre: 'Química I', grado: 1, icono: '🧪', color: '#ef4444' },
            { id: 'M105', nombre: 'Biología I', grado: 1, icono: '🧬', color: '#22c55e' },
            { id: 'M106', nombre: 'Inglés I', grado: 1, icono: '🇬🇧', color: '#3b82f6' },
            { id: 'M107', nombre: 'Informática I', grado: 1, icono: '💻', color: '#6366f1' },
            { id: 'M108', nombre: 'Ética I', grado: 1, icono: '⚖️', color: '#8b5cf6' },
            // Grado 2...
            { id: 'M201', nombre: 'Matemáticas II', grado: 2, icono: '📐', color: '#4f46e5' },
            { id: 'M202', nombre: 'Taller de Lectura y Redacción II', grado: 2, icono: '✍️', color: '#10b981' },
            // Grado 3...
            { id: 'M301', nombre: 'Matemáticas III', grado: 3, icono: '📐', color: '#4f46e5' },
            { id: 'M302', nombre: 'Taller de Lectura y Redacción III', grado: 3, icono: '✍️', color: '#10b981' },
        ],

        // ── HORARIOS (Solo Sáb o Dom) ─────────────────────────
        horarios: [
            // Grupo P1S (1° Sábado)
            { id: 'H001', grupo_id: 'P1S', materia_id: 'M101', dia: 'Sáb', hora: '08:00–10:00', aula: 'A-101' },
            { id: 'H002', grupo_id: 'P1S', materia_id: 'M102', dia: 'Sáb', hora: '10:00–12:00', aula: 'A-102' },
            { id: 'H003', grupo_id: 'P1S', materia_id: 'M103', dia: 'Sáb', hora: '12:00–14:00', aula: 'A-103' },
            { id: 'H004', grupo_id: 'P1S', materia_id: 'M104', dia: 'Sáb', hora: '14:30–16:30', aula: 'Lab-Q' },

            // Grupo P1D (1° Domingo)
            { id: 'H005', grupo_id: 'P1D', materia_id: 'M101', dia: 'Dom', hora: '08:00–10:00', aula: 'A-101' },
            { id: 'H006', grupo_id: 'P1D', materia_id: 'M102', dia: 'Dom', hora: '10:00–12:00', aula: 'A-102' },
            { id: 'H007', grupo_id: 'P1D', materia_id: 'M103', dia: 'Dom', hora: '12:00–14:00', aula: 'A-103' },
            { id: 'H008', grupo_id: 'P1D', materia_id: 'M104', dia: 'Dom', hora: '14:30–16:30', aula: 'Lab-Q' },
        ],

        // ── USUARIOS ─────────────────────────────────────────
        usuarios: [
            // ... (maestros se mantienen)
            { id: 'U001', matricula: 'M001', password: 'admin', rol: 'maestro', nombre: 'Prof. Carlos Ramírez', avatar: 'CR', materias_ids: ['M101', 'M201', 'M301'] },
            { id: 'U002', matricula: 'M002', password: 'admin', rol: 'maestro', nombre: 'Prof. Daniela Torres', avatar: 'DT', materias_ids: ['M102', 'M202', 'M302'] },
            { id: 'U003', matricula: 'M003', password: 'admin', rol: 'maestro', nombre: 'Prof. Jorge Medina', avatar: 'JM', materias_ids: ['M103', 'M203', 'M303'] },
            { id: 'U004', matricula: 'M004', password: 'admin', rol: 'maestro', nombre: 'Prof. Ana Gutiérrez', avatar: 'AG', materias_ids: ['M104', 'M204', 'M304'] },
            { id: 'U005', matricula: 'M005', password: 'admin', rol: 'maestro', nombre: 'Prof. Roberto Sánchez', avatar: 'RS', materias_ids: ['M105', 'M205', 'M305'] },
            { id: 'U006', matricula: 'M006', password: 'admin', rol: 'maestro', nombre: 'Prof. Sofía Morales', avatar: 'SM', materias_ids: ['M106', 'M206', 'M306'] },
            { id: 'U007', matricula: 'M007', password: 'admin', rol: 'maestro', nombre: 'Prof. Luis Herrera', avatar: 'LH', materias_ids: ['M107', 'M207', 'M307'] },
            { id: 'U008', matricula: 'M008', password: 'admin', rol: 'maestro', nombre: 'Prof. Verónica Jiménez', avatar: 'VJ', materias_ids: ['M108', 'M208', 'M308'] },
            // ADMIN
            { id: 'U000', matricula: 'ADMIN', password: 'cupn2025', rol: 'admin', nombre: 'Administración CUPN', avatar: 'AD', materias_ids: [] },
            // ALUMNOS
            { id: 'A001', matricula: 'A001', password: '1234', rol: 'alumno', nombre: 'Ana Valentina López', avatar: 'AL', grupo_id: 'P1S' },
            { id: 'A002', matricula: 'A002', password: '1234', rol: 'alumno', nombre: 'Diego Hernández', avatar: 'DH', grupo_id: 'P1S' },
            { id: 'A003', matricula: 'A003', password: '1234', rol: 'alumno', nombre: 'Sofía Martínez', avatar: 'SM', grupo_id: 'P1D' },
            { id: 'A004', matricula: 'A004', password: '1234', rol: 'alumno', nombre: 'Emilio Ramos', avatar: 'ER', grupo_id: 'P1D' },
            { id: 'A005', matricula: 'A005', password: '1234', rol: 'alumno', nombre: 'Valeria Castillo', avatar: 'VC', grupo_id: 'P1S' },
            // ALUMNOS — 1°B
            { id: 'A006', matricula: 'A006', password: '1234', rol: 'alumno', nombre: 'Miguel Ángel Torres', avatar: 'MT', grupo_id: 'G1B' },
            { id: 'A007', matricula: 'A007', password: '1234', rol: 'alumno', nombre: 'Camila Reyes', avatar: 'CR', grupo_id: 'G1B' },
            // ALUMNOS — 2°A
            { id: 'A008', matricula: 'A008', password: '1234', rol: 'alumno', nombre: 'Fernando Vega', avatar: 'FV', grupo_id: 'G2A' },
            { id: 'A009', matricula: 'A009', password: '1234', rol: 'alumno', nombre: 'Isabella Moreno', avatar: 'IM', grupo_id: 'G2A' },
        ],

        // ── CALIFICACIONES ────────────────────────────────────
        // parciales: p1, p2, p3 (0-100). null = aún sin calificar.
        calificaciones: [
            // A001 (1°A)
            { alumno_id: 'A001', materia_id: 'M101', p1: 88, p2: 92, p3: null },
            { alumno_id: 'A001', materia_id: 'M102', p1: 75, p2: 80, p3: null },
            { alumno_id: 'A001', materia_id: 'M103', p1: 90, p2: 87, p3: null },
            { alumno_id: 'A001', materia_id: 'M104', p1: 68, p2: 72, p3: null },
            { alumno_id: 'A001', materia_id: 'M105', p1: 95, p2: 91, p3: null },
            { alumno_id: 'A001', materia_id: 'M106', p1: 82, p2: 85, p3: null },
            { alumno_id: 'A001', materia_id: 'M107', p1: 98, p2: 96, p3: null },
            { alumno_id: 'A001', materia_id: 'M108', p1: 100, p2: 100, p3: null },
            // A002
            { alumno_id: 'A002', materia_id: 'M101', p1: 55, p2: 60, p3: null },
            { alumno_id: 'A002', materia_id: 'M102', p1: 70, p2: 65, p3: null },
            { alumno_id: 'A002', materia_id: 'M103', p1: 80, p2: 78, p3: null },
            { alumno_id: 'A002', materia_id: 'M104', p1: 45, p2: 58, p3: null },
            { alumno_id: 'A002', materia_id: 'M105', p1: 72, p2: 75, p3: null },
            { alumno_id: 'A002', materia_id: 'M106', p1: 85, p2: 88, p3: null },
            { alumno_id: 'A002', materia_id: 'M107', p1: 90, p2: 92, p3: null },
            { alumno_id: 'A002', materia_id: 'M108', p1: 95, p2: 95, p3: null },
            // A003
            { alumno_id: 'A003', materia_id: 'M101', p1: 78, p2: 82, p3: null },
            { alumno_id: 'A003', materia_id: 'M102', p1: 91, p2: 89, p3: null },
            { alumno_id: 'A003', materia_id: 'M103', p1: 85, p2: 84, p3: null },
            { alumno_id: 'A003', materia_id: 'M104', p1: 76, p2: 79, p3: null },
            { alumno_id: 'A003', materia_id: 'M105', p1: 88, p2: 90, p3: null },
            { alumno_id: 'A003', materia_id: 'M106', p1: 94, p2: 96, p3: null },
            { alumno_id: 'A003', materia_id: 'M107', p1: 87, p2: 85, p3: null },
            { alumno_id: 'A003', materia_id: 'M108', p1: 100, p2: 98, p3: null },
            // A004
            { alumno_id: 'A004', materia_id: 'M101', p1: 62, p2: 70, p3: null },
            { alumno_id: 'A004', materia_id: 'M102', p1: 58, p2: 61, p3: null },
            { alumno_id: 'A004', materia_id: 'M103', p1: 74, p2: 77, p3: null },
            { alumno_id: 'A004', materia_id: 'M104', p1: 80, p2: 84, p3: null },
            { alumno_id: 'A004', materia_id: 'M105', p1: 66, p2: 68, p3: null },
            { alumno_id: 'A004', materia_id: 'M106', p1: 79, p2: 81, p3: null },
            { alumno_id: 'A004', materia_id: 'M107', p1: 88, p2: 90, p3: null },
            { alumno_id: 'A004', materia_id: 'M108', p1: 92, p2: 90, p3: null },
            // A005
            { alumno_id: 'A005', materia_id: 'M101', p1: 95, p2: 97, p3: null },
            { alumno_id: 'A005', materia_id: 'M102', p1: 89, p2: 92, p3: null },
            { alumno_id: 'A005', materia_id: 'M103', p1: 93, p2: 91, p3: null },
            { alumno_id: 'A005', materia_id: 'M104', p1: 87, p2: 90, p3: null },
            { alumno_id: 'A005', materia_id: 'M105', p1: 96, p2: 94, p3: null },
            { alumno_id: 'A005', materia_id: 'M106', p1: 91, p2: 93, p3: null },
            { alumno_id: 'A005', materia_id: 'M107', p1: 99, p2: 100, p3: null },
            { alumno_id: 'A005', materia_id: 'M108', p1: 100, p2: 100, p3: null },
        ],

        // ── GUÍAS ─────────────────────────────────────────────
        guias: [
            { id: 'GU01', materia_id: 'M101', parcial: 1, tipo: 'guia', titulo: 'Números Reales y Operaciones', url: '#', contenido: '<h3>Introducción a los Números Reales</h3><p>Los números reales son cualquier número que se encuentre en la recta numérica. Incluyen números racionales e irracionales.</p><h4>Propiedades:</h4><ul><li>Clausura</li><li>Conmutativa</li><li>Asociativa</li></ul>' },
            { id: 'GU02', materia_id: 'M101', parcial: 2, tipo: 'guia', titulo: 'Ecuaciones de Primer Grado', url: '#', contenido: '<h3>Resolución de Ecuaciones</h3><p>Una ecuación de primer grado es una igualdad matemática con una o más incógnitas.</p>' },
            { id: 'GU03', materia_id: 'M102', parcial: 1, tipo: 'guia', titulo: 'Comprensión Lectora Avanzada', url: '#', contenido: '<h3>Estrategias de Lectura</h3><p>Análisis de textos científicos y literarios.</p>' },
            { id: 'GU04', materia_id: 'M103', parcial: 1, tipo: 'guia', titulo: 'Mundo Antiguo', url: '#', contenido: '<h3>Grandes Civilizaciones</h3><p>Estudio de Mesopotamia, Egipto, Grecia y Roma.</p>' },
            { id: 'GU05', materia_id: 'M104', parcial: 1, tipo: 'guia', titulo: 'Química Inorgánica', url: '#', contenido: '<h3>La Materia</h3><p>Propiedades físicas y químicas de la materia.</p>' },
            { id: 'GU06', materia_id: 'M105', parcial: 1, tipo: 'guia', titulo: 'Biología Celular', url: '#', contenido: '<h3>La Célula</h3><p>Unidad estructural y funcional de los seres vivos.</p>' },
            { id: 'GU07', materia_id: 'M106', parcial: 1, tipo: 'guia', titulo: 'English Grammar I', url: '#', contenido: '<h3>Verb To Be & Pronouns</h3><p>Basic grammar structures in English.</p>' },
            { id: 'GU08', materia_id: 'M107', parcial: 1, tipo: 'guia', titulo: 'Informática Básica', url: '#', contenido: '<h3>Hardware y Software</h3><p>Conceptos fundamentales de computación.</p>' },
            { id: 'GU09', materia_id: 'M108', parcial: 1, tipo: 'guia', titulo: 'Ética y Valores', url: '#', contenido: '<h3>Valores Humanos</h3><p>Importancia de la ética en la vida cotidiana.</p>' },
        ],

        // ── AVISOS ────────────────────────────────────────────
        avisos: [
            {
                id: 'AV01',
                autor_id: 'U000',
                grupo_id: 'todos',
                titulo: '¡Bienvenidos al Ciclo Escolar 2025!',
                cuerpo: 'Les damos la más cordial bienvenida al nuevo ciclo escolar. Este año contamos con la plataforma CUPN Prepa para facilitar su proceso educativo. Ante cualquier duda, acudan con su coordinador.',
                fecha: '2025-01-15'
            },
            {
                id: 'AV02',
                autor_id: 'U000',
                grupo_id: 'todos',
                titulo: 'Suspensión de clases — Viernes 28 de Marzo',
                cuerpo: 'Se les informa que el próximo viernes 28 de marzo no habrá clases por capacitación docente. El lunes reanudan actividades normalmente.',
                fecha: '2025-03-10'
            },
            {
                id: 'AV03',
                autor_id: 'U001',
                grupo_id: 'G1A',
                titulo: 'Examen de Matemáticas I — Parcial 3',
                cuerpo: 'El examen del 3er parcial de Matemáticas I será el próximo jueves 20 de marzo. Temas: ecuaciones de 2° grado, sistemas de ecuaciones 2×2. Traigan calculadora científica.',
                fecha: '2025-03-12'
            },
            {
                id: 'AV04',
                autor_id: 'U004',
                grupo_id: 'G1A',
                titulo: 'Práctica de Laboratorio — Química I',
                cuerpo: 'El miércoles tendremos práctica en el laboratorio. Usen bata blanca y traigan sus guantes. La práctica es obligatoria y vale 20% de la calificación práctica del parcial.',
                fecha: '2025-03-14'
            },
        ]
    };

    localStorage.setItem('cupn_usuarios', JSON.stringify(data.usuarios));
    localStorage.setItem('cupn_grupos', JSON.stringify(data.grupos));
    localStorage.setItem('cupn_materias', JSON.stringify(data.materias));
    localStorage.setItem('cupn_horarios', JSON.stringify(data.horarios));
    localStorage.setItem('cupn_calificaciones', JSON.stringify(data.calificaciones));
    localStorage.setItem('cupn_guias', JSON.stringify(data.guias));
    localStorage.setItem('cupn_avisos', JSON.stringify(data.avisos));
    localStorage.setItem('cupn_db_seeded', 'true');
}

// ─── CARGA DESDE LOCALSTORAGE ────────────────────────────────

function _get(key) {
    return JSON.parse(localStorage.getItem(key) || '[]');
}
function _set(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

// ─── API PÚBLICA ──────────────────────────────────────────────

const api = {

    // AUTH
    login(matricula, password) {
        const users = _get('cupn_usuarios');
        return users.find(u => u.matricula === matricula && u.password === password) || null;
    },

    // USUARIOS
    getUsuario: (id) => _get('cupn_usuarios').find(u => u.id === id),
    getAllMaestros: () => _get('cupn_usuarios').filter(u => u.rol === 'maestro'),

    // GRUPOS
    getGrupo: (id) => _get('cupn_grupos').find(g => g.id === id),
    getAllGrupos: () => _get('cupn_grupos'),
    getAlumnosByGrupo(grupoId) {
        return _get('cupn_usuarios').filter(u => u.rol === 'alumno' && u.grupo_id === grupoId);
    },

    // MATERIAS
    getMateria: (id) => _get('cupn_materias').find(m => m.id === id),
    getMateriasByGrado(grado) {
        return _get('cupn_materias').filter(m => m.grado === grado);
    },
    getMateriasByMaestro(maestroId) {
        const maestro = _get('cupn_usuarios').find(u => u.id === maestroId);
        if (!maestro) return [];
        const ids = maestro.materias_ids || [];
        return _get('cupn_materias').filter(m => ids.includes(m.id));
    },
    getMaestroDeMateria(materiaId) {
        const maestros = _get('cupn_usuarios').filter(u => u.rol === 'maestro');
        return maestros.find(m => (m.materias_ids || []).includes(materiaId)) || null;
    },

    // HORARIOS
    getHorarioByGrupo(grupoId) {
        const bloques = _get('cupn_horarios').filter(h => h.grupo_id === grupoId);
        // Enriquecer con datos de la materia
        return bloques.map(b => ({
            ...b,
            materia: _get('cupn_materias').find(m => m.id === b.materia_id) || {}
        }));
    },

    // CALIFICACIONES
    getCalificacionesAlumno(alumnoId) {
        const cals = _get('cupn_calificaciones').filter(c => c.alumno_id === alumnoId);
        return cals.map(c => ({
            ...c,
            materia: _get('cupn_materias').find(m => m.id === c.materia_id) || {},
            promedio: _promedio(c)
        }));
    },
    getCalificacionesGrupoMateria(grupoId, materiaId) {
        const alumnos = api.getAlumnosByGrupo(grupoId);
        return alumnos.map(alumno => {
            const cal = _get('cupn_calificaciones').find(c => c.alumno_id === alumno.id && c.materia_id === materiaId)
                || { alumno_id: alumno.id, materia_id: materiaId, p1: null, p2: null, p3: null };
            return { alumno, cal, promedio: _promedio(cal) };
        });
    },
    setCalificacion(alumnoId, materiaId, parcial, valor) {
        const cals = _get('cupn_calificaciones');
        const idx = cals.findIndex(c => c.alumno_id === alumnoId && c.materia_id === materiaId);
        const num = valor === '' ? null : Math.max(0, Math.min(100, Number(valor)));
        if (idx >= 0) {
            cals[idx][parcial] = num;
        } else {
            const newCal = { alumno_id: alumnoId, materia_id: materiaId, p1: null, p2: null, p3: null };
            newCal[parcial] = num;
            cals.push(newCal);
        }
        _set('cupn_calificaciones', cals);
    },

    // GUÍAS
    getGuiasByMateria: (materiaId) => _get('cupn_guias').filter(g => g.materia_id === materiaId),
    addGuia(guia) {
        const guias = _get('cupn_guias');
        guia.id = 'GU' + Date.now();
        guias.push(guia);
        _set('cupn_guias', guias);
        return guia;
    },
    deleteGuia(id) {
        const guias = _get('cupn_guias').filter(g => g.id !== id);
        _set('cupn_guias', guias);
    },

    // AVISOS
    getAvisos(grupoId) {
        const avisos = _get('cupn_avisos');
        return avisos
            .filter(a => a.grupo_id === 'todos' || a.grupo_id === grupoId)
            .sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
    },
    getAllAvisos() {
        return _get('cupn_avisos').sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
    },
    addAviso(aviso) {
        const avisos = _get('cupn_avisos');
        aviso.id = 'AV' + Date.now();
        aviso.fecha = new Date().toISOString().split('T')[0];
        avisos.unshift(aviso);
        _set('cupn_avisos', avisos);
        return aviso;
    },
    deleteAviso(id) {
        const avisos = _get('cupn_avisos').filter(a => a.id !== id);
        _set('cupn_avisos', avisos);
    },

    // PROMEDIO GENERAL DEL ALUMNO
    getPromedioGeneral(alumnoId) {
        const cals = api.getCalificacionesAlumno(alumnoId);
        if (!cals.length) return null;
        const validos = cals.map(c => c.promedio).filter(p => p !== null);
        if (!validos.length) return null;
        return (validos.reduce((s, p) => s + p, 0) / validos.length).toFixed(1);
    },

    // PRÓXIMA CLASE
    getProximaClase(grupoId) {
        const dias = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
        const hoy = new Date();
        const diaHoy = dias[hoy.getDay()];
        const horario = api.getHorarioByGrupo(grupoId);
        // Buscar en hoy, luego los días siguientes
        const ordenDias = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie'];
        const idxHoy = ordenDias.indexOf(diaHoy);
        for (let i = 0; i < 5; i++) {
            const dia = ordenDias[(idxHoy + i) % 5];
            const bloqueDia = horario.filter(b => b.dia === dia);
            if (bloqueDia.length) {
                return { dia, bloque: bloqueDia[0] };
            }
        }
        return null;
    },

    // BÚSQUEDA (Materias y Guías)
    search(query) {
        const q = query.toLowerCase().trim();
        if (!q) return { materias: [], guias: [] };

        const materias = _get('cupn_materias').filter(m => m.nombre.toLowerCase().includes(q));
        const guias = _get('cupn_guias').filter(g => g.titulo.toLowerCase().includes(q));

        return { materias, guias };
    }
};

// ───  promedio ───────────────────────────────

function _promedio(cal) {
    const vals = [cal.p1, cal.p2, cal.p3].filter(v => v !== null && v !== undefined);
    if (!vals.length) return null;
    return parseFloat((vals.reduce((s, v) => s + v, 0) / vals.length).toFixed(1));
}

// ─── iniciar ──────────────────────────────────────────────
_seed();
