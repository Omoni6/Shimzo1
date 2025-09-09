// Auto popup "Rejoins la House Party !" après 30 secondes
let autoPopupTimer;
let popupShown = false;

// Créer le popup HTML dynamiquement
function createAutoPopup() {
    const popupHTML = `
        <div id="auto-popup" class="auto-popup" style="display: none;">
            <div class="popup-content">
                <span class="close-popup" onclick="closeAutoPopup()">&times;</span>
                <h2>Rejoins la House Party !</h2>
                <p>Ne rate aucune news, playlist exclusive et dates de concerts !</p>
                <form id="newsletter-form">
                    <input type="email" placeholder="Ton email" required oninvalid="this.setCustomValidity('Veuillez entrer une adresse email valide')" oninput="this.setCustomValidity('')">
                    <button type="submit">REJOINDRE</button>
                </form>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', popupHTML);
    
    // Ajouter les styles CSS
    const style = document.createElement('style');
    style.textContent = `
        .auto-popup {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            z-index: 10000;
            display: flex;
            justify-content: center;
            align-items: flex-start; /* était center */
            padding-top: 80px; /* espace haut pour afficher en haut */
            animation: fadeIn 0.5s ease-in-out;
        }
        
        .popup-content {
            background: rgba(20, 20, 40, 0.95);
            backdrop-filter: blur(10px);
            border: 2px solid #3b82f6;
            border-radius: 15px;
            padding: 30px;
            text-align: center;
            position: relative;
            max-width: 400px;
            width: 90%;
            box-shadow: 0 0 30px rgba(59, 130, 246, 0.2);
            animation: slideIn 0.5s ease-out;
        }
        
        .popup-content::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: url('gallery4.png') center/cover, rgba(0, 0, 0, 0.7);
            border-radius: 15px;
            z-index: 0;
        }
        
        .popup-content > * {
            position: relative;
            z-index: 1;
        }
        
        .close-popup {
            position: absolute;
            top: 10px;
            right: 15px;
            font-size: 28px;
            color: #60a5fa;
            cursor: pointer;
            transition: color 0.3s;
        }
        
        .close-popup:hover {
            color: #ff0066;
        }
        
        .popup-content h2 {
            color: #60a5fa;
            margin-bottom: 15px;
            text-shadow: 0 0 10px rgba(96, 165, 250, 0.3);
        }
        
        .popup-content p {
            color: #fff;
            margin-bottom: 20px;
        }
        
        #newsletter-form input {
            width: 100%;
            padding: 12px;
            margin-bottom: 15px;
            border: 1px solid #60a5fa;
            border-radius: 5px;
            background: rgba(0, 0, 0, 0.7);
            color: #fff;
            font-size: 16px;
            box-sizing: border-box;
        }
        
        #newsletter-form button {
            background: linear-gradient(45deg, #60a5fa, #3b82f6);
            color: #000;
            border: none;
            padding: 12px 30px;
            border-radius: 25px;
            font-weight: bold;
            cursor: pointer;
            transition: transform 0.3s;
            width: 100%;
        }
        
        #newsletter-form button:hover {
            transform: scale(1.05);
        }
        
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        @keyframes slideIn {
            from { transform: translateY(-50px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
    `;
    
    document.head.appendChild(style);
}

function showAutoPopup() {
    if (!popupShown && !sessionStorage.getItem('housePartyPopupShown')) {
        document.getElementById('auto-popup').style.display = 'flex';
        popupShown = true;
        sessionStorage.setItem('housePartyPopupShown', 'true');
    }
}

function closeAutoPopup() {
    const popup = document.getElementById('auto-popup');
    if (popup) {
        popup.style.display = 'none';
    }
}

// Initialiser le popup automatique
function initAutoPopup() {
    createAutoPopup();
    
    // Démarrer le timer de 30 secondes
    autoPopupTimer = setTimeout(showAutoPopup, 30000);
    
    // Gestion du formulaire newsletter
    document.getElementById('newsletter-form').addEventListener('submit', function(e) {
        e.preventDefault();
        const email = this.querySelector('input[type="email"]').value;
        alert('Merci ! Tu as rejoint la House Party avec l\'email : ' + email);
        closeAutoPopup();
    });
    
    // Fermer avec Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeAutoPopup();
        }
    });
}

// Démarrer quand la page est chargée
window.addEventListener('load', initAutoPopup);

// Exposer les fonctions globalement
window.closeAutoPopup = closeAutoPopup;