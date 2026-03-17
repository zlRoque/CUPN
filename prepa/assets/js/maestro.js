/**
 * ============================================================
 * Dashboard del Maestro (REDISEÑO)
 * ============================================================
 */

let session = null;
let misMaterias = [];

document.addEventListener('DOMContentLoaded', () => {
    session = auth.checkAuth('maestro');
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

    // Badge
    const headerDiv = document.querySelector('.dash-header > div');
    const badge = document.createElement('div');
    badge.className = 'group-tag';
    badge.style.marginBottom = '0.5rem';
    badge.style.marginLeft = '2rem';
    badge.textContent = 'DOCENTE PREPA';
    headerDiv.appendChild(badge);

    misMaterias = api.getMateriasByMaestro(session.id);
    initSelects();

    // Vincular navegación del sidebar 
    const links = {
        'nav-inicio': () => showPage('inicio'),
        'nav-alumnos': () => showPage('alumnos'),
        'nav-calificaciones': () => showPage('calificaciones'),
        'nav-material': () => showPage('material'),
        'nav-avisos': () => showPage('avisos')
    };

    Object.entries(links).forEach(([id, func]) => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('click', func);
    });

    showPage('inicio');
    setupMaterialSearchMaestro();
});

function initSelects() {
    const grupos = api.getAllGrupos();
    const fGA = document.getElementById('filtroGrupoAlumnos');
    if (fGA) fGA.innerHTML = grupos.map(g => `<option value="${g.id}">${g.nombre}</option>`).join('');

    const fGC = document.getElementById('filtroGrupoCal');
    if (fGC) fGC.innerHTML = grupos.map(g => `<option value="${g.id}">${g.nombre}</option>`).join('');

    const fMC = document.getElementById('filtroMateriaCal');
    if (fMC) fMC.innerHTML = misMaterias.map(m => `<option value="${m.id}">${m.icono} ${m.nombre}</option>`).join('');

    const aGuiaM = document.getElementById('addGuiaMateria');
    if (aGuiaM) aGuiaM.innerHTML = misMaterias.map(m => `<option value="${m.id}">${m.icono} ${m.nombre}</option>`).join('');

    const fGuiaM = document.getElementById('filterGuiaMateria');
    if (fGuiaM) fGuiaM.innerHTML = '<option value="">Todas mis materias</option>' + misMaterias.map(m => `<option value="${m.id}">${m.icono} ${m.nombre}</option>`).join('');

    const aGrupo = document.getElementById('avisoGrupo');
    if (aGrupo) aGrupo.innerHTML = '<option value="todos">🌐 Todos los grupos</option>' + grupos.map(g => `<option value="${g.id}">${g.nombre}</option>`).join('');
}

function showPage(name) {
    document.querySelectorAll('.section-body').forEach(p => p.classList.remove('active'));
    document.getElementById('page-' + name).classList.add('active');

    const gGrid = document.getElementById('guidesGridMaestro');
    if (gGrid) gGrid.style.display = 'grid';

    document.querySelectorAll('.nav-link-item').forEach(n => n.classList.remove('active'));
    const nav = document.getElementById('nav-' + name);
    if (nav) nav.classList.add('active');

    const titles = {
        inicio: ['Inicio', 'Panel de control docente'],
        alumnos: ['Mis Alumnos', 'Lista de alumnos por grupo'],
        calificaciones: ['Calificaciones', 'Captura y edición de notas'],
        material: ['Material', 'Gestión de recursos educativos'],
        avisos: ['Avisos', 'Publicación de comunicados']
    };

    const [t, s] = titles[name] || [name, ''];
    document.getElementById('pageTitle').textContent = t;
    document.getElementById('pageSubtitle').textContent = s;

    if (name === 'alumnos') renderAlumnosList();
    if (name === 'calificaciones') renderCalMaestro();
    if (name === 'material') renderMaterialMaestro();
    if (name === 'avisos') renderAvisosMaestro();
}

