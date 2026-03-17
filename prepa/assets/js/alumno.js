/**
 * ============================================================
 * ALUMNO
 * ============================================================
 */

let session = null;
let alumnoGrupo = null;
let activeMateria = null;

document.addEventListener('DOMContentLoaded', () => {
    session = auth.checkAuth('alumno');
    if (!session) return;

    // Sidebar
    document.getElementById('sidebarAvatar').textContent = (session.nombre[0] || '?').toUpperCase();
    document.getElementById('sidebarName').textContent = session.nombre;
    document.getElementById('sidebarMatricula').textContent = 'Matrícula: ' + session.matricula;

    // Fecha
    const now = new Date();
    document.getElementById('topbarDate').textContent = now.toLocaleDateString('es-MX', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

    // Saludo
    const hr = now.getHours();
    const saludo = hr < 12 ? '¡Buenos días' : hr < 19 ? '¡Buenas tardes' : '¡Buenas noches';
    document.getElementById('welcomeMsg').textContent = `${saludo}, ${session.nombre.split(' ')[0]}! 👋`;

    alumnoGrupo = api.getGrupo(session.grupo_id);
    if (alumnoGrupo) {
        document.getElementById('groupBadge').textContent = alumnoGrupo.nombre;
    }

    //navegacion de sidebar 
    const links = {
        'navInicio': () => showPage('inicio'),
        'navHorario': () => showPage('horario'),
        'navCalificaciones': () => showPage('calificaciones'),
        'navMaterial': () => showPage('material'),
        'navAvisos': () => showPage('avisos'),
        'navPerfil': () => showPage('perfil')
    };

    Object.entries(links).forEach(([id, func]) => {
        const el = document.getElementById(id);
        if (el) {
            el.onclick = (e) => {
                e.preventDefault();
                func();
            };
        }
    });

    showPage('inicio'); 
    setupMaterialSearch();
});

function showPage(name) {
    activeSection = name; 
    document.querySelectorAll('.section-body').forEach(p => p.classList.remove('active'));
    document.getElementById('page-' + name).classList.add('active');

    document.querySelectorAll('.nav-link-item').forEach(n => n.classList.remove('active'));
    const nav = document.getElementById('nav-' + name);
    if (nav) nav.classList.add('active');

    const titles = {
        inicio: ['Inicio', 'Resumen académico general'],
        horario: ['Mi Horario', 'Vista semanal de clases'],
        calificaciones: ['Calificaciones', 'Notas parciales y promedio'],
        material: ['Materiales', 'Guías y recursos de estudio'],
        avisos: ['Avisos', 'Comunicados oficiales'],
        perfil: ['Mi Perfil', 'Información de cuenta']
    };

    const [t, s] = titles[name] || [name, ''];
    document.getElementById('pageTitle').textContent = t;
    document.getElementById('pageSubtitle').textContent = s;

    // resetear
    const gGrid = document.getElementById('guidesGrid');
    if (gGrid) gGrid.style.display = 'grid';

    // funciones render
    if (name === 'inicio') renderInicio();
    if (name === 'horario') renderHorario();
    if (name === 'calificaciones') renderCalificaciones();
    if (name === 'material') renderMaterial('root');
    if (name === 'avisos') renderAvisos();
    if (name === 'perfil') renderPerfil();
}

function renderInicio() {
    const promedio = api.getPromedioGeneral(session.id);
    const cals = api.getCalificacionesAlumno(session.id);
    const aprob = cals.filter(c => c.promedio !== null && c.promedio >= 70).length;
    const riesgo = cals.filter(c => c.promedio !== null && c.promedio < 70).length;
    const totalMaterias = api.getMateriasByGrado(alumnoGrupo ? alumnoGrupo.grado : 1).length;

    document.getElementById('summaryGrid').innerHTML = `
        <div class="metric-card">
            <span class="icon">🎓</span>
            <span class="label">Promedio General</span>
            <div class="value" style="color:${parseFloat(promedio) >= 70 ? 'var(--cal-high)' : 'var(--cal-low)'}">${promedio || '—'}</div>
        </div>
        <div class="metric-card">
            <span class="icon">📚</span>
            <span class="label">Materias</span>
            <div class="value">${totalMaterias}</div>
        </div>
        <div class="metric-card">
            <span class="icon">✅</span>
            <span class="label">Aprobadas</span>
            <div class="value" style="color:var(--cal-high)">${aprob}</div>
        </div>
        <div class="metric-card">
            <span class="icon">⚠️</span>
            <span class="label">En Riesgo</span>
            <div class="value" style="color:${riesgo > 0 ? 'var(--cal-low)' : 'var(--text-dim)'}">${riesgo}</div>
        </div>
    `;

    // Avisos rápidos
    const avisos = api.getAvisos(session.grupo_id).slice(0, 3);
    document.getElementById('recentAvisos').innerHTML = avisos.length ? avisos.map(a => `
        <div style="background:rgba(255,255,255,0.03); padding:1.2rem; border-radius:12px; border-left:4px solid var(--green);">
            <h4 style="font-size:0.95rem; margin-bottom:0.3rem;">${a.titulo}</h4>
            <div style="font-size:0.75rem; color:var(--text-dim);">${new Date(a.fecha).toLocaleDateString()}</div>
        </div>
    `).join('') : '<p style="color:var(--text-dim)">Sin avisos nuevos.</p>';

    // Clases hoy
    const dias = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
    const hoy = dias[new Date().getDay()];
    const clases = api.getHorarioByGrupo(session.grupo_id).filter(b => b.dia === hoy);
    document.getElementById('todayClasses').innerHTML = clases.length ? clases.map(c => `
        <div style="display:flex; justify-content:space-between; align-items:center; background:rgba(255,255,255,0.03); padding:1rem 1.2rem; border-radius:12px;">
            <div>
                <div style="font-weight:700; font-size:0.9rem;">${c.materia.nombre}</div>
                <div style="font-size:0.75rem; color:var(--text-dim);">📍 ${c.aula}</div>
            </div>
            <div style="font-weight:800; color:var(--green); font-size:0.85rem;">${c.hora}</div>
        </div>
    `).join('') : '<p style="color:var(--text-dim)">Libre el día de hoy.</p>';
}

function renderHorario() {
    const diaGrupo = alumnoGrupo?.turno === 'Sabatino' ? 'Sáb' : 'Dom';
    const horario = api.getHorarioByGrupo(session.grupo_id);
    
    document.getElementById('timetable').innerHTML = `
        <div style="grid-column: 1 / -1;">
            <div style="text-align:center; padding:1.5rem; background:var(--green-glow); border:1px solid var(--border-hover); border-radius:12px; margin-bottom:2rem;">
                <h3 style="color:var(--green); font-weight:800; font-size:1.2rem;">HORARIO: ${diaGrupo === 'Sáb' ? 'SÁBADO' : 'DOMINGO'} — GRUPO ${alumnoGrupo?.id || ''}</h3>
            </div>
            <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 1.5rem;">
                ${horario.map(b => `
                    <div style="background:var(--bg-card); padding:1.5rem; border-radius:20px; border-left:5px solid ${b.materia.color || 'var(--green)'}; border-top:1px solid var(--border); transition: var(--transition);" class="horario-card-hover">
                        <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:1rem;">
                            <div style="font-size:1.1rem; font-weight:800;">${b.materia.nombre}</div>
                            <div style="font-size:1.5rem;">${b.materia.icono}</div>
                        </div>
                        <div style="display:flex; flex-direction:column; gap:0.5rem; color:var(--text-muted); font-size:0.9rem; font-weight:600;">
                            <span>⏰ ${b.hora}</span>
                            <span>📍 Aula: ${b.aula}</span>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>`;
}

function renderCalificaciones() {
    const cals = api.getCalificacionesAlumno(session.id);
    document.getElementById('calTableBody').innerHTML = cals.map(c => `
        <tr>
            <td style="font-weight:700;">${c.materia.icono} ${c.materia.nombre}</td>
            <td>${calPill(c.p1)}</td>
            <td>${calPill(c.p2)}</td>
            <td>${calPill(c.p3)}</td>
            <td>${calPill(c.promedio, true)}</td>
            <td style="color:var(--text-dim); font-size:0.8rem;">${api.getMaestroDeMateria(c.materia_id)?.nombre || '—'}</td>
        </tr>
    `).join('');
    
    const promGeneral = api.getPromedioGeneral(session.id);
    document.getElementById('calTableFoot').innerHTML = `
        <tr>
            <td colspan="4" style="text-align:right; font-weight:800; color:var(--text-dim);">PROMEDIO GENERAL</td>
            <td><div class="score-pill ${parseFloat(promGeneral) >= 70 ? 'high' : 'low'}" style="font-size:1.2rem; padding:0.8rem 1.5rem;">${promGeneral}</div></td>
            <td></td>
        </tr>
    `;
}

function calPill(v, bold = false) {
    if (v === null || v === undefined) return '<span style="color:var(--text-dim)">—</span>';
    const cls = v >= 70 ? 'high' : v >= 60 ? 'mid' : 'low';
    return `<span class="score-pill ${cls}">${v}</span>`;
}

function renderMaterial(materiaId = null) {
    activeSection = 'material';
    
    // Si se pasa un materiaId, se hace activo, Si es 'root' se limpia
    if (materiaId === 'root') activeMateria = null;
    else if (materiaId) activeMateria = materiaId;

    renderBreadcrumbs();
    
    // Ocultar chips poruqe se susaran tarjetas
    const tabs = document.getElementById('materiaChips');
    if (tabs) tabs.style.display = 'none';

    // Asegurar visibilidad de acciones del buscador
    const actions = document.querySelector('.material-header-actions');
    if (actions) actions.style.display = 'flex';

    if (!activeMateria) {
        renderMateriasGrid();
    } else {
        renderGuiasByMateria(activeMateria);
    }
}

function renderMateriasGrid() {
    // Fallback al grado 1 si no hay grupo 
    const grado = alumnoGrupo?.grado || 1;
    const materias = api.getMateriasByGrado(grado);
    const grid = document.getElementById('guidesGrid');
    
    if (!materias.length) {
        grid.innerHTML = `<p style="grid-column:1/-1; text-align:center; padding:4rem; color:var(--text-dim);">No hay materias registradas para el grado ${grado}.</p>`;
        return;
    }

    grid.innerHTML = materias.map(m => `
        <div class="guide-card materia-card" onclick="renderMaterial('${m.id}')" style="cursor:pointer; display:flex; flex-direction:column; align-items:center; text-align:center; padding:3rem; transition: transform 0.3s ease; background: var(--bg-card); border-radius: var(--radius-lg); border: 1px solid var(--border);">
            <div style="font-size:4.5rem; margin-bottom:1.5rem; filter: drop-shadow(0 0 10px rgba(255,255,255,0.1));">${m.icono}</div>
            <h3 style="font-size:1.5rem; margin-bottom:0.8rem; color:var(--text-primary);">${m.nombre}</h3>
            <p style="color:var(--text-muted); font-size:0.95rem;">${api.getGuiasByMateria(m.id).length} Recursos disponibles</p>
        </div>
    `).join('');
    grid.style.display = 'grid';
    grid.style.gridTemplateColumns = 'repeat(auto-fill, minmax(300px, 1fr))';
    grid.style.gap = '2rem';
}

function renderGuiasByMateria(materiaId) {
    const guias = api.getGuiasByMateria(materiaId);
    const grid = document.getElementById('guidesGrid');
    
    if (!guias.length) {
        grid.innerHTML = '<p style="grid-column:1/-1; text-align:center; padding:4rem; color:var(--text-dim);">Sin materiales disponibles para esta materia.</p>';
        grid.style.display = 'block'; 
        return;
    }

    const quizzes = guias.filter(g => g.tipo === 'quiz');
    const guiasList = guias.filter(g => g.tipo === 'guia');
    const finales = guias.filter(g => g.tipo === 'examen' || g.tipo === 'final');

    const createCategoryBlock = (title, items, icon, subtitle) => {
        if (items.length === 0) return '';
        const htmlItems = items.map(item => `
            <div class="guide-item">
                <span class="badge ${item.tipo}">${item.tipo}</span>
                <h4>${item.titulo}</h4>
                <div class="open-btn-container">
                    <button onclick="viewMaterial('${item.id}')" class="open-btn">
                        <span>Abrir Lectura</span> 📖
                    </button>
                </div>
            </div>
        `).join('');

        return `
            <div class="guide-category">
                <div class="category-header">
                    <span style="font-size: 1.5rem;">${icon}</span>
                    <h3>${title}</h3> 
                    <span class="category-subtitle">${subtitle}</span>
                </div>
                <div class="guides-list">
                    ${htmlItems}
                </div>
            </div>
        `;
    };

    const html = 
        createCategoryBlock("Quizzes y Prácticas", quizzes, "📋", "Pon a prueba tus conocimientos") +
        createCategoryBlock("Guías de Estudio", guiasList, "📖", "Recursos para repasar") +
        createCategoryBlock("Exámenes y Evaluaciones", finales, "🎯", "Preparación cierre de curso");

    grid.innerHTML = html;
    grid.style.display = 'block';
}

function viewMaterial(id) {
    // Buscar la guía globalmente si no hay materia activa 
    let g = null;
    let m = null;

    if (activeMateria) {
        g = api.getGuiasByMateria(activeMateria).find(x => x.id === id);
        m = api.getMateria(activeMateria);
    } 
    
    if (!g) {
        // Búsqueda global de la guía y su materia
        const allMaterias = api.getMateriasByGrado(alumnoGrupo?.grado || 1);
        for (const mat of allMaterias) {
            const found = api.getGuiasByMateria(mat.id).find(x => x.id === id);
            if (found) {
                g = found;
                m = mat;
                activeMateria = mat.id;
                break;
            }
        }
    }

    if (!g) return;

    renderBreadcrumbs('view', g.titulo);
    
    // Ocultar buscador y chips en vista visor
    document.querySelector('.material-header-actions').style.display = 'none';
    document.getElementById('materiaChips').style.display = 'none';

    const visorHtml = `
        <div class="viewer-container" style="animation: fadeIn 0.4s ease;">
            <div class="table-container" style="padding:3rem; line-height:1.8;">
                <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:3rem; border-bottom:1px solid var(--border); padding-bottom:2rem;">
                    <div>
                        <h2 style="font-size:2rem; margin-bottom:0.5rem;">${g.titulo}</h2>
                        <p style="color:var(--text-dim);">Periodo: ${g.parcial}° Parcial — Tipo: ${g.tipo.toUpperCase()}</p>
                    </div>
                    <button onclick="backToMaterials()" class="btn-primary" style="background:rgba(255,255,255,0.05); color:white; border:1px solid var(--border);">✕ Cerrar Lectura</button>
                </div>

                <div class="material-content" style="font-size:1.1rem; color:var(--text-muted);">
                    ${g.contenido || '<p>El contenido de este material está siendo procesado por la coordinación académica. Por favor, vuelve más tarde o consulta con tu profesor.</p><center><img src="https://illustrations.popsy.co/white/reading-a-book.svg" style="width:300px; margin-top:3rem; opacity:0.5;"></center>'}
                </div>
                
                <div style="margin-top:4rem; padding-top:2rem; border-top:1px solid var(--border); display:flex; justify-content:center;">
                    <button onclick="backToMaterials()" class="btn-primary" style="padding:1rem 3rem;">Volver a la lista</button>
                </div>
            </div>
        </div>`;

    document.getElementById('guidesGrid').innerHTML = visorHtml;
    document.getElementById('guidesGrid').style.display = 'block';
}

function backToMaterials() {
    renderMaterial();
}

function selectMateria(id) {
    activeMateria = id;
    document.getElementById('guidesGrid').style.display = 'block';
    renderMaterial();
}

// ─── propotito como guias html

function setupMaterialSearch() {
    const input = document.getElementById('materialSearchInput');
    const results = document.getElementById('materialSearchResults');

    if (!input) return;

    input.addEventListener('input', (e) => {
        const val = e.target.value;
        if (val.length < 2) {
            results.style.display = 'none';
            return;
        }

        const data = api.search(val);
        renderMaterialSearchResults(data);
    });

    document.addEventListener('click', (e) => {
        if (!input.contains(e.target) && !results.contains(e.target)) {
            results.style.display = 'none';
        }
    });
}

function renderMaterialSearchResults(data) {
    const results = document.getElementById('materialSearchResults');
    if (!data.materias.length && !data.guias.length) {
        results.innerHTML = '<p style="padding:1rem; color:var(--text-dim); text-align:center; font-size:0.9rem;">No se encontraron resultados.</p>';
        results.style.display = 'block';
        return;
    }

    let html = '';
    if (data.materias.length > 0) {
        html += `<div class="search-section"><h3>Materias</h3>`;
        data.materias.forEach(m => {
            html += `
                <div class="search-item" onclick="selectMateriaFromSearch('${m.id}')">
                    <div class="icon">${m.icono}</div>
                    <div>
                        <strong>${m.nombre}</strong>
                        <div class="meta">${m.grado}° Grado</div>
                    </div>
                </div>`;
        });
        html += `</div>`;
    }

    if (data.guias.length > 0) {
        html += `<div class="search-section"><h3>Guías</h3>`;
        data.guias.forEach(g => {
            const m = api.getMateria(g.materia_id);
            html += `
                <div class="search-item" onclick="viewMaterialFromSearch('${g.id}', '${g.materia_id}')">
                    <div class="icon">📄</div>
                    <div>
                        <strong>${g.titulo}</strong>
                        <div class="meta">${m.nombre} — ${g.parcial}° Parcial</div>
                    </div>
                </div>`;
        });
        html += `</div>`;
    }

    results.innerHTML = html;
    results.style.display = 'block';
}

function selectMateriaFromSearch(id) {
    document.getElementById('materialSearchResults').style.display = 'none';
    document.getElementById('materialSearchInput').value = '';
    selectMateria(id);
}

function viewMaterialFromSearch(guiaId, materiaId) {
    document.getElementById('materialSearchResults').style.display = 'none';
    document.getElementById('materialSearchInput').value = '';
    activeMateria = materiaId;
    viewMaterial(guiaId);
}

function renderBreadcrumbs(currentView = 'list', extra = null) {
    const container = document.getElementById('materialBreadcrumbs');
    if (!container) return;

    let html = `<button class="breadcrumb-item ${!activeMateria && !extra ? 'active' : ''}" onclick="renderMaterial('root')">📚 Materias</button>`;

    if (activeMateria) {
        const m = api.getMateria(activeMateria);
        html += `<span class="breadcrumb-separator">/</span>`;
        html += `<button class="breadcrumb-item ${activeMateria && !extra ? 'active' : ''}" onclick="renderMaterial('${m.id}')">${m.nombre}</button>`;
    }

    if (extra) {
        html += `<span class="breadcrumb-separator">/</span>`;
        html += `<button class="breadcrumb-item active">${extra}</button>`;
    }

    container.innerHTML = html;
}

function renderAvisos() {
    const avisos = api.getAvisos(session.grupo_id);
    document.getElementById('avisosList').innerHTML = avisos.map(a => `
        <div class="table-container" style="padding:2.5rem;">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:1.5rem;">
                <h3 style="font-size:1.4rem;">${a.titulo}</h3>
                <span style="color:var(--text-dim); font-size:0.85rem;">${new Date(a.fecha).toLocaleDateString('es-MX', {day:'numeric', month:'long'})}</span>
            </div>
            <p style="color:var(--text-muted); line-height:1.8; margin-bottom:2rem;">${a.cuerpo}</p>
            <div style="font-size:0.8rem; color:var(--green); font-weight:700;">✍️ ${api.getUsuario(a.autor_id)?.nombre || 'Dirección'}</div>
        </div>
    `).join('');
}

function renderPerfil() {
    const g = api.getGrupo(session.grupo_id);
    document.getElementById('profileCard').innerHTML = `
        <div style="text-align:center; margin-bottom:3rem;">
            <div class="avatar-circle" style="width:100px; height:100px; font-size:2.5rem; margin:0 auto 1.5rem;">${session.nombre[0]}</div>
            <h2 style="font-size:1.8rem;">${session.nombre}</h2>
            <p style="color:var(--green); font-weight:700;">Estudiante de Preparatoria</p>
        </div>
        <div style="display:flex; flex-direction:column; gap:1.2rem;">
            <div style="display:flex; justify-content:space-between; padding-bottom:1rem; border-bottom:1px solid var(--border);">
                <span style="color:var(--text-dim); font-weight:600;">Matrícula</span>
                <span style="font-weight:700;">${session.matricula}</span>
            </div>
            <div style="display:flex; justify-content:space-between; padding-bottom:1rem; border-bottom:1px solid var(--border);">
                <span style="color:var(--text-dim); font-weight:600;">Grupo</span>
                <span style="font-weight:700;">${g?.nombre || '—'}</span>
            </div>
            <div style="display:flex; justify-content:space-between; padding-bottom:1rem; border-bottom:1px solid var(--border);">
                <span style="color:var(--text-dim); font-weight:600;">Grado</span>
                <span style="font-weight:700;">${g?.grado || '—'}° Grado</span>
            </div>
            <div style="display:flex; justify-content:space-between;">
                <span style="color:var(--text-dim); font-weight:600;">Turno</span>
                <span style="font-weight:700;">${g?.turno || '—'}</span>
            </div>
        </div>
    `;
}
