/**
 * etilo netflix
 */

document.addEventListener('DOMContentLoaded', () => {

    // --- año ---
    document.getElementById('year').textContent = new Date().getFullYear();

    // --- scroll ---
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- CARRERAS---
    const imgStudent = "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=600";
    const imgLaptop = "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=600";
    const imgLab = "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=600";
    const imgBusiness = "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=600";
    const imgLaw = "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=600";
    const imgDesign = "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=600";
    const imgMarketing = "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600";
    const imgEnergy = "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&q=80&w=600";
    const imgCivil = "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=600";
    const imgSocial = "https://images.unsplash.com/photo-1611926653458-09294b3142bf?auto=format&fit=crop&q=80&w=600";
    const imgGastro = "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=600";

    const careers = {
        tsu: [
            { title: "T.S.U. en Asistencia Administrativa y Herramientas Digitales", desc: "Gestión de oficinas y herramientas digitales empresariales.", img: imgBusiness },
            { title: "T.S.U. en Estrategias de Social Media y Contenidos Digitales", desc: "Creación y gestión de contenido para redes sociales.", img: imgSocial },
            { title: "T.S.U. en Inglés para Entornos Profesionales y Empresariales", desc: "Inglés aplicado a los negocios y entornos corporativos.", img: imgStudent },
            { title: "T.S.U. en Lengua Inglesa", desc: "Dominio avanzado de la lengua inglesa.", img: imgStudent },
            { title: "T.S.U. de la Información", desc: "Gestión y análisis de información digital.", img: imgLaptop },
        ],
        licEjecutiva: [
            { title: "Lic. en Administración de Empresas", desc: "Gestión y liderazgo de organizaciones empresariales.", img: imgBusiness },
            { title: "Lic. en Contaduría Pública", desc: "Finanzas corporativas, fiscales y auditoría.", img: imgBusiness },
            { title: "Lic. en Criminología y Criminalista", desc: "Ciencias penales, investigación y seguridad.", img: imgLaw },
            { title: "Lic. en Derecho", desc: "Marco legal, juicio oral y litigio estratégico.", img: imgLaw },
            { title: "Lic. en Logística y Aduanas", desc: "Cadena de suministro y comercio exterior.", img: imgBusiness },
            { title: "Lic. en Recursos Humanos", desc: "Gestión del talento humano en las organizaciones.", img: imgStudent },
        ],
        licOnline: [
            { title: "Lic. en Administración", desc: "Liderazgo corporativo organizacional.", img: imgBusiness },
            { title: "Lic. en Contaduría Pública", desc: "Finanzas corporativas y estrategias fiscales.", img: imgBusiness },
            { title: "Lic. en Derecho", desc: "Marco legal y asesoría jurídica.", img: imgLaw },
            { title: "Lic. en Diseño Gráfico", desc: "Creatividad, identidad visual y comunicación.", img: imgDesign },
            { title: "Lic. en Interpretación del Arte", desc: "Análisis, crítica e historia del arte.", img: imgDesign },
            { title: "Lic. en Logística y Aduanas", desc: "Gestión de importaciones, exportaciones y aduanas.", img: imgBusiness },
            { title: "Lic. en Mercadotecnia", desc: "Estrategias de venta y posicionamiento de marca.", img: imgMarketing },
            { title: "Lic. en Recursos Humanos", desc: "Capital humano y cultura organizacional.", img: imgStudent },
            { title: "Lic. en Turismo", desc: "Desarrollo y dirección de proyectos turísticos.", img: imgGastro },
        ],
        ingEjecutiva: [
            { title: "Ing. Gestión Empresarial", desc: "Optimización de procesos y gestión de negocios.", img: imgBusiness },
            { title: "Ing. Industrial y Administrativa", desc: "Mejora continua y administración industrial.", img: imgLab },
            { title: "Ing. Industrial y de Sistemas", desc: "Sistemas productivos y automatización.", img: imgLab },
            { title: "Ing. en Manufactura", desc: "Procesos de producción y control de calidad.", img: imgLab },
            { title: "Ing. en Sistemas", desc: "Desarrollo e implementación de sistemas informáticos.", img: imgLaptop },
            { title: "Ing. en Software", desc: "Arquitectura, desarrollo y despliegue de software.", img: imgLaptop },
        ],
        ingOnline: [
            { title: "Ing. Agroindustrial y Alimentos", desc: "Producción y procesamiento de alimentos.", img: imgEnergy },
            { title: "Ing. Ambiental y Diseño de Energías Renovables", desc: "Sostenibilidad, renovables y medio ambiente.", img: imgEnergy },
            { title: "Ing. Eléctrica", desc: "Sistemas eléctricos de potencia y control.", img: imgLab },
            { title: "Ing. Gestión Empresarial", desc: "Dirección estratégica y procesos de negocios.", img: imgBusiness },
            { title: "Ing. Industrial", desc: "Optimización de procesos industriales.", img: imgLab },
            { title: "Ing. en Manufactura", desc: "Control de producción y calidad industrial.", img: imgLab },
            { title: "Ing. Seguridad Cibernética", desc: "Protección de sistemas y redes informáticas.", img: imgLaptop },
            { title: "Ing. en Sistemas", desc: "Redes e infraestructura de sistemas.", img: imgLaptop },
        ],
        especialidades: [
            { title: "Criminología y Criminalista", desc: "Profundiza en ciencias penales y criminalística.", img: imgLaw },
            { title: "Derecho Corporativo", desc: "Derecho empresarial, contratos y negociación.", img: imgLaw },
        ],
    };

    // --- CARRUSEL---
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {
        if (index >= slides.length) currentSlide = 0;
        else if (index < 0) currentSlide = slides.length - 1;
        else currentSlide = index;

        slides.forEach(s => s.classList.remove('active'));
        dots.forEach(d => d.classList.remove('active'));

        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }

    function nextSlide() { showSlide(currentSlide + 1); }
    function prevSlide() { showSlide(currentSlide - 1); }

    window.nextHeroSlide = () => { nextSlide(); resetInterval(); };
    window.prevHeroSlide = () => { prevSlide(); resetInterval(); };
    window.goToHeroSlide = (index) => { showSlide(index); resetInterval(); };

    function resetInterval() {
        clearInterval(slideInterval);
        slideInterval = setInterval(nextSlide, 5000);
    }

    resetInterval();

    // ---  ---
    function renderSliders() {
        populateCarousel('tsu-carousel', careers.tsu);
        populateCarousel('lic-ejecutiva-carousel', careers.licEjecutiva);
        populateCarousel('lic-online-carousel', careers.licOnline);
        populateCarousel('ing-ejecutiva-carousel', careers.ingEjecutiva);
        populateCarousel('ing-online-carousel', careers.ingOnline);
        populateCarousel('esp-carousel', careers.especialidades);
    }

    function populateCarousel(containerId, items) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const track = container.querySelector('.carousel-track');
        track.innerHTML = '';

        items.forEach(item => {
            const card = document.createElement('div');
            card.className = 'career-card';
            card.innerHTML = `
                <div class="career-img-container">
                    <img src="${item.img}" alt="${item.title}" loading="lazy">
                </div>
                <div class="career-card-content">
                    <h4>${item.title}</h4>
                    <p>${item.desc}</p>
                    <div class="card-cta">Ver detalles →</div>
                </div>
            `;
            // Solo el enlace "Plataforma" del navbar redirige a la plataforma
            track.appendChild(card);
        });

        setupCarouselArrows(container);
    }

    function setupCarouselArrows(container) {
        const track = container.querySelector('.carousel-track');
        const prevBtn = container.querySelector('.prev-btn');
        const nextBtn = container.querySelector('.next-btn');

        //
        const scrollAmount = 350;

        prevBtn.addEventListener('click', () => {
            track.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        });

        nextBtn.addEventListener('click', () => {
            track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        });


        container.addEventListener('mousemove', (e) => {
            const rect = container.getBoundingClientRect();
            const mouseX = e.clientX - rect.left;
            const containerWidth = rect.width;

            const edgeThreshold = containerWidth * 0.20;

            let scrollSpeed = 0;
            const maxSpeed = 15; //MAS PIXELES POR FRAME

            if (mouseX < edgeThreshold) {
                const intensity = 1 - (mouseX / edgeThreshold);
                scrollSpeed = -intensity * maxSpeed;
            } else if (mouseX > containerWidth - edgeThreshold) {
                const intensity = (mouseX - (containerWidth - edgeThreshold)) / edgeThreshold;
                scrollSpeed = intensity * maxSpeed;
            }

            if (scrollSpeed !== 0) {
                track.scrollLeft += scrollSpeed;
            }
        });
    }

    renderSliders();
});


window.toggleChat = function () {
    const overlay = document.getElementById('chatOverlay');
    overlay.classList.toggle('active');
    if (overlay.classList.contains('active')) {
        document.getElementById('chatInput').focus();
    }
};

window.openChat = function () {
    const overlay = document.getElementById('chatOverlay');
    if (!overlay.classList.contains('active')) {
        overlay.classList.add('active');
        document.getElementById('chatInput').focus();
    }
};

window.handleChatEnter = function (e) {
    if (e.key === 'Enter') {
        sendChatMessage();
    }
};

window.sendChatMessage = function () {
    const input = document.getElementById('chatInput');
    const msg = input.value.trim();
    if (!msg) return;

    appendMessage(msg, 'user-msg', true);
    input.value = '';

    setTimeout(() => {
        const botResponse = getAIResponse(msg.toLowerCase());
        appendMessage(botResponse, 'bot-msg', false);
    }, 1000);
};

function appendMessage(text, className, isUser) {
    const chatBody = document.getElementById('chatBody');

    if (isUser) {
        const wrapper = document.createElement('div');
        wrapper.className = 'user-msg-container';
        const msgDiv = document.createElement('div');
        msgDiv.className = `chat-msg ${className}`;
        msgDiv.textContent = text;
        wrapper.appendChild(msgDiv);
        chatBody.appendChild(wrapper);
    } else {
        const wrapper = document.createElement('div');
        wrapper.className = 'bot-start';
        wrapper.innerHTML = `
            <div class="bot-avatar">C</div>
            <div class="chat-msg ${className}">${text}</div>
        `;
        chatBody.appendChild(wrapper);
    }

}

function getAIResponse(msg) {
    if (msg.includes('costo') || msg.includes('precio') || msg.includes('mensualidad') || msg.includes('pagar')) {
        return "Nuestras cuotas son accesibles y varían según la carrera. Por ejemplo, las Licenciaturas tienen mensualidades desde \$1,500 MXN. ¿Te interesa alguna carrera en específico?";
    }
    if (msg.includes('hola') || msg.includes('buen dia') || msg.includes('buenas')) {
        return "¡Hola! Qué gusto saludarte. ¿Cómo te puedo asistir hoy?";
    }
    if (msg.includes('inscrip')) {
        return "Las inscripciones están abiertas. Necesitas tu Acta de Nacimiento, CURP y Certificado de Bachillerato. Todo el proceso se puede iniciar en línea en esta web. ¿Tienes tus documentos listos?";
    }
    if (msg.includes('carrera') || msg.includes('licenciatura') || msg.includes('ingenieria') || msg.includes('tsu')) {
        return "Ofrecemos T.S.U., Licenciaturas e Ingenierías. Puedes revisar el catálogo completo tipo Netflix en nuestra página principal. Todas tienen reconocimiento de validez SEP oficial.";
    }
    return "Esa es una excelente pregunta. Por favor déjanos tu correo electrónico o entra a la Plataforma para que te enviemos información más detallada.";
}
