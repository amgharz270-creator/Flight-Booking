# Guide de Configuration - Flight Booking App

## 📋 Table des matières
1. [Prérequis](#prérequis)
2. [Téléchargement et Installation](#téléchargement-et-installation)
3. [Configuration du Projet](#configuration-du-projet)
4. [Lancement de l'Application](#lancement-de-lapplication)
5. [Accès à l'Application](#accès-à-lapplication)
6. [Dépannage](#dépannage)

---

## 🔧 Prérequis

Avant de commencer, assurez-vous d'avoir installé les outils suivants sur votre ordinateur:

### 1. **Node.js et npm**
- Téléchargez depuis: https://nodejs.org/
- Version recommandée: **LTS (Long Term Support)**
- Vérifiez l'installation:
  ```bash
  node --version
  npm --version
  ```

### 2. **Git** (optionnel mais recommandé)
- Téléchargez depuis: https://git-scm.com/
- Permet de cloner et gérer le projet facilement

### 3. **VS Code** (recommandé)
- Téléchargez depuis: https://code.visualstudio.com/
- Éditeur de code idéal pour ce projet

### 4. **Expo CLI**
- Installation globale (après Node.js):
  ```bash
  npm install -g expo-cli
  ```

---

## 📥 Téléchargement et Installation

### Étape 1: Télécharger le fichier ZIP
1. Téléchargez le fichier ZIP du projet
2. Extrayez-le dans un dossier de votre choix (ex: `C:\Users\VotreNom\Documents\flight-booking-app`)

### Étape 2: Ouvrir le terminal
1. **Sur Windows:**
   - Appuyez sur `Win + R`
   - Tapez `cmd` et appuyez sur Entrée
   - Naviguez vers le dossier du projet:
     ```bash
     cd C:\Users\VotreNom\Documents\flight-booking-app
     ```

2. **Sur macOS/Linux:**
   - Ouvrez Terminal
   - Naviguez vers le dossier du projet:
     ```bash
     cd ~/Documents/flight-booking-app
     ```

### Étape 3: Installer les dépendances
Dans le terminal, à la racine du projet, exécutez:
```bash
npm install
```
ou
```bash
pnpm install
```

**Cela peut prendre 5-10 minutes** selon votre connexion Internet.

---

## ⚙️ Configuration du Projet

### Étape 1: Vérifier la structure du projet
Assurez-vous que vous avez les dossiers suivants:
```
flight-booking-app/
├── app/                    # Écrans et navigation
├── components/             # Composants réutilisables
├── assets/                 # Images et icônes
├── hooks/                  # Hooks personnalisés
├── lib/                    # Utilitaires et configuration
├── package.json            # Dépendances du projet
├── app.config.ts          # Configuration Expo
└── tailwind.config.js     # Configuration Tailwind CSS
```

### Étape 2: Vérifier les fichiers de configuration
Les fichiers suivants doivent être présents:
- ✅ `app.config.ts` - Configuration de l'app
- ✅ `package.json` - Dépendances
- ✅ `tailwind.config.js` - Styles Tailwind
- ✅ `app/_layout.tsx` - Layout principal

---

## 🚀 Lancement de l'Application

### Option 1: Lancer le serveur de développement (Recommandé)

Dans le terminal, à la racine du projet, exécutez:

```bash
npm run dev
```

ou

```bash
pnpm dev
```

**Vous verrez un message comme:**
```
Metro Bundler started
Expo server started at http://localhost:8081
```

### Option 2: Lancer sur des plateformes spécifiques

**Pour iOS (macOS uniquement):**
```bash
npm run ios
```

**Pour Android:**
```bash
npm run android
```

**Pour Web:**
```bash
npm run dev
```
Puis ouvrez `http://localhost:8081` dans votre navigateur.

---

## 📱 Accès à l'Application

### Sur Web (Recommandé pour tester)
1. Après avoir lancé `npm run dev`
2. Ouvrez votre navigateur
3. Allez à: **http://localhost:8081**
4. L'application se chargera automatiquement

### Sur un appareil mobile (iOS/Android)

#### Avec Expo Go (Méthode la plus simple):

1. **Téléchargez l'app Expo Go:**
   - iOS: App Store
   - Android: Google Play Store

2. **Lancez le serveur de développement:**
   ```bash
   npm run dev
   ```

3. **Scannez le code QR:**
   - Un code QR apparaîtra dans le terminal
   - Ouvrez Expo Go sur votre téléphone
   - Scannez le code QR avec la caméra
   - L'app se chargera sur votre téléphone

#### Avec un émulateur:

**Android:**
```bash
npm run android
```

**iOS (macOS):**
```bash
npm run ios
```

---

## 🎯 Tester l'Application

### Écrans disponibles:

1. **Écran de Connexion** (Accueil)
   - Entrez vos identifiants
   - Cliquez sur "Sign In"

2. **Écran d'Accueil** (Recherche de vols)
   - Entrez la ville de départ et d'arrivée
   - Sélectionnez les dates
   - Choisissez le nombre de passagers
   - Cliquez sur "Search Flights"

3. **Résultats de Recherche**
   - Voir la liste des vols disponibles
   - Trier par prix, durée, etc.
   - Cliquer sur un vol pour plus de détails

4. **Mes Réservations**
   - Voir vos réservations à venir et passées
   - Consulter les détails de chaque réservation

5. **Profil**
   - Voir vos informations personnelles
   - Éditer votre profil
   - Gérer les préférences
   - Se déconnecter

---

## 🐛 Dépannage

### Problème: "npm: command not found"
**Solution:** Node.js n'est pas installé
- Téléchargez et installez Node.js depuis https://nodejs.org/
- Redémarrez votre terminal après l'installation

### Problème: "Port 8081 already in use"
**Solution:** Un autre processus utilise le port
```bash
# Sur Windows:
netstat -ano | findstr :8081
taskkill /PID <PID> /F

# Sur macOS/Linux:
lsof -i :8081
kill -9 <PID>
```

### Problème: "Module not found"
**Solution:** Les dépendances ne sont pas installées
```bash
npm install
# ou
pnpm install
```

### Problème: "Cannot find module 'expo'"
**Solution:** Installez Expo CLI globalement
```bash
npm install -g expo-cli
```

### Problème: L'app ne se charge pas sur le téléphone
**Solution:**
1. Assurez-vous que votre téléphone et ordinateur sont sur le même réseau WiFi
2. Redémarrez le serveur de développement:
   ```bash
   npm run dev
   ```
3. Scannez à nouveau le code QR

### Problème: Erreurs TypeScript
**Solution:** Vérifiez les erreurs dans le terminal
```bash
npm run check
```

---

## 📚 Commandes Utiles

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Lancer sur iOS
npm run ios

# Lancer sur Android
npm run android

# Vérifier les erreurs TypeScript
npm run check

# Formater le code
npm run format

# Linter le code
npm run lint

# Exécuter les tests
npm run test
```

---

## 🎨 Personnalisation

### Changer le nom de l'app:
Modifiez `app.config.ts`:
```typescript
const env = {
  appName: "Votre Nom d'App",  // Changez ici
  appSlug: "flight-booking-app",
  // ...
};
```

### Changer les couleurs:
Modifiez `theme.config.js`:
```javascript
const themeColors = {
  primary: { light: '#0a7ea4', dark: '#0a7ea4' },  // Couleur principale
  // ...
};
```

### Ajouter une nouvelle page:
1. Créez un fichier dans `app/` (ex: `app/settings.tsx`)
2. Exportez un composant React Native
3. Ajoutez une route dans la navigation

---

## 📞 Support et Ressources

- **Documentation Expo:** https://docs.expo.dev/
- **Documentation React Native:** https://reactnative.dev/
- **NativeWind (Tailwind CSS):** https://www.nativewind.dev/
- **Expo Router:** https://expo.github.io/router/

---

## ✅ Checklist de Démarrage

- [ ] Node.js installé et vérifié
- [ ] Dépendances installées (`npm install`)
- [ ] Serveur de développement lancé (`npm run dev`)
- [ ] Application accessible (http://localhost:8081)
- [ ] Expo Go installé sur le téléphone (optionnel)
- [ ] Code QR scanné (optionnel)

---

**Félicitations! Vous êtes prêt à développer votre Flight Booking App! 🎉**
