// Property Search Function
function searchProperties() {
    const type = document.getElementById('propertyType').value;
    const location = document.getElementById('location').value;
    const budget = document.getElementById('budget').value;
    
    const cards = document.querySelectorAll('.property-card');
    let visibleCount = 0;
    
    cards.forEach(card => {
        const cardType = card.dataset.type;
        const cardLocation = card.dataset.location;
        const cardPrice = parseInt(card.dataset.price);
        
        let showCard = true;
        
        if (type && cardType !== type) showCard = false;
        if (location && cardLocation !== location) showCard = false;
        if (budget && cardPrice > parseInt(budget)) showCard = false;
        
        if (showCard) {
            card.style.display = 'block';
            visibleCount++;
        } else {
            card.style.display = 'none';
        }
    });
    
    // Show message if no results
    const grid = document.getElementById('propertiesGrid');
    const existingMessage = grid.querySelector('.no-results');
    if (existingMessage) existingMessage.remove();
    
    if (visibleCount === 0) {
        const message = document.createElement('div');
        message.className = 'no-results col-span-full text-center py-12';
        message.innerHTML = `
            <p class="text-gray-500 text-lg">Aucune propriété ne correspond à vos critères.</p>
            <button onclick="resetSearch()" class="mt-4 text-primary hover:underline">Réinitialiser la recherche</button>
        `;
        grid.appendChild(message);
    }
}

// Reset Search
function resetSearch() {
    document.getElementById('propertyType').value = '';
    document.getElementById('location').value = '';
    document.getElementById('budget').value = '';
    searchProperties();
}

// Show Property Details
function showPropertyDetails(propertyId) {
    const properties = {
        'villa-luxe': {
            title: 'Villa de Luxe - Les Almadies',
            description: 'Magnifique villa contemporaine avec piscine, jardin paysager et vue imprenable sur l\'océan.',
            features: ['Piscine privée', 'Jardin 2000m²', 'Garage 2 voitures', 'Système de sécurité', 'Climatisation']
        },
        'appartement-moderne': {
            title: 'Appartement Moderne - Plateau',
            description: 'Appartement haut standing au cœur du Plateau avec vue panoramique sur la ville.',
            features: ['Ascenseur', 'Parking souterrain', 'Gardien 24/7', 'Proche commerces', 'Balcon']
        },
        'terrain': {
            title: 'Terrain Constructible - Ouest Foire',
            description: 'Beau terrain plat et viabilisé, idéal pour construire votre villa de rêve.',
            features: ['Titre foncier', 'Viabilisé (eau/élec)', 'Clôturé', 'Accès pavé', 'Zone résidentielle']
        },
        'villa-familiale': {
            title: 'Villa Familiale - Mermoz',
            description: 'Belle villa familiale spacieuse avec grand jardin, parfaite pour une famille.',
            features: ['Jardin 1500m²', 'Terrasse', 'Cuisine équipée', 'Chambre parentale', 'Bureau']
        },
        'bureaux': {
            title: 'Bureaux Premium - Plateau',
            description: 'Espaces de bureaux modernes et lumineux au centre d\'affaires de Dakar.',
            features: ['Open space', 'Salle de réunion', 'Cuisine', 'Fibre optique', 'Parking']
        },
        'studio': {
            title: 'Studio Meublé - Sacré-Cœur',
            description: 'Studio entièrement meublé, idéal pour étudiant ou jeune actif.',
            features: ['Meublé', 'Cuisine équipée', 'Salle de bain', 'Internet inclus', 'Proche transport']
        }
    };
    
    const property = properties[propertyId];
    if (property) {
        alert(`${property.title}\n\n${property.description}\n\nCaractéristiques:\n${property.features.map(f => '• ' + f).join('\n')}\n\nContactez-nous pour plus d'informations !`);
    }
}

// Handle Contact Form
function handleContact(event) {
    event.preventDefault();
    alert('Merci pour votre message ! Notre équipe vous contactera dans les plus brefs délais.');
    event.target.reset();
}

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('nav');
    if (window.scrollY > 50) {
        navbar.classList.add('shadow-xl');
    } else {
        navbar.classList.remove('shadow-xl');
    }
});

// Animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.property-card');
    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `opacity 0.5s ease ${index * 0.1}s, transform 0.5s ease ${index * 0.1}s`;
        observer.observe(el);
    });
});