function renderInicio() {
    const grupos = api.getAllGrupos();
    let totalAlumnos = 0;
    grupos.forEach(g => { totalAlumnos += api.getAlumnosByGrupo(g.id).length; });
    const totalAvisos = api.getAllAvisos().length;

    document.getElementById('summaryGrid').innerHTML = `
        <div class="metric-card">
            <span class="icon">👥</span>
            <span class="label">Total Alumnos</span>
            <div class="value">${totalAlumnos}</div>
        </div>
        <div class="metric-card">
            <span class="icon">📚</span>
            <span class="label">Mis Materias</span>
            <div class="value">${misMaterias.length}</div>
        </div>
        <div class="metric-card">
            <span class="icon">📢</span>
            <span class="label">Avisos</span>
            <div class="value">${totalAvisos}</div>
        </div>
        <div class="metric-card">
            <span class="icon">🏫</span>
            <span class="label">Grupos</span>
            <div class="value">${grupos.length}</div>
        </div>
    `;

    const avisos = api.getAllAvisos().slice(0, 3);
    document.getElementById('recentAvisos').innerHTML = avisos.length ? avisos.map(a => `
        <div style="background:rgba(255,255,255,0.03); padding:1.2rem; border-radius:12px; border-left:4px solid var(--green);">
            <h4 style="font-size:0.95rem; margin-bottom:0.3rem;">${a.titulo}</h4>
            <div style="font-size:0.75rem; color:var(--text-dim);">${new Date(a.fecha).toLocaleDateString()}</div>
        </div>
    `).join('') : '<p style="color:var(--text-dim)">Sin avisos publicados.</p>';
}

function renderAlumnosList() {
    const grupoId = document.getElementById('filtroGrupoAlumnos').value;
    const search = document.getElementById('searchAlumno').value.toLowerCase();
    let alumnos = api.getAlumnosByGrupo(grupoId);
    if (search) alumnos = alumnos.filter(a => a.nombre.toLowerCase().includes(search) || a.matricula.toLowerCase().includes(search));

    document.getElementById('alumnosTableBody').innerHTML = alumnos.length ? alumnos.map((a, i) => {
        const p = api.getPromedioGeneral(a.id);
        const cls = parseFloat(p) >= 70 ? 'high' : 'low';
        return `
        <tr>
            <td style="color:var(--text-dim); font-weight:800; font-size:0.75rem;">${i + 1}</td>
            <td>
                <div style="display:flex; align-items:center; gap:0.8rem;">
                    <div class="avatar-circle" style="width:32px; height:32px; font-size:0.8rem;">${a.nombre[0]}</div>
                    <span style="font-weight:700;">${a.nombre}</span>
                </div>
            </td>
            <td style="color:var(--text-dim);">${a.matricula}</td>
            <td style="color:var(--text-muted); font-size:0.85rem;">${api.getGrupo(a.grupo_id)?.nombre || '—'}</td>
            <td><div class="score-pill ${cls}">${p || '—'}</div></td>
        </tr>`;
    }).join('') : '<tr><td colspan="5" style="text-align:center; padding:4rem; color:var(--text-dim);">Sin alumnos encontrados.</td></tr>';
}

function renderCalMaestro() {
    const gid = document.getElementById('filtroGrupoCal').value;
    const mid = document.getElementById('filtroMateriaCal').value;
    const wrapper = document.getElementById('calTableWrapper');

    if (!gid || !mid) { wrapper.innerHTML = '<p style="padding:4rem; text-align:center; color:var(--text-dim);">Selecciona grupo y materia.</p>'; return; }
    const rows = api.getCalificacionesGrupoMateria(gid, mid);

    wrapper.innerHTML = `
    <table class="airy-table">
        <thead>
            <tr><th>Alumno</th><th>P1</th><th>P2</th><th>P3</th><th>Promedio</th></tr>
        </thead>
        <tbody>
            ${rows.map(r => {
        const p = r.promedio;
        const cls = p !== null ? (p >= 70 ? 'high' : p >= 60 ? 'mid' : 'low') : 'empty';
        return `
                <tr>
                    <td>
                        <div style="display:flex; align-items:center; gap:0.8rem;">
                            <div class="avatar-circle" style="width:32px; height:32px; font-size:0.8rem;">${r.alumno.nombre[0]}</div>
                            <span style="font-weight:700;">${r.alumno.nombre}</span>
                        </div>
                    </td>
                    <td><input type="number" class="airy-input-cal" value="${r.cal.p1 ?? ''}" placeholder="—" onchange="saveCal('${r.alumno.id}','${mid}','p1',this.value)"></td>
                    <td><input type="number" class="airy-input-cal" value="${r.cal.p2 ?? ''}" placeholder="—" onchange="saveCal('${r.alumno.id}','${mid}','p2',this.value)"></td>
                    <td><input type="number" class="airy-input-cal" value="${r.cal.p3 ?? ''}" placeholder="—" onchange="saveCal('${r.alumno.id}','${mid}','p3',this.value)"></td>
                    <td id="prom-${r.alumno.id}-${mid}"><div class="score-pill ${cls}">${p ?? '—'}</div></td>
                </tr>`;
    }).join('')}
        </tbody>
    </table>`;
}

// Estilo para el input de calificación en tabla ya que es nuevo
const style = document.createElement('style');
style.innerHTML = `
    .airy-input-cal {
        background: rgba(255,255,255,0.05);
        border: 1px solid var(--border);
        border-radius: 8px;
        padding: 0.5rem;
        width: 60px;
        color: #fff;
        text-align: center;
        font-weight: 700;
    }
    .airy-input-cal:focus { border-color: var(--green); outline: none; background: rgba(34,197,94,0.05); }
`;
document.head.appendChild(style);

function saveCal(aid, mid, p, v) {
    api.setCalificacion(aid, mid, p, v);
    const cal = api.getCalificacionesAlumno(aid).find(c => c.materia_id === mid);
    if (cal) {
        const el = document.getElementById(`prom-${aid}-${mid}`);
        const cls = cal.promedio !== null ? (cal.promedio >= 70 ? 'high' : cal.promedio >= 60 ? 'mid' : 'low') : 'empty';
        el.innerHTML = `<div class="score-pill ${cls}">${cal.promedio ?? '—'}</div>`;
    }
    toast('Nota guardada');
}

function renderMaterialMaestro() {
    renderBreadcrumbsMaestro();

    // Asegurar visibilidad de controles de gestión
    document.getElementById('materialSearchWrapperMaestro').style.display = 'block';
    document.getElementById('materialContentLayoutMaestro').style.display = 'grid';

    const fMid = document.getElementById('filterGuiaMateria').value;
    const ids = fMid ? [fMid] : misMaterias.map(m => m.id);
    let guias = [];
    ids.forEach(id => { guias = guias.concat(api.getGuiasByMateria(id)); });

    document.getElementById('guidesGridMaestro').innerHTML = guias.length ? guias.map(g => {
        const m = api.getMateria(g.materia_id);
        return `
        <div class="guide-card" onclick="viewMaterialMaestro('${g.id}')" style="cursor:pointer;">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:1rem;">
                <span class="guide-type-badge" style="background:rgba(255,255,255,0.05); padding:0.4rem 0.8rem; border-radius:8px; font-size:0.7rem; font-weight:800;">${m?.icono} ${m?.nombre}</span>
                <button onclick="event.stopPropagation(); handleDelGuia('${g.id}')" style="color:#ef4444; background:transparent; font-size:1.1rem; z-index:10;">🗑️</button>
            </div>
            <h4 style="margin-bottom:1.5rem; font-size:1rem;">${g.titulo}</h4>
            <span class="btn-primary" style="padding:0.7rem; text-align:center; font-size:0.8rem; margin-top:auto;">Previsualizar 👁️</span>
        </div>`;
    }).join('') : '<p style="text-align:center; padding:4rem; color:var(--text-dim); grid-column:1/-1;">Sin recursos publicados.</p>';
    document.getElementById('guidesGridMaestro').style.display = 'grid';
}

function viewMaterialMaestro(id) {
    const g = api.getAllAvisos().length; // no necesita obtener osbre las guias
    const allGuias = [];
    misMaterias.forEach(m => { allGuias.push(...api.getGuiasByMateria(m.id)); });
    const guia = allGuias.find(x => x.id === id);
    if (!guia) return;

    const m = api.getMateria(guia.materia_id);
    renderBreadcrumbsMaestro('view', guia.titulo);

    // Ocultar buscador y panel de creación en vista visor
    document.getElementById('materialSearchWrapperMaestro').style.display = 'none';
    document.getElementById('materialContentLayoutMaestro').style.display = 'block';

    const visorHtml = `
        <div class="viewer-container" style="animation: fadeIn 0.4s ease; grid-column: 1 / -1;">
            <nav style="display:flex; align-items:center; gap:1rem; margin-bottom:2rem; color:var(--text-dim); font-size:0.9rem;">
                <span onclick="renderMaterialMaestro()" style="cursor:pointer;">📚 Gestión de Material</span>
                <span>/</span>
                <span style="color:var(--green); font-weight:800;">Previsualización: ${guia.titulo}</span>
            </nav>

            <div class="table-container" style="padding:3rem; line-height:1.8;">
                <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:3rem; border-bottom:1px solid var(--border); padding-bottom:2rem;">
                    <div>
                        <h2 style="font-size:2rem; margin-bottom:0.5rem;">${guia.titulo}</h2>
                        <p style="color:var(--text-dim);">Materia: ${m.nombre} — Parcial: ${guia.parcial}°</p>
                    </div>
                    <button onclick="renderMaterialMaestro()" class="btn-primary" style="background:rgba(255,255,255,0.05); color:white; border:1px solid var(--border);">✕ Cerrar Vista</button>
                </div>
                <div class="material-content" style="font-size:1.1rem; color:var(--text-muted);">
                    ${guia.contenido || '<p>Previsualización no disponible para este tipo de archivo.</p>'}
                </div>
            </div>
        </div>`;

    document.getElementById('guidesGridMaestro').innerHTML = visorHtml;
    document.getElementById('guidesGridMaestro').style.display = 'block';
}

function handleAddGuia() {
    const mid = document.getElementById('addGuiaMateria').value;
    const par = document.getElementById('addGuiaParcial').value;
    const tit = document.getElementById('addGuiaTitulo').value.trim();
    const tip = document.getElementById('addGuiaTipo').value;
    const url = document.getElementById('addGuiaUrl').value.trim();
    if (!tit || !url) return toast('Completa los campos');
    api.addGuia({ materia_id: mid, parcial: Number(par), titulo: tit, tipo: tip, url: url });
    renderMaterialMaestro();
    toast('Material publicado');
}

function handleDelGuia(id) {
    if (confirm('¿Eliminar recurso?')) { api.deleteGuia(id); renderMaterialMaestro(); toast('Eliminado'); }
}

function renderAvisosMaestro() {
    const avisos = api.getAllAvisos().sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
    document.getElementById('avisosListMaestro').innerHTML = avisos.length ? avisos.map(a => `
        <div class="table-container" style="padding:2.5rem; position:relative;">
            <div style="display:flex; justify-content:space-between; margin-bottom:1.2rem; align-items:flex-start;">
                <div>
                    <h4 style="font-size:1.3rem; margin-bottom:0.2rem;">${a.titulo}</h4>
                    <div style="font-size:0.8rem; color:var(--text-dim);">${new Date(a.fecha).toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' })}</div>
                </div>
                <button onclick="handleDelAviso('${a.id}')" style="background:rgba(239,68,68,0.1); color:#ef4444; padding:0.6rem; border-radius:10px; font-size:1.2rem;" title="Eliminar Aviso">🗑️</button>
            </div>
            <p style="color:var(--text-muted); margin-bottom:1.5rem; line-height:1.8; font-size:1rem;">${a.cuerpo}</p>
            <div style="display:flex; justify-content:space-between; align-items:center;">
                <div style="font-size:0.8rem; color:var(--green); font-weight:800; background:var(--green-glow); padding:0.3rem 0.8rem; border-radius:30px;">
                    📍 Grupo: ${a.grupo_id === 'todos' ? 'Global' : api.getGrupo(a.grupo_id)?.nombre || a.grupo_id}
                </div>
            </div>
        </div>`).join('') : '<p style="text-align:center; padding:4rem; color:var(--text-dim);">No has publicado avisos aún.</p>';
}

function handleDelAviso(id) {
    if (confirm('¿Estás seguro de que deseas eliminar este aviso? Esta acción no se puede deshacer.')) {
        api.deleteAviso(id);
        renderAvisosMaestro();
        toast('Aviso eliminado correctamente');
    }
}

function handleAddAviso() {
    const gid = document.getElementById('avisoGrupo').value;
    const tit = document.getElementById('avisoTitulo').value.trim();
    const cur = document.getElementById('avisoCuerpo').value.trim();
    if (!tit || !cur) return toast('Completa título y mensaje');
    api.addAviso({ autor_id: session.id, grupo_id: gid, titulo: tit, cuerpo: cur });
    renderAvisosMaestro();
    toast('Aviso publicado');
}

// ─── LÓGICA DE BÚSQUEDA Y BREADCRUMBS del MAESTRO ───

function setupMaterialSearchMaestro() {
    const input = document.getElementById('materialSearchInputMaestro');
    const results = document.getElementById('materialSearchResultsMaestro');

    if (!input) return;

    input.addEventListener('input', (e) => {
        const val = e.target.value;
        if (val.length < 2) {
            results.style.display = 'none';
            return;
        }

        const data = api.search(val);
        renderMaterialSearchResultsMaestro(data);
    });

    document.addEventListener('click', (e) => {
        if (!input.contains(e.target) && !results.contains(e.target)) {
            results.style.display = 'none';
        }
    });
}

