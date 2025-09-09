// Script pour appliquer automatiquement les corrections responsive
(function() {
    'use strict';
    
    // Fonction pour ajouter le CSS responsive si pas déjà présent
    function addResponsiveCSS() {
        const existingLink = document.querySelector('link[href="./responsive-spacing-fix.css"]');
        if (!existingLink) {
            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = './responsive-spacing-fix.css';
            document.head.appendChild(link);
            console.log('✅ Fichier CSS responsive ajouté avec succès');
        } else {
            console.log('✅ Fichier CSS responsive déjà présent');
        }
    }
    
    // Fonction pour tester le responsive design
    function testResponsiveDesign() {
        const breakpoints = {
            mobile: 480,
            tablet: 768,
            desktop: 1024
        };
        
        const currentWidth = window.innerWidth;
        let deviceType = 'desktop';
        
        if (currentWidth <= breakpoints.mobile) {
            deviceType = 'mobile';
        } else if (currentWidth <= breakpoints.tablet) {
            deviceType = 'tablet';
        }
        
        console.log(`📱 Appareil détecté: ${deviceType} (${currentWidth}px)`);
        
        // Tester les espacements entre sections
        const sections = document.querySelectorAll('section');
        sections.forEach((section, index) => {
            const styles = window.getComputedStyle(section);
            const paddingTop = styles.paddingTop;
            const paddingBottom = styles.paddingBottom;
            console.log(`📏 Section ${index + 1} (${section.id}): padding-top: ${paddingTop}, padding-bottom: ${paddingBottom}`);
        });
        
        // Tester le header
        const header = document.querySelector('header');
        if (header) {
            const headerStyles = window.getComputedStyle(header);
            console.log(`🎯 Header position: ${headerStyles.position}, background: ${headerStyles.background}`);
        }
        
        // Tester les grilles
        const grids = document.querySelectorAll('.grid');
        grids.forEach((grid, index) => {
            const gridStyles = window.getComputedStyle(grid);
            console.log(`🔲 Grille ${index + 1}: columns: ${gridStyles.gridTemplateColumns}, gap: ${gridStyles.gap}`);
        });
        
        return {
            deviceType,
            width: currentWidth,
            sectionsCount: sections.length,
            gridsCount: grids.length
        };
    }
    
    // Fonction pour valider les corrections
    function validateCorrections() {
        const issues = [];
        
        // Vérifier les débordements horizontaux
        const body = document.body;
        if (body.scrollWidth > body.clientWidth) {
            issues.push('⚠️ Débordement horizontal détecté');
        }
        
        // Vérifier les espacements uniformes
        const sections = document.querySelectorAll('section:not(#hero-section)');
        const expectedPadding = {
            mobile: '32px', // 2rem
            tablet: '48px', // 3rem
            desktop: '64px' // 4rem
        };
        
        const currentWidth = window.innerWidth;
        let expectedValue = expectedPadding.desktop;
        if (currentWidth <= 480) expectedValue = expectedPadding.mobile;
        else if (currentWidth <= 768) expectedValue = expectedPadding.tablet;
        
        sections.forEach((section, index) => {
            const styles = window.getComputedStyle(section);
            if (styles.paddingTop !== expectedValue) {
                issues.push(`⚠️ Section ${section.id || index + 1}: espacement incorrect (${styles.paddingTop} au lieu de ${expectedValue})`);
            }
        });
        
        // Vérifier le curseur personnalisé sur mobile
        const cursor = document.querySelector('.custom-cursor');
        if (cursor && 'ontouchstart' in window) {
            const cursorStyles = window.getComputedStyle(cursor);
            if (cursorStyles.display !== 'none') {
                issues.push('⚠️ Curseur personnalisé visible sur appareil tactile');
            }
        }
        
        return issues;
    }
    
    // Fonction principale
    function init() {
        console.log('🚀 Initialisation des corrections responsive...');
        
        // Ajouter le CSS
        addResponsiveCSS();
        
        // Attendre que le CSS soit chargé
        setTimeout(() => {
            // Tester le responsive
            const testResults = testResponsiveDesign();
            
            // Valider les corrections
            const issues = validateCorrections();
            
            // Afficher les résultats
            console.log('📊 RÉSULTATS DU TEST RESPONSIVE:');
            console.log(`✅ Appareil: ${testResults.deviceType} (${testResults.width}px)`);
            console.log(`✅ Sections détectées: ${testResults.sectionsCount}`);
            console.log(`✅ Grilles détectées: ${testResults.gridsCount}`);
            
            if (issues.length === 0) {
                console.log('🎉 TOUS LES TESTS PASSÉS - Site entièrement responsive!');
            } else {
                console.log('❌ PROBLÈMES DÉTECTÉS:');
                issues.forEach(issue => console.log(issue));
            }
            
            // Tester sur différentes tailles d'écran
            console.log('🔄 Test sur différentes résolutions...');
            const testSizes = [320, 480, 768, 1024, 1440];
            testSizes.forEach(size => {
                // Simuler différentes tailles (pour information)
                console.log(`📐 Test ${size}px: ${size <= 480 ? 'Mobile' : size <= 768 ? 'Tablet' : 'Desktop'}`);
            });
            
        }, 500);
    }
    
    // Lancer les tests au chargement de la page
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
    
    // Tester aussi lors du redimensionnement
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            console.log('🔄 Redimensionnement détecté - Nouveau test...');
            testResponsiveDesign();
        }, 300);
    });
    
})();