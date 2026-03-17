

document.addEventListener('DOMContentLoaded', () => {
    // DOM elemntos
    const appContent = document.getElementById('app-content');
    const breadcrumbsContainer = document.getElementById('breadcrumbs');
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    const yearSpan = document.getElementById('year');

    // año
    yearSpan.textContent = new Date().getFullYear();

    // estado
    let currentPath = [];

    // iniciar App
    function init() {
        renderCarreras();
        setupSearch();
    }


    function renderBreadcrumbs() {
        breadcrumbsContainer.innerHTML = '';

        // boton inicio
        const homeBtn = document.createElement('button');
        homeBtn.className = `breadcrumb-item ${currentPath.length === 0 ? 'active' : ''}`;
        homeBtn.textContent = 'Carreras';
        homeBtn.onclick = () => renderCarreras();
        breadcrumbsContainer.appendChild(homeBtn);

        currentPath.forEach((step, index) => {
            // Separador
            const sep = document.createElement('span');
            sep.className = 'breadcrumb-separator';
            sep.innerHTML = '&#10095;'; // > symbol
            breadcrumbsContainer.appendChild(sep);

            // boton paso
            const stepBtn = document.createElement('button');
            const isActive = index === currentPath.length - 1;
            stepBtn.className = `breadcrumb-item ${isActive ? 'active' : ''}`;
            stepBtn.textContent = step.nombre;
            stepBtn.onclick = step.action;
            breadcrumbsContainer.appendChild(stepBtn);
        });
    }

    function renderCarreras() {
        currentPath = [];
        renderBreadcrumbs();
        hideSearchOverlays();

        const carreras = api.getCarreras();
        const grid = document.createElement('div');
        grid.className = 'grid-container';

        carreras.forEach(c => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <div class="card-icon">${c.icono}</div>
                <div class="card-title">${c.nombre}</div>
            `;
            card.onclick = () => renderCuatrimestres(c.id);
            grid.appendChild(card);
        });

        appContent.innerHTML = '';
        appContent.appendChild(grid);
    }

    function renderCuatrimestres(carreraId) {
        const carrera = api.getCarrera(carreraId);
        currentPath = [
            { nombre: carrera.nombre, action: () => renderCuatrimestres(carreraId) }
        ];
        renderBreadcrumbs();
        hideSearchOverlays();

        const cuatrimestres = api.getCuatrimestresByCarrera(carreraId);
        const grid = document.createElement('div');
        grid.className = 'grid-container';

        cuatrimestres.forEach(cu => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <div class="card-icon">📅</div>
                <div class="card-title">${cu.nombre}</div>
            `;
            card.onclick = () => renderMaterias(cu.id, carrera);
            grid.appendChild(card);
        });

        appContent.innerHTML = '';
        appContent.appendChild(grid);
    }

    function renderMaterias(cuatrimestreId, carrera) {
        const cuatrimestre = api.getCuatrimestre(cuatrimestreId);
        // Si venimos directo de busqueda 'carrera' puede no estar 
        const carreraObj = carrera || api.getCarrera(cuatrimestre.carrera_id);

        currentPath = [
            { nombre: carreraObj.nombre, action: () => renderCuatrimestres(carreraObj.id) },
            { nombre: cuatrimestre.nombre, action: () => renderMaterias(cuatrimestreId, carreraObj) }
        ];
        renderBreadcrumbs();
        hideSearchOverlays();

        const materias = api.getMateriasByCuatrimestre(cuatrimestreId);
        const grid = document.createElement('div');
        grid.className = 'grid-container';

        materias.forEach(m => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <div class="card-icon">${m.icono}</div>
                <div class="card-title">${m.nombre}</div>
            `;
            card.onclick = () => renderGuias(m.id, cuatrimestre, carreraObj);
            grid.appendChild(card);
        });

        appContent.innerHTML = '';
        appContent.appendChild(grid);
    }

    function renderGuias(materiaId, cuatrimestre, carrera) {
        const materia = api.getMateria(materiaId);

        // Resolver dependencias 
        const activeCuatrimestre = cuatrimestre || api.getCuatrimestre(materia.cuatrimestre_id);
        const activeCarrera = carrera || api.getCarrera(activeCuatrimestre.carrera_id);

        currentPath = [
            { nombre: activeCarrera.nombre, action: () => renderCuatrimestres(activeCarrera.id) },
            { nombre: activeCuatrimestre.nombre, action: () => renderMaterias(activeCuatrimestre.id, activeCarrera) },
            { nombre: materia.nombre, action: () => renderGuias(materiaId, activeCuatrimestre, activeCarrera) }
        ];
        renderBreadcrumbs();
        hideSearchOverlays();

        const guias = api.getGuiasByMateria(materiaId);
        const container = document.createElement('div');
        container.className = 'guides-container';

        // Categorias
        const quizzes = guias.filter(g => g.tipo === 'quiz');
        const guiasList = guias.filter(g => g.tipo === 'guia');
        const finales = guias.filter(g => g.tipo === 'final');

        const createCategoryBlock = (title, items, icon, colorClass, subtitle) => {
            if (items.length === 0) return '';

            const htmlItems = items.map(item => `
                <div class="guide-item">
                    <span class="badge ${item.tipo}">${item.tipo}</span>
                    <h4>${item.titulo}</h4>
                    <a href="${item.link_google_drive}" target="_blank" class="open-btn">
                        <span>Abrir Link en Drive</span> ↗
                    </a>
                </div>
            `).join('');

            return `
                <div class="guide-category">
                    <div class="category-header">
                        ${icon} <h3>${title}</h3> 
                        <span style="font-size: 0.85rem; color: #6B7280; margin-left: auto;">${subtitle}</span>
                    </div>
                    <div class="guides-list">
                        ${htmlItems}
                    </div>
                </div>
            `;
        };

        container.innerHTML =
            createCategoryBlock("Quizzes", quizzes, "📋", "quiz", "Intentos ilimitados") +
            createCategoryBlock("Guías de Estudio", guiasList, "📖", "guia", "Intentos ilimitados") +
            createCategoryBlock("Exámenes Finales", finales, "🎯", "final", "Máximo 3 intentos");

        if (guias.length === 0) {
            container.innerHTML = '<p style="text-align:center; padding: 2rem; color: var(--text-muted);">No hay guías disponibles para esta materia.</p>';
        }

        appContent.innerHTML = '';
        appContent.appendChild(container);
    }

    // --- Busqueda ---

    function setupSearch() {
        searchInput.addEventListener('input', (e) => {
            const val = e.target.value;
            if (val.length < 2) {
                searchResults.style.display = 'none';
                return;
            }

            const results = api.search(val);
            renderSearchResults(results);
        });

        // Ocultar resultados si se hace click fuera
        document.addEventListener('click', (e) => {
            if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
                searchResults.style.display = 'none';
            }
        });
    }

    function renderSearchResults(results) {
        if (results.materias.length === 0 && results.guias.length === 0) {
            searchResults.innerHTML = '<p style="padding: 1rem; color: var(--text-muted); text-align: center;">No se encontraron resultados.</p>';
            searchResults.style.display = 'block';
            return;
        }

        let html = '';

        if (results.materias.length > 0) {
            html += `<div class="search-section">
                        <h3>Materias Encontradas</h3>`;
            results.materias.forEach(m => {
                html += `
                    <div class="search-item" data-type="materia" data-id="${m.id}">
                        <span class="icon">${m.icono}</span>
                        <div>
                            <strong>${m.nombre}</strong>
                        </div>
                    </div>`;
            });
            html += `</div>`;
        }

        if (results.guias.length > 0) {
            html += `<div class="search-section">
                        <h3>Guías Encontradas</h3>`;
            results.guias.forEach(g => {
                const mat = api.getMateria(g.materia_id);
                html += `
                    <div class="search-item" data-type="guia" data-id="${g.materia_id}">
                        <span class="icon">📄</span>
                        <div>
                            <strong>${g.titulo}</strong>
                            <div style="font-size: 0.8rem; color: var(--text-muted);">En materia: ${mat.nombre}</div>
                        </div>
                    </div>`;
            });
            html += `</div>`;
        }

        searchResults.innerHTML = html;
        searchResults.style.display = 'block';

        //  
        const items = searchResults.querySelectorAll('.search-item');
        items.forEach(item => {
            item.addEventListener('click', () => {
                const type = item.getAttribute('data-type');
                const id = parseInt(item.getAttribute('data-id'));

                if (type === 'materia' || type === 'guia') {
                    // Ambos navegan a la vista de la materia
                    renderGuias(id);
                }
            });
        });
    }

    function hideSearchOverlays() {
        searchResults.style.display = 'none';
        searchInput.value = '';
    }

    // Start
    init();
});
