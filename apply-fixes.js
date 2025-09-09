// Script pour appliquer les corrections header et espacements

// Fonction pour injecter le CSS de correction
function applyHeaderAndSpacingFixes() {
    // Créer un élément link pour le CSS de correction
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = './header-spacing-fixes.css';
    
    // Ajouter au head si pas déjà présent
    if (!document.querySelector('link[href="./header-spacing-fixes.css"]')) {
        document.head.appendChild(link);
    }
    
    // Corrections directes via JavaScript
    const header = document.querySelector('header');
    if (header) {
        header.style.position = 'relative';
        header.style.background = 'transparent';
        header.style.backdropFilter = 'none';
    }
    
    // Corrections des espacements
    const sections = ['#nouveaute', '#playlists', '#tournee', '#merch', '#contact'];
    sections.forEach(selector => {
        const section = document.querySelector(selector);
        if (section) {
            section.style.margin = '0';
            section.style.padding = '4rem 1.5rem';
        }
    });
    
    // Hero section spécifique
    const heroSection = document.querySelector('#hero-section');
    if (heroSection) {
        heroSection.style.margin = '0';
        heroSection.style.padding = '0';
    }
    
    console.log('✅ Corrections header et espacements appliquées');
}

// Appliquer les corrections au chargement
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyHeaderAndSpacingFixes);
} else {
    applyHeaderAndSpacingFixes();
}

// Exporter pour utilisation externe
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { applyHeaderAndSpacingFixes };
}