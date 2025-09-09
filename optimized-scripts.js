// Scripts optimisés et minifiés pour le site Shimzo

// Optimisation du chargement des images avec Intersection Observer
const lazyImages = document.querySelectorAll('img[loading="lazy"]');
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src || img.src;
            img.classList.remove('lazy');
            observer.unobserve(img);
        }
    });
});

lazyImages.forEach(img => imageObserver.observe(img));

// Optimisation des vidéos avec lazy loading
const lazyVideos = document.querySelectorAll('video');
const videoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const video = entry.target;
            if (video.dataset.src) {
                video.src = video.dataset.src;
                video.load();
            }
            if (video.hasAttribute('autoplay')) {
                video.play().catch(() => {});
            }
        } else {
            entry.target.pause();
        }
    });
});

lazyVideos.forEach(video => videoObserver.observe(video));

// Optimisation des animations avec requestAnimationFrame
let ticking = false;
function updateAnimations() {
    // Optimisation des particules
    const particles = document.querySelectorAll('.particles-container');
    particles.forEach(container => {
        if (!container.dataset.initialized) {
            container.dataset.initialized = 'true';
            // Réduire le nombre de particules sur mobile
            const isMobile = window.innerWidth < 768;
            const particleCount = isMobile ? 20 : 50;
            // Logique des particules optimisée
        }
    });
    ticking = false;
}

function requestTick() {
    if (!ticking) {
        requestAnimationFrame(updateAnimations);
        ticking = true;
    }
}

// Optimisation du scroll
let scrollTimeout;
window.addEventListener('scroll', () => {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(requestTick, 16);
}, { passive: true });

// Optimisation du redimensionnement
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        // Recalculer les dimensions si nécessaire
        lazyImages.forEach(img => {
            if (img.complete) {
                img.style.contentVisibility = 'visible';
            }
        });
    }, 250);
}, { passive: true });

// Préchargement conditionnel des ressources
if ('connection' in navigator) {
    const connection = navigator.connection;
    if (connection.effectiveType === '4g' && !connection.saveData) {
        // Précharger les ressources supplémentaires sur les bonnes connexions
        const criticalResources = [
            './section nouveauté.png'
        ];
        
        criticalResources.forEach(src => {
            const link = document.createElement('link');
            link.rel = 'prefetch';
            link.href = src;
            document.head.appendChild(link);
        });
    }
}

// Optimisation des iframes Spotify
const spotifyIframes = document.querySelectorAll('iframe[src*="spotify"]');
const iframeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const iframe = entry.target;
            if (iframe.dataset.src) {
                iframe.src = iframe.dataset.src;
                iframeObserver.unobserve(iframe);
            }
        }
    });
});

spotifyIframes.forEach(iframe => {
    if (iframe.src) {
        iframe.dataset.src = iframe.src;
        iframe.src = '';
        iframeObserver.observe(iframe);
    }
});

// Optimisation du curseur personnalisé - Correction centrage
const cursor = document.querySelector('.cursor');
if (cursor) {
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    function updateCursor() {
        cursorX += (mouseX - cursorX) * 0.15;
        cursorY += (mouseY - cursorY) * 0.15;
        
        // Correction: centrage parfait du curseur
        cursor.style.left = (cursorX - 10) + 'px';
        cursor.style.top = (cursorY - 10) + 'px';
        cursor.style.transform = 'translate(0, 0)';
        
        requestAnimationFrame(updateCursor);
    }
    
    updateCursor();
}

// Optimisation de la page de chargement
window.addEventListener('load', () => {
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
        setTimeout(() => {
            loadingScreen.style.opacity = '0';
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 500);
        }, 1000);
    }
});

// Nettoyage des event listeners pour éviter les fuites mémoire
window.addEventListener('beforeunload', () => {
    imageObserver.disconnect();
    videoObserver.disconnect();
    iframeObserver.disconnect();
});