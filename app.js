/**
 * Experiencias Tarragona - App Logic
 * Marketplace de experiencias locales
 */

// Datos de experiencias (simulados para MVP)
const experiences = [
    {
        id: 1,
        title: "Visita exclusiva Celler Capçanes + cata premium",
        category: "vino",
        categoryLabel: "🍷 Vino",
        rating: 4.9,
        reviews: 127,
        duration: "3 horas",
        maxPeople: 8,
        price: 45,
        image: "🍇",
        badge: "🔥 Más popular",
        description: "Descubre la bodega cooperativa del Priorato. Cata de 5 vinos incluyendo la colección Taller de Terroirs."
    },
    {
        id: 2,
        title: "Tarraco Romana: tour privado con arqueólogo",
        category: "historia",
        categoryLabel: "🏛️ Historia",
        rating: 4.8,
        reviews: 89,
        duration: "4 horas",
        maxPeople: 6,
        price: 55,
        image: "🏛️",
        badge: "✨ Nueva",
        description: "Anfiteatro, circo romano y murallas con un arqueólogo oficial. Acceso a zonas restringidas."
    },
    {
        id: 3,
        title: "Puesta de sol en velero por la Costa Dorada",
        category: "nautica",
        categoryLabel: "⚓ Náutica",
        rating: 5.0,
        reviews: 64,
        duration: "2.5 horas",
        maxPeople: 10,
        price: 65,
        image: "⛵",
        badge: null,
        description: "Salida desde Cambrils. Cava y tapas a bordo mientras el sol se pone sobre el Mediterráneo."
    },
    {
        id: 4,
        title: "Clase de cocina: arroz caldoso de langosta",
        category: "gastronomia",
        categoryLabel: "🍴 Gastronomía",
        rating: 4.7,
        reviews: 156,
        duration: "5 horas",
        maxPeople: 6,
        price: 85,
        image: "🍳",
        badge: null,
        description: "Aprende con un chef del restaurante familiar más antiguo de Cambrils. Mercado + cocina + comida."
    },
    {
        id: 5,
        title: "Ruta ebike: de Tarragona a la playa Waikiki",
        category: "aventura",
        categoryLabel: "🌊 Aventura",
        rating: 4.9,
        reviews: 203,
        duration: "4 horas",
        maxPeople: 8,
        price: 35,
        image: "🚴",
        badge: null,
        description: "Descubre calas secretas en bicicleta eléctrica. Parada para baño y picnic con productos locales."
    },
    {
        id: 6,
        title: "Castellers: entrena con la colla local",
        category: "cultura",
        categoryLabel: "🏛️ Cultura",
        rating: 5.0,
        reviews: 42,
        duration: "3 horas",
        maxPeople: 12,
        price: 30,
        image: "🎭",
        badge: "⚡ Solo 3 plazas",
        description: "Vive la tradición de los castellers desde dentro. Entrenamiento + historia + chimenea (cena grupal)."
    }
];

// Estado
let currentFilter = 'all';
let bookingModal = null;

// DOM Elements
document.addEventListener('DOMContentLoaded', () => {
    initFilters();
    initButtons();
    initAnimations();
    loadStats();
});

// Inicializar filtros
function initFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remover active de todos
            filterBtns.forEach(b => b.classList.remove('active'));
            // Añadir active al clickeado
            btn.classList.add('active');;
            
            // Obtener categoría
            const category = btn.textContent.toLowerCase();
            
            if (category.includes('todas')) {
                currentFilter = 'all';
            } else if (category.includes('vino')) {
                currentFilter = 'vino';
            } else if (category.includes('historia')) {
                currentFilter = 'historia';
            } else if (category.includes('naturaleza') || category.includes('aventura')) {
                currentFilter = 'aventura';
            } else if (category.includes('náutica')) {
                currentFilter = 'nautica';
            }
            
            filterExperiences(currentFilter);
        });
    });
}

// Filtrar experiencias
function filterExperiences(category) {
    const cards = document.querySelectorAll('.experience-card');
    
    cards.forEach((card, index) => {
        const experience = experiences[index];
        
        if (category === 'all' || experience.category === category) {
            card.style.display = 'block';
            card.style.animation = 'fadeIn 0.4s ease';
        } else {
            card.style.display = 'none';
        }
    });
}

// Inicializar botones
function initButtons() {
    // Botones "Ver detalles"
    const detailBtns = document.querySelectorAll('.btn-card');
    detailBtns.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            const exp = experiences[index];
            showBookingModal(exp);
        });
    });
    
    // Botón principal CTA
    const ctaBtns = document.querySelectorAll('.btn-large');
    ctaBtns.forEach(btn => {
        if (btn.textContent.includes('Explorar')) {
            btn.addEventListener('click', () => {
                document.getElementById('experiencias').scrollIntoView({ behavior: 'smooth' });
            });
        }
    });
}

