// =================================================================
// OPTIMISATIONS AVANCÉES SENIOR DEV - SITE SHIMZO
// Performance, UX/UI et corrections techniques
// =================================================================

(function() {
    'use strict';
    
    // Configuration des performances
    const PERFORMANCE_CONFIG = {
        lazyLoadOffset: 100,
        debounceDelay: 16,
        animationThreshold: 0.1,
        preloadDelay: 2000
    };
    
    // Optimisation du chargement des ressources
    function optimizeResourceLoading() {
        // Preload des ressources critiques avec délai
        setTimeout(() => {
            const criticalResources = [
                './Hero_video.mp4',
                './short_section_news.mp4',
                './images/shimzo-logo.png'
            ];
            
            criticalResources.forEach(resource => {
                const link = document.createElement('link');
                link.rel = 'preload';
                link.href = resource;
                link.as = resource.includes('.mp4') ? 'video' : 'image';
                document.head.appendChild(link);
            });
        }, PERFORMANCE_CONFIG.preloadDelay);
    }
    
    // Optimisation des animations avec Intersection Observer
    function optimizeAnimations() {
        const animatedElements = document.querySelectorAll('[data-aos], .card-3d, .morph-effect');
        
        const animationObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.willChange = 'transform, opacity';
                    entry.target.classList.add('animate-in');
                } else {
                    entry.target.style.willChange = 'auto';
                    entry.target.classList.remove('animate-in');
                }
            });
        }, {
            threshold: PERFORMANCE_CONFIG.animationThreshold,
            rootMargin: '50px'
        });
        
        animatedElements.forEach(el => animationObserver.observe(el));
    }
    
    // Optimisation des vidéos
    function optimizeVideos() {
        const videos = document.querySelectorAll('video');
        
        videos.forEach(video => {
            // Optimisation du chargement
            video.preload = 'metadata';
            
            // Gestion des erreurs
            video.addEventListener('error', function(e) {
                console.warn('Erreur de chargement vidéo:', this.src);
                this.style.display = 'none';
            });
            
            // Optimisation de la lecture
            video.addEventListener('loadedmetadata', function() {
                this.style.opacity = '1';
            });
            
            // Pause automatique quand hors de vue
            const videoObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (!entry.isIntersecting && !video.paused) {
                        video.pause();
                    } else if (entry.isIntersecting && video.paused && video.autoplay) {
                        video.play().catch(e => console.warn('Autoplay bloqué:', e));
                    }
                });
            }, { threshold: 0.5 });
            
            videoObserver.observe(video);
        });
    }
    
    // Correction des marges entre sections
    function standardizeSectionSpacing() {
        const sections = document.querySelectorAll('section');
        
        sections.forEach((section, index) => {
            // Appliquer un espacement uniforme
            if (section.id !== 'hero-section') {
                section.style.paddingTop = '4rem';
                section.style.paddingBottom = '4rem';
                section.style.margin = '0';
            }
            
            // Responsive
            if (window.innerWidth <= 768) {
                section.style.paddingTop = '3rem';
                section.style.paddingBottom = '3rem';
            }
            
            if (window.innerWidth <= 480) {
                section.style.paddingTop = '2rem';
                section.style.paddingBottom = '2rem';
            }
        });
    }
    
    // Optimisation du curseur personnalisé
    function optimizeCustomCursor() {
        const cursor = document.querySelector('.custom-cursor');
        if (!cursor || 'ontouchstart' in window) return;
        
        let isMoving = false;
        let animationId;
        
        function updateCursorPosition(e) {
            if (!isMoving) {
                isMoving = true;
                animationId = requestAnimationFrame(() => {
                    cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
                    isMoving = false;
                });
            }
        }
        
        document.addEventListener('mousemove', updateCursorPosition, { passive: true });
        
        // Nettoyage
        window.addEventListener('beforeunload', () => {
            if (animationId) cancelAnimationFrame(animationId);
        });
    }
    
    // Optimisation des performances globales
    function optimizeGlobalPerformance() {
        // Réduire les repaints
        document.body.style.transform = 'translateZ(0)';
        
        // Optimiser les transitions
        const style = document.createElement('style');
        style.textContent = `
            .optimize-gpu {
                transform: translateZ(0);
                backface-visibility: hidden;
                perspective: 1000px;
            }
            
            .smooth-scroll {
                scroll-behavior: smooth;
            }
            
            @media (prefers-reduced-motion: reduce) {
                * {
                    animation-duration: 0.01ms !important;
                    animation-iteration-count: 1 !important;
                    transition-duration: 0.01ms !important;
                }
            }
        `;
        document.head.appendChild(style);
        
        // Appliquer les optimisations GPU
        const gpuElements = document.querySelectorAll('.card-3d, .morph-effect, video');
        gpuElements.forEach(el => el.classList.add('optimize-gpu'));
    }
    
    // Debounce pour les événements de redimensionnement
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
    
    // Gestion du redimensionnement
    const handleResize = debounce(() => {
        standardizeSectionSpacing();
    }, PERFORMANCE_CONFIG.debounceDelay);
    
    // Initialisation
    function init() {
        // Attendre que le DOM soit prêt
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', init);
            return;
        }
        
        // Lancer toutes les optimisations
        optimizeResourceLoading();
        optimizeAnimations();
        optimizeVideos();
        standardizeSectionSpacing();
        optimizeCustomCursor();
        optimizeGlobalPerformance();
        
        // Événements
        window.addEventListener('resize', handleResize, { passive: true });
        
        // Log des performances
        if (window.performance && window.performance.mark) {
            window.performance.mark('shimzo-optimizations-complete');
        }
        
        console.log('✅ Optimisations Senior Dev appliquées avec succès');
    }
    
    // Démarrer les optimisations
    init();
    
})();