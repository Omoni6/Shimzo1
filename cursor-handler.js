// Curseur personnalisé optimisé pour mobile et desktop
(function() {
    'use strict';
    
    let cursor = null;
    let mouseX = 0;
    let mouseY = 0;
    let isTouch = false;
    
    // Détection plus précise des appareils tactiles
    function isTouchDevice() {
        return ('ontouchstart' in window) || 
               (navigator.maxTouchPoints > 0) || 
               (navigator.msMaxTouchPoints > 0) ||
               /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    }
    
    // Fonction pour vérifier si on est sur mobile
    function isMobile() {
        return window.innerWidth <= 768 || isTouchDevice();
    }
    
    // Initialiser le curseur
    function initCursor() {
        // Détecter si c'est un appareil tactile
        isTouch = isTouchDevice();
        
        if (isMobile() || isTouch) {
            // Sur mobile/tactile, utiliser le curseur système
            document.body.style.cursor = 'auto';
            document.documentElement.style.cursor = 'auto';
            
            // Cacher le curseur personnalisé s'il existe
            const existingCursor = document.querySelector('.custom-cursor');
            if (existingCursor) {
                existingCursor.style.display = 'none';
            }
            
            // Supprimer les styles qui cachent le curseur
            const existingStyle = document.getElementById('cursor-hide-style');
            if (existingStyle) {
                existingStyle.remove();
            }
            
            return;
        }
        
        cursor = document.querySelector('.custom-cursor');
        if (!cursor) {
            console.warn('Curseur personnalisé non trouvé');
            return;
        }
        
        // Styles forcés pour desktop
        cursor.style.cssText = `
            position: fixed !important;
            top: 0 !important;
            left: 0 !important;
            width: 32px !important;
            height: 32px !important;
            z-index: 999999 !important;
            pointer-events: none !important;
            opacity: 0.9 !important;
            display: block !important;
            transform: translate(-50%, -50%) !important;
            transition: transform 0.1s ease !important;
        `;
        
        // Cacher le curseur système sur desktop uniquement
        document.body.style.cursor = 'none';
        document.documentElement.style.cursor = 'none';
        
        // Ajouter style global pour desktop
        let style = document.getElementById('cursor-hide-style');
        if (!style) {
            style = document.createElement('style');
            style.id = 'cursor-hide-style';
            style.textContent = `
                @media (min-width: 769px) and (hover: hover) {
                    *, *:hover { cursor: none !important; }
                }
                @media (max-width: 768px), (hover: none) {
                    .custom-cursor { display: none !important; }
                    *, *:hover { cursor: auto !important; }
                }
            `;
            document.head.appendChild(style);
        }
    }
    
    // Mettre à jour la position du curseur
    function updateCursor() {
        if (!cursor || isMobile()) return;
        
        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';
    }
    
    // Gérer le mouvement de la souris
    function handleMouseMove(e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
        updateCursor();
    }
    
    // Gérer les éléments interactifs
    function handleMouseEnter() {
        if (!cursor || isMobile()) return;
        cursor.style.transform = 'translate(-50%, -50%) scale(1.3)';
    }
    
    function handleMouseLeave() {
        if (!cursor || isMobile()) return;
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
    }
    
    // Fonction pour détecter les pop-ups
    function checkForPopups() {
        // Ne pas gérer les pop-ups sur mobile/tactile
        if (isMobile() || isTouch) {
            return;
        }
        
        const popups = document.querySelectorAll('.popup, .modal, [class*="popup"], [class*="modal"], .popup-overlay, .modal-overlay, #email-popup, #contact-popup');
        const hasVisiblePopup = Array.from(popups).some(popup => {
            const style = window.getComputedStyle(popup);
            const rect = popup.getBoundingClientRect();
            return style.display !== 'none' && 
                   style.visibility !== 'hidden' && 
                   style.opacity !== '0' &&
                   !popup.classList.contains('hidden') &&
                   rect.width > 0 && rect.height > 0;
        });
        
        if (hasVisiblePopup) {
            // Cacher le curseur personnalisé et montrer le curseur système
            if (cursor) {
                cursor.style.display = 'none';
                cursor.style.opacity = '0';
            }
            document.body.style.cursor = 'auto';
            document.documentElement.style.cursor = 'auto';
            
            // Forcer le curseur système sur tous les éléments du pop-up
            popups.forEach(popup => {
                if (!popup.classList.contains('hidden')) {
                    popup.style.cursor = 'auto';
                    const allElements = popup.querySelectorAll('*');
                    allElements.forEach(el => {
                        el.style.cursor = 'auto';
                    });
                }
            });
        } else {
            // Rétablir le curseur personnalisé sur desktop
            if (cursor && !isMobile() && !isTouch) {
                cursor.style.display = 'block';
                cursor.style.opacity = '0.9';
                document.body.style.cursor = 'none';
                document.documentElement.style.cursor = 'none';
            }
        }
    }
    
    // Initialisation au chargement
    document.addEventListener('DOMContentLoaded', function() {
        initCursor();
        
        // Événements
        document.addEventListener('mousemove', handleMouseMove);
        
        // Éléments interactifs
        const interactiveElements = document.querySelectorAll('a, button, [onclick], .cursor-pointer');
        interactiveElements.forEach(element => {
            element.addEventListener('mouseenter', handleMouseEnter);
            element.addEventListener('mouseleave', handleMouseLeave);
        });
        
        // Redimensionnement
        window.addEventListener('resize', initCursor);
        
        // Observer les changements dans le DOM pour détecter les pop-ups
        const observer = new MutationObserver(checkForPopups);
        observer.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['style', 'class']
        });
        
        // Vérification périodique des pop-ups
        setInterval(checkForPopups, 500);
    });
    
})();