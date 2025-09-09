# Site Web Shimzo - House Party

🎵 Site web officiel pour la promotion de "House Party" de Shimzo

## 📋 Description

Site web moderne et interactif présentant le single "House Party" avec :
- Vidéo hero immersive
- Section tournée avec dates de concerts
- Boutique merchandise
- Formulaire de contact/booking
- Newsletter et réseaux sociaux
- Design glassmorphism avec effets néon

## 🚀 Fonctionnalités

- ✨ Design responsive avec animations GSAP
- 🎨 Curseur personnalisé interactif
- 🍪 Gestion des cookies RGPD
- 📱 Interface mobile optimisée
- 🎵 Intégration audio/vidéo
- 💌 Système de newsletter
- 🛍️ Section e-commerce

## 🛠️ Technologies

- HTML5 / CSS3
- JavaScript (Vanilla)
- GSAP (animations)
- Design responsive
- LocalStorage (cookies)

## 📦 Installation

1. Clonez le repository :
```bash
git clone [URL_DU_REPO]
cd shimzo-house-party
```

2. Lancez un serveur local :
```bash
# Avec Python
python -m http.server 8000

# Avec Node.js
npx serve .

# Avec PHP
php -S localhost:8000
```

3. Ouvrez http://localhost:8000 dans votre navigateur

## 🎯 Utilisation

### Cookies
Le site utilise un système de cookies conforme RGPD :
- Stockage dans localStorage
- Bannière de consentement
- Options accepter/refuser
- Test avec `?showCookies=1`

### Curseur personnalisé
Curseur interactif avec logo Omoni :
- Désactivé sur mobile
- Animations fluides
- Effets hover

### Newsletter
Formulaire d'inscription intégré :
- Validation côté client
- Design glassmorphism
- Animation d'ouverture

## 📁 Structure

```
├── index.html              # Page principale
├── *.css                   # Feuilles de style
├── *.js                    # Scripts JavaScript
├── *.png, *.jpg           # Images et assets
├── *.mp4, *.wav           # Médias audio/vidéo
└── README.md              # Documentation
```

## 🎨 Personnalisation

### Couleurs principales
- Cyan: `#00ffff`
- Rose: `#ff1493`
- Violet: `#8a2be2`
- Fond sombre: `rgba(15,15,35,0.9)`

### Polices
- Titres: Inter (bold)
- Texte: Inter (regular)

## 📱 Responsive

- Mobile: < 768px
- Tablette: 768px - 1024px
- Desktop: > 1024px

## 🔧 Maintenance

### Mise à jour des dates de tournée
Modifiez la section `#tournee` dans `index.html`

### Ajout de produits merchandise
Mettez à jour la section `#merch` avec nouveaux articles

### Configuration cookies
Personnalisez les services dans le script cookies (ligne ~730)

## 📞 Support

Pour toute question technique, contactez l'équipe de développement.

## 📄 Licence

© 2024 Shimzo. Tous droits réservés.

---

🎵 **Shimzo - House Party** 🎵