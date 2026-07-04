# Kiosk Print App

Une application mobile Android de type kiosque permettant d'afficher un site web en mode verrouillé avec accès administrateur protégé par mot de passe et support de l'impression sur imprimantes Bluetooth thermiques.

## Caractéristiques

### Mode Kiosk
- **WebView plein écran** : Affichage du site web configuré sans possibilité de navigation externe
- **Verrouillage des gestes** : Blocage des gestes système (swipe de retour, etc.)
- **Bouton engrenage discret** : Accès administrateur via un bouton en haut à droite
- **Gestion des permissions** : Permissions Bluetooth pré-configurées

### Accès Administrateur
- **Protection par mot de passe** : Modal de saisie avec validation
- **Écran de configuration** : Modification de l'URL du site web et du mot de passe admin
- **Stockage sécurisé** : Utilisation de `expo-secure-store` pour le mot de passe
- **Mode verrouillé/déverrouillé** : Toggle pour activer/désactiver le mode kiosque

### Impression Bluetooth
- **Scan des appareils** : Détection des imprimantes Bluetooth disponibles
- **Appairage** : Sélection et mémorisation de l'imprimante
- **Interface dédiée** : Composant BluetoothPrinter pour la gestion des périphériques
- **Support MTP-2** : Compatible avec les imprimantes thermiques MTP-2

## Architecture

```
kiosk-print-app/
├── app/
│   ├── (tabs)/
│   │   ├── _layout.tsx          # Configuration des onglets
│   │   └── index.tsx            # Écran principal (KioskWebView)
│   ├── _layout.tsx              # Layout racine
│   └── oauth/
├── components/
│   ├── kiosk-webview.tsx        # Composant principal du kiosque
│   ├── bluetooth-printer.tsx    # Gestion de l'impression Bluetooth
│   └── screen-container.tsx     # Conteneur SafeArea
├── app.config.ts                # Configuration Expo
├── eas.json                     # Configuration EAS Build
├── .github/workflows/
│   └── build-apk.yml            # Workflow GitHub Actions
└── GITHUB_SETUP.md              # Guide de configuration GitHub
```

## Installation et Configuration

### Prérequis
- Node.js 22+ et pnpm 9.12.0+
- Expo CLI (`npm install -g expo-cli`)
- EAS CLI (`npm install -g eas-cli`)
- Un compte Expo (gratuit sur https://expo.dev)

### Installation locale
```bash
# Installer les dépendances
pnpm install

# Démarrer le serveur de développement
pnpm dev

# Générer un QR code pour Expo Go
pnpm qr
```

### Configuration du Site Web
Modifiez le fichier `app/(tabs)/index.tsx` pour changer l'URL par défaut :

```tsx
<KioskWebView
  defaultUrl="https://votre-site.com"
  adminPassword="votre-mot-de-passe"
/>
```

### Configuration Admin
Pour accéder au panneau administrateur :
1. Appuyez sur le bouton engrenage (⚙️) en haut à droite
2. Entrez le mot de passe admin (par défaut : `admin123`)
3. Modifiez les paramètres (URL, mot de passe, imprimante)
4. Cliquez sur "Sauvegarder et retourner"

## Génération de l'APK

### Option 1 : Via GitHub Actions (Recommandé)
Voir le fichier `GITHUB_SETUP.md` pour les instructions complètes.

### Option 2 : Localement avec EAS
```bash
# Initialiser EAS (première fois)
eas init

# Générer un APK de développement
eas build --platform android

# Générer un APK de production
eas build --platform android --release
```

### Option 3 : Avec Expo Go
```bash
# Démarrer le serveur
pnpm dev

# Scanner le QR code avec Expo Go sur Android
pnpm qr
```

## Utilisation

### Mode Utilisateur
1. L'application démarre en mode kiosque
2. Le site web s'affiche en plein écran
3. L'utilisateur interagit avec le site normalement
4. Les impressions sont capturées automatiquement
5. Les données sont envoyées à l'imprimante Bluetooth

### Mode Administrateur
1. Appuyez sur le bouton engrenage
2. Entrez le mot de passe admin
3. Modifiez les paramètres selon vos besoins
4. Cliquez sur "Sauvegarder et retourner"

### Configuration de l'Imprimante
1. Dans le panneau admin, cliquez sur "Scanner"
2. Sélectionnez l'imprimante MTP-2 dans la liste
3. Cliquez sur "Test" pour vérifier la connexion
4. Les paramètres sont automatiquement sauvegardés

## Personnalisation

### Changer le Logo
1. Remplacez `assets/images/icon.png` par votre logo
2. Mettez à jour `app.config.ts` avec le champ `logoUrl`
3. Régénérez l'APK

### Modifier les Couleurs
Éditez `theme.config.js` pour personnaliser la palette de couleurs :

```js
const themeColors = {
  primary: { light: '#0a7ea4', dark: '#0a7ea4' },
  background: { light: '#ffffff', dark: '#151718' },
  // ... autres couleurs
};
```

### Ajouter des Fonctionnalités
Les composants sont modulaires et peuvent être étendus :
- `KioskWebView` : Gestion du WebView et du mode kiosque
- `BluetoothPrinter` : Gestion de l'impression Bluetooth
- Créez de nouveaux composants dans `components/`

## Dépannage

### L'application ne démarre pas
```bash
# Nettoyer les caches
rm -rf node_modules .expo
pnpm install
pnpm dev
```

### Erreur de connexion Bluetooth
- Vérifiez que le Bluetooth est activé sur le téléphone
- Assurez-vous que l'imprimante est appairée
- Vérifiez les permissions dans `app.config.ts`

### L'APK ne s'installe pas
- Vérifiez que votre téléphone autorise l'installation d'apps provenant de sources inconnues
- Assurez-vous que l'APK a été généré pour la bonne architecture (arm64-v8a)
- Essayez de désinstaller les versions précédentes

### Le WebView ne charge pas
- Vérifiez que l'URL est correcte (incluez https://)
- Vérifiez la connexion Internet du téléphone
- Consultez les logs du serveur backend

## Ressources

- [Documentation Expo](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/)
- [React Native WebView](https://github.com/react-native-webview/react-native-webview)
- [Expo Secure Store](https://docs.expo.dev/versions/latest/sdk/securestore/)
- [GitHub Actions](https://docs.github.com/en/actions)

## Licence

Ce projet est fourni à titre d'exemple. Modifiez-le selon vos besoins.

## Support

Pour toute question ou problème :
1. Consultez la documentation Expo
2. Vérifiez les logs du serveur de développement
3. Ouvrez une issue sur GitHub

---

**Développé avec Expo SDK 54 et React Native 0.81**