// Mostrar modal de reserva (simulado)
function showBookingModal(experience) {
    // Crear modal si no existe
    if (!document.getElementById('booking-modal')) {
        createModal();
    }
    
    const modal = document.getElementById('booking-modal');
    const modalContent = modal.querySelector('.modal-content');
    
    modalContent.innerHTML = `
        <div class="modal-header">
            <h3>🗓️ Reservar: ${experience.title}</h3>
            <button class="modal-close">&times;</button>
        </div>
        <div class="modal-body">
            <p><strong>Precio:</strong> €${experience.price}/persona</p>
            <p><strong>Duración:</strong> ${experience.duration}</p>
            <p><strong>Máximo:</strong> ${experience.maxPeople} personas</p>
            
            <form class="booking-form">
                <div class="form-group">
                    <label>Fecha</label>
                    <input type="date" class="form-input" min="${new Date().toISOString().split('T')[0]}">
                </div>
                <div class="form-group">
                    <label>Número de personas</label>
                    <select class="form-input">
                        ${Array.from({length: experience.maxPeople}, (_, i) => 
                            `<option value="${i+1}">${i+1} persona${i > 0 ? 's' : ''}</option>`
                        ).join('')}
                    </select>
                </div>
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" class="form-input" placeholder="tu@email.com">
                </div>
                <button type="submit" class="btn-primary btn-large" style="width: 100%">
                    Solicitar reserva
                </button>
            </form>
            
            <p class="modal-note">💡 El proveedor confirmará tu reserva en menos de 24h</p>
        </div>
    `;
    
    // Estilos del modal
    if (!document.getElementById('modal-styles')) {
        const styles = document.createElement('style');
        styles.id = 'modal-styles';
        styles.textContent = `
            .modal-overlay {
                position: fixed;
                top: 0; left: 0; right: 0; bottom: 0;
                background: rgba(0,0,0,0.5);
                display: flex;
                justify-content: center;
                align-items: center;
                z-index: 1000;
                animation: fadeIn 0.3s ease;
            }
            .modal-content {
                background: white;
                border-radius: 16px;
                width: 90%;
                max-width: 480px;
                max-height: 90vh;
                overflow-y: auto;
                animation: slideUp 0.3s ease;
            }
            .modal-header {
                padding: 24px 24px 0;
                display: flex;
                justify-content: space-between;
                align-items: center;
            }
            .modal-header h3 {
                font-size: 18px;
                margin: 0;
            }
            .modal-close {
                background: none;
                border: none;
                font-size: 28px;
                cursor: pointer;
                color: #767676;
            }
            .modal-body {
                padding: 24px;
            }
            .booking-form {
                margin-top: 20px;
            }
            .form-group {
                margin-bottom: 16px;
            }
            .form-group label {
                display: block;
                font-size: 13px;
                font-weight: 600;
                margin-bottom: 6px;
                color: #484848;
            }
            .form-input {
                width: 100%;
                padding: 12px 16px;
                border: 1px solid #ddd;
                border-radius: 8px;
                font-size: 15px;
                font-family: inherit;
            }
            .form-input:focus {
                outline: none;
                border-color: #ff5a5f;
            }
            .modal-note {
                text-align: center;
                color: #767676;
                font-size: 13px;
                margin-top: 16px;
            }
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            @keyframes slideUp {
                from { transform: translateY(20px); opacity: 0; }
                to { transform: translateY(0); opacity: 1; }
            }
        `;
        document.head.appendChild(styles);
    }
    
    modal.style.display = 'flex';
    
    // Cerrar modal
    modal.querySelector('.modal-close').addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
    
    // Submit form
    modal.querySelector('.booking-form').addEventListener('submit', (e) => {
        e.preventDefault();
        alert(`🎉 ¡Solicitud enviada!\\n\\nEl proveedor de "${experience.title}" te contactará pronto para confirmar tu reserva.`);
        closeModal();
    });
}

function createModal() {
    const modal = document.createElement('div');
    modal.id = 'booking-modal';
    modal.className = 'modal-overlay';
    modal.style.display = 'none';
    modal.innerHTML = '<div class="modal-content"></div>';
    document.body.appendChild(modal);
}

function closeModal() {
    const modal = document.getElementById('booking-modal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// Animaciones
function initAnimations() {
    // Animación de entrada para cards
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.experience-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });
}

// Cargar estadísticas
function loadStats() {
    // Simular contador de viajeros felices creciendo
    const statNumber = document.querySelector('.stat-number');
    if (statNumber && statNumber.textContent.includes('500')) {
        let count = 500;
        setInterval(() => {
            if (Math.random() > 0.7) {
                count++;
                statNumber.textContent = count + '+';
            }
        }, 10000); // Cada 10 segundos
    }
}

// Funciones para analytics (simulado)
function trackEvent(eventName, data) {
    console.log('[Analytics]', eventName, data);
    // Aquí se conectaría con Google Analytics, Mixpanel, etc.
}

// Exportar para uso global
window.ExperienciasTarragona = {
    experiences,
    filterExperiences,
    trackEvent
};
