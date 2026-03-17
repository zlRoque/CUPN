
// EN DESARROLLO
const db = {

    carreras: [
        { id: 1, nombre: "Ingeniería en Sistemas Computacionales", icono: "💻" },
        { id: 2, nombre: "Licenciatura en Administración", icono: "📊" },
        { id: 3, nombre: "Ingeniería Industrial", icono: "⚙️" },
        { id: 4, nombre: "Licenciatura en Diseño Gráfico", icono: "🎨" }
    ],
    cuatrimestres: [
        // Sistemas Computacionales
        { id: 101, carrera_id: 1, nombre: "1er Cuatrimestre" },
        { id: 102, carrera_id: 1, nombre: "2do Cuatrimestre" },
        { id: 103, carrera_id: 1, nombre: "3er Cuatrimestre" },
        // Administración
        { id: 201, carrera_id: 2, nombre: "1er Cuatrimestre" },
        { id: 202, carrera_id: 2, nombre: "2do Cuatrimestre" }
    ],
    materias: [
        // Sistemas Computacionales - 1er Cuatri
        { id: 1001, cuatrimestre_id: 101, nombre: "Fundamentos de Programación", icono: "⌨️" },
        { id: 1002, cuatrimestre_id: 101, nombre: "Matemáticas Discretas", icono: "🔢" },
        // Sistemas Computacionales - 2do Cuatri
        { id: 1003, cuatrimestre_id: 102, nombre: "Estructuras de Datos", icono: "🗄️" },
        { id: 1004, cuatrimestre_id: 102, nombre: "Cálculo Diferencial", icono: "📈" },
        // Administración - 1er Cuatri
        { id: 2001, cuatrimestre_id: 201, nombre: "Introducción a la Administración", icono: "🏢" },
        { id: 2002, cuatrimestre_id: 201, nombre: "Contabilidad Básica", icono: "📒" }
    ],
    guias: [
        // Fundamentos de Programación
        { id: 1, materia_id: 1001, titulo: "Quiz 1: Tipos de Datos", tipo: "quiz", link_google_drive: "https://drive.google.com/file/d/mock1/view" },
        { id: 2, materia_id: 1001, titulo: "Quiz 2: Estructuras de Control", tipo: "quiz", link_google_drive: "https://drive.google.com/file/d/mock2/view" },
        { id: 3, materia_id: 1001, titulo: "Guía Práctica de C++", tipo: "guia", link_google_drive: "https://drive.google.com/file/d/mock3/view" },
        { id: 4, materia_id: 1001, titulo: "Examen Final (Teórico)", tipo: "final", link_google_drive: "https://drive.google.com/file/d/mock4/view" },

        // Matemáticas Discretas
        { id: 5, materia_id: 1002, titulo: "Guía Lógica Proposicional", tipo: "guia", link_google_drive: "https://drive.google.com/file/d/mock5/view" },
        { id: 6, materia_id: 1002, titulo: "Examen Final Conjuntos", tipo: "final", link_google_drive: "https://drive.google.com/file/d/mock6/view" },

        // Estructuras de Datos
        { id: 7, materia_id: 1003, titulo: "Quiz: Pilas y Colas", tipo: "quiz", link_google_drive: "https://drive.google.com/file/d/mock7/view" },
        { id: 8, materia_id: 1003, titulo: "Guía Árboles Binarios", tipo: "guia", link_google_drive: "https://drive.google.com/file/d/mock8/view" },
        { id: 9, materia_id: 1003, titulo: "Examen Final Práctico", tipo: "final", link_google_drive: "https://drive.google.com/file/d/mock9/view" },

        // Intro a la Admin
        { id: 10, materia_id: 2001, titulo: "Guía: Historia de la Administración", tipo: "guia", link_google_drive: "https://drive.google.com/file/d/mock10/view" },
        { id: 11, materia_id: 2001, titulo: "Examen Final Escuelas Administrativas", tipo: "final", link_google_drive: "https://drive.google.com/file/d/mock11/view" }
    ]
};

const api = {
    getCarreras: () => db.carreras,
    getCuatrimestresByCarrera: (carreraId) => db.cuatrimestres.filter(c => c.carrera_id === carreraId),
    getMateriasByCuatrimestre: (cuatrimestreId) => db.materias.filter(m => m.cuatrimestre_id === cuatrimestreId),
    getGuiasByMateria: (materiaId) => db.guias.filter(g => g.materia_id === materiaId),

    // Búsqueda global (busca por nombre de materia o título de guía
    search: (query) => {
        const q = query.toLowerCase().trim();
        if (!q) return [];

        // Buscar materias que coincidan
        const materiasResult = db.materias.filter(m => m.nombre.toLowerCase().includes(q));

        // Buscar guías que coincidan
        const guiasResult = db.guias.filter(g => g.titulo.toLowerCase().includes(q));

        return { materias: materiasResult, guias: guiasResult };
    },

    // Obtener detalles por ID (útil para breadcrumbs)
    getCarrera: (id) => db.carreras.find(c => c.id === id),
    getCuatrimestre: (id) => db.cuatrimestres.find(c => c.id === id),
    getMateria: (id) => db.materias.find(m => m.id === id)
};