function renderMaterialSearchResultsMaestro(data) {
    const results = document.getElementById('materialSearchResultsMaestro');
    // Filtrar para que el maestro solo vea lo que le corresponde 
    const misMateriasIds = misMaterias.map(m => m.id);
    const filteredMaterias = data.materias.filter(m => misMateriasIds.includes(m.id));
    const filteredGuias = data.guias.filter(g => misMateriasIds.includes(g.materia_id));

    if (!filteredMaterias.length && !filteredGuias.length) {
        results.innerHTML = '<p style="padding:1rem; color:var(--text-dim); text-align:center; font-size:0.9rem;">No se encontraron resultados en tus materias.</p>';
        results.style.display = 'block';
        return;
    }

    let html = '';
    if (filteredMaterias.length > 0) {
        html += `<div class="search-section"><h3>Mis Materias</h3>`;
        filteredMaterias.forEach(m => {
            html += `
                <div class="search-item" onclick="selectMateriaFromSearchMaestro('${m.id}')">
                    <div class="icon">${m.icono}</div>
                    <div>
                        <strong>${m.nombre}</strong>
                        <div class="meta">${m.grado}° Grado</div>
                    </div>
                </div>`;
        });
        html += `</div>`;
    }

    if (filteredGuias.length > 0) {
        html += `<div class="search-section"><h3>Mis Guías</h3>`;
        filteredGuias.forEach(g => {
            const m = api.getMateria(g.materia_id);
            html += `
                <div class="search-item" onclick="viewMaterialFromSearchMaestro('${g.id}')">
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

function selectMateriaFromSearchMaestro(id) {
    document.getElementById('materialSearchResultsMaestro').style.display = 'none';
    document.getElementById('materialSearchInputMaestro').value = '';
    const filter = document.getElementById('filterGuiaMateria');
    if (filter) {
        filter.value = id;
        renderMaterialMaestro();
    }
}

function viewMaterialFromSearchMaestro(guiaId) {
    document.getElementById('materialSearchResultsMaestro').style.display = 'none';
    document.getElementById('materialSearchInputMaestro').value = '';
    viewMaterialMaestro(guiaId);
}

function renderBreadcrumbsMaestro(currentView = 'list', extra = null) {
    const container = document.getElementById('materialBreadcrumbsMaestro');
    if (!container) return;

    let html = `<button class="breadcrumb-item ${currentView === 'list' && !extra ? 'active' : ''}" onclick="resetMaterialFilterMaestro()">📚 Gestión de Material</button>`;

    const fMid = document.getElementById('filterGuiaMateria')?.value;
    if (fMid) {
        const m = api.getMateria(fMid);
        html += `<span class="breadcrumb-separator">/</span>`;
        html += `<button class="breadcrumb-item ${currentView === 'list' && !extra ? 'active' : ''}" onclick="renderMaterialMaestro()">${m.nombre}</button>`;
    }

    if (extra) {
        html += `<span class="breadcrumb-separator">/</span>`;
        html += `<button class="breadcrumb-item active">${extra}</button>`;
    }

    container.innerHTML = html;
}

function resetMaterialFilterMaestro() {
    const filter = document.getElementById('filterGuiaMateria');
    if (filter) filter.value = "";
    renderMaterialMaestro();
}

function toast(m) {
    const t = document.createElement('div');
    t.style = 'background:var(--green); color:#000; padding:1rem 2rem; border-radius:12px; font-weight:700; box-shadow:0 8px 20px rgba(0,0,0,0.4); animation: slideIn 0.3s ease forwards; margin-bottom:1rem;';
    t.textContent = m;
    const container = document.getElementById('toast-container');
    container.appendChild(t);
    setTimeout(() => { t.style.animation = 'fadeOut 0.3s ease forwards'; setTimeout(() => t.remove(), 300); }, 3000);
}

const styles = document.createElement('style');
styles.innerHTML = `
@keyframes slideIn { from { opacity: 0; transform: translateX(50px); } to { opacity: 1; transform: translateX(0); } }
@keyframes fadeOut { from { opacity: 1; transform: translateX(0); } to { opacity: 0; transform: translateX(50px); } }
`;
document.head.appendChild(styles);
