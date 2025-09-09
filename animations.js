// Animations avancées pour le site Shimzo
// Utilise GSAP et ScrollTrigger pour des effets spectaculaires

// Attendre que GSAP soit chargé
document.addEventListener('DOMContentLoaded', function() {
    // Vérifier que GSAP et ScrollTrigger sont disponibles
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
        console.warn('GSAP ou ScrollTrigger non disponible');
        return;
    }

    gsap.registerPlugin(ScrollTrigger);

    // ===== ANIMATIONS DES SECTIONS =====
    
    // Animation d'entrée spectaculaire pour chaque section
    gsap.utils.toArray('section').forEach((section, index) => {
        // Effet de parallax sur les sections
        gsap.fromTo(section, {
            y: 100,
            opacity: 0,
            scale: 0.95
        }, {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 1.5,
            ease: "power3.out",
            scrollTrigger: {
                trigger: section,
                start: "top 85%",
                end: "top 20%",
                toggleActions: "play none none reverse",
                scrub: false
            }
        });

        // Effet de parallax sur le background
        if (section.id !== 'hero') {
            gsap.to(section, {
                yPercent: -20,
                ease: "none",
                scrollTrigger: {
                    trigger: section,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true
                }
            });
        }
    });

    // ===== ANIMATIONS MERCH CARDS =====
    
    const merchCards = document.querySelectorAll('#merch .grid > a');
    merchCards.forEach((card, index) => {
        const isEven = index % 2 === 0;
        
        gsap.fromTo(card, {
            x: isEven ? -200 : 200,
            opacity: 0,
            rotationY: isEven ? -45 : 45,
            scale: 0.8
        }, {
            x: 0,
            opacity: 1,
            rotationY: 0,
            scale: 1,
            duration: 1.2,
            ease: "back.out(1.7)",
            scrollTrigger: {
                trigger: card,
                start: "top 80%",
                toggleActions: "play none none reverse"
            },
            delay: index * 0.3
        });

        // Animation hover améliorée
        card.addEventListener('mouseenter', () => {
            gsap.to(card, {
                scale: 1.05,
                rotationY: 5,
                z: 50,
                duration: 0.3,
                ease: "power2.out"
            });
        });

        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                scale: 1,
                rotationY: 0,
                z: 0,
                duration: 0.3,
                ease: "power2.out"
            });
        });
    });

    // ===== ANIMATIONS PLAYLISTS =====
    
    // Animations pour les cartes playlists - DÉSACTIVÉES pour éviter les problèmes d'affichage
    gsap.utils.toArray('.playlist-card').forEach((card, index) => {
        // Animation de flottement continu - DÉSACTIVÉE
        // gsap.to(card, {
        //     y: -10,
        //     duration: 2 + (index * 0.3),
        //     ease: "power2.inOut",
        //     yoyo: true,
        //     repeat: -1
        // });
        
        // Animation d'entrée au scroll - DÉSACTIVÉE
        // gsap.from(card, {
        //     scrollTrigger: {
        //         trigger: card,
        //         start: "top 85%",
        //         end: "bottom 15%",
        //         toggleActions: "play none none reverse"
        //     },
        //     y: 100,
        //     opacity: 0,
        //     duration: 1.2,
        //     delay: index * 0.2,
        //     ease: "power3.out"
        // });
        
        // S'assurer que les cartes sont visibles
        gsap.set(card, {
            opacity: 1,
            y: 0
        });
    });
    
    const playlistCards = document.querySelectorAll('#playlists .grid > div');
    playlistCards.forEach((card, index) => {
        gsap.fromTo(card, {
            y: 150,
            opacity: 0,
            rotationX: 45,
            scale: 0.9
        }, {
            y: 0,
            opacity: 1,
            rotationX: 0,
            scale: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: card,
                start: "top 85%",
                toggleActions: "play none none reverse"
            },
            delay: index * 0.2
        });

        // Effet de flottement continu
        gsap.to(card, {
            y: -10,
            duration: 2,
            ease: "power2.inOut",
            yoyo: true,
            repeat: -1,
            delay: index * 0.5
        });
    });

    // ===== ANIMATIONS SECTION NEWS =====
    
    const newsSection = document.querySelector('#nouveaute');
    if (newsSection) {
        const newsTitle = newsSection.querySelector('h2');
        const newsVideo = newsSection.querySelector('video');
        const newsButtons = newsSection.querySelectorAll('button');

        // Animation du titre avec effet de typing
        if (newsTitle) {
            gsap.fromTo(newsTitle, {
                opacity: 0,
                scale: 0.5,
                rotationZ: -10
            }, {
                opacity: 1,
                scale: 1,
                rotationZ: 0,
                duration: 1.5,
                ease: "elastic.out(1, 0.5)",
                scrollTrigger: {
                    trigger: newsTitle,
                    start: "top 80%",
                    toggleActions: "play none none reverse"
                }
            });
        }

        // Animation de la vidéo avec zoom et rotation
        if (newsVideo) {
            gsap.fromTo(newsVideo, {
                scale: 0.8,
                opacity: 0,
                rotationY: 45
            }, {
                scale: 1,
                opacity: 1,
                rotationY: 0,
                duration: 1.2,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: newsVideo,
                    start: "top 80%",
                    toggleActions: "play none none reverse"
                }
            });
        }

        // Animation des boutons
        newsButtons.forEach((button, index) => {
            gsap.fromTo(button, {
                y: 50,
                opacity: 0,
                scale: 0.8
            }, {
                y: 0,
                opacity: 1,
                scale: 1,
                duration: 0.8,
                ease: "bounce.out",
                scrollTrigger: {
                    trigger: button,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                },
                delay: index * 0.2
            });
        });
    }

    // ===== PARTICULES NEIGE =====
    
    function createSnowParticles() {
        const particleContainer = document.createElement('div');
        particleContainer.className = 'snow-particles';
        particleContainer.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 1;
            overflow: hidden;
        `;
        document.body.appendChild(particleContainer);

        function createSnowflake() {
            const snowflake = document.createElement('div');
            const size = Math.random() * 8 + 3; // Taille entre 3px et 11px
            const opacity = Math.random() * 0.6 + 0.3; // Opacité entre 0.3 et 0.9
            const startX = Math.random() * window.innerWidth;
            
            snowflake.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                background: rgba(255, 255, 255, ${opacity});
                border-radius: 50%;
                box-shadow: 0 0 ${size * 2}px rgba(255, 255, 255, 0.3);
                left: ${startX}px;
                top: -20px;
                filter: blur(${Math.random() * 1}px);
                will-change: transform;
            `;
            
            particleContainer.appendChild(snowflake);

            // Animation de chute de neige avec balancement
            const fallDuration = Math.random() * 8 + 6; // Durée entre 6s et 14s
            const swayAmount = Math.random() * 100 + 50; // Balancement entre 50px et 150px
            const swayDuration = Math.random() * 3 + 2; // Période de balancement entre 2s et 5s
            
            // Animation principale de chute (optimisée)
            gsap.to(snowflake, {
                y: window.innerHeight + 50,
                duration: fallDuration,
                ease: "none",
                force3D: true,
                onComplete: () => {
                    if (snowflake.parentNode) {
                        snowflake.parentNode.removeChild(snowflake);
                    }
                }
            });
            
            // Animation de balancement horizontal
            gsap.to(snowflake, {
                x: `+=${Math.random() > 0.5 ? swayAmount : -swayAmount}`,
                duration: swayDuration,
                ease: "sine.inOut",
                yoyo: true,
                repeat: Math.ceil(fallDuration / swayDuration)
            });
            
            // Légère rotation
            gsap.to(snowflake, {
                rotation: Math.random() * 360,
                duration: fallDuration,
                ease: "none"
            });
        }

        // Créer des flocons régulièrement (optimisé)
        setInterval(createSnowflake, 1200); // Un flocon toutes les 1.2s (réduit de 800ms)
        
        // Créer quelques flocons initiaux (réduit)
        for (let i = 0; i < 5; i++) {
            setTimeout(createSnowflake, i * 300);
        }
    }

    // Démarrer l'effet neige
    createSnowParticles();

    // ===== ANIMATIONS DES TITRES =====
    
    gsap.utils.toArray('h1, h2, h3').forEach(title => {
        if (title.closest('#hero')) return; // Skip hero title (already animated)
        
        gsap.fromTo(title, {
            y: 50,
            opacity: 0,
            scale: 0.9
        }, {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: title,
                start: "top 85%",
                toggleActions: "play none none reverse"
            }
        });
    });

    // ===== EFFETS HOVER AMÉLIORÉS =====
    
    // Boutons avec effet de pulsation
    gsap.utils.toArray('button, .glassmorphism').forEach(element => {
        element.addEventListener('mouseenter', () => {
            gsap.to(element, {
                scale: 1.05,
                duration: 0.3,
                ease: "power2.out"
            });
        });

        element.addEventListener('mouseleave', () => {
            gsap.to(element, {
                scale: 1,
                duration: 0.3,
                ease: "power2.out"
            });
        });
    });

    // ===== ANIMATION DE LA VIDÉO HERO =====
    
    const heroVideo = document.querySelector('#hero video');
    if (heroVideo) {
        gsap.fromTo(heroVideo, {
            scale: 1.2,
            opacity: 0.7
        }, {
            scale: 1,
            opacity: 1,
            duration: 3,
            ease: "power2.out"
        });
    }

    // ===== ANIMATION DU HEADER =====
    
    const header = document.querySelector('header');
    if (header) {
        gsap.fromTo(header, {
            y: -100,
            opacity: 0
        }, {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            delay: 0.5
        });
    }

    console.log('🎉 Animations spectaculaires chargées avec succès!');
});