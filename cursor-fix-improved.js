// Correction améliorée du curseur personnalisé
(function() {
    let cursor = null;
    let mouseX = 0, mouseY = 0;
    
    function initCursor() {
        cursor = document.querySelector('.custom-cursor');
        if (cursor && window.innerWidth >= 768) {
            // Style CSS forcé pour desktop
            cursor.style.cssText = `
                position: fixed;
                left: 0;
                top: 0;
                transform: translate(-16px, -16px);
                pointer-events: none;
                z-index: 9999;
                display: block;
                opacity: 1;
                transition: none;
            `;
            
            // Vérifier l'image du curseur
            const cursorImg = cursor.querySelector('img');
            if (cursorImg) {
                cursorImg.onerror = function() {
                    cursor.innerHTML = '<div style="width: 20px; height: 20px; background: rgba(0,255,255,0.8); border-radius: 50%; border: 2px solid white;"></div>';
                };
            }
            
            // Position initiale au centre de l'écran
            mouseX = window.innerWidth / 2;
            mouseY = window.innerHeight / 2;
            cursor.style.left = mouseX + 'px';
            cursor.style.top = mouseY + 'px';
            
            startAnimation();
        }
    }
    
    function startAnimation() {
        let cursorX = mouseX;
        let cursorY = mouseY;
        
        function animate() {
            if (cursor) {
                cursorX += (mouseX - cursorX) * 0.15;
                cursorY += (mouseY - cursorY) * 0.15;
                
                // Appliquer les positions avec le transform déjà défini
                cursor.style.left = cursorX + 'px';
                cursor.style.top = cursorY + 'px';
                
                requestAnimationFrame(animate);
            }
        }
        animate();
    }
    
    // Suivi de la souris
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    // Initialisation
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initCursor);
    } else {
        initCursor();
    }
})();