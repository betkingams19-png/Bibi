# Configuration GitHub pour Générer l'APK

Ce guide explique comment configurer votre application sur GitHub pour générer automatiquement des fichiers APK.

## Prérequis

1. Un compte GitHub (gratuit ou payant)
2. Un compte Expo (gratuit sur https://expo.dev)
3. Git installé sur votre ordinateur

## Étapes de Configuration

### 1. Créer un dépôt GitHub

1. Allez sur https://github.com/new
2. Nommez votre dépôt `kiosk-print-app`
3. Choisissez "Private" ou "Public" selon vos préférences
4. Cliquez sur "Create repository"

### 2. Pousser le code vers GitHub

```bash
cd /home/ubuntu/kiosk-print-app

# Initialiser le dépôt Git (si pas déjà fait)
git init
git add .
git commit -m "Initial commit: Kiosk Print App"

# Ajouter le dépôt distant (remplacez USERNAME et REPO)
git remote add origin https://github.com/USERNAME/kiosk-print-app.git

# Pousser le code
git branch -M main
git push -u origin main
```

### 3. Créer un Token Expo

1. Allez sur https://expo.dev/accounts/[votre-username]/tokens
2. Cliquez sur "Create Token"
3. Donnez un nom au token (ex: "GitHub Actions")
4. Copiez le token généré

### 4. Ajouter le Secret GitHub

1. Allez sur votre dépôt GitHub
2. Cliquez sur "Settings" → "Secrets and variables" → "Actions"
3. Cliquez sur "New repository secret"
4. Nommez-le `EAS_TOKEN`
5. Collez le token Expo
6. Cliquez sur "Add secret"

### 5. Configurer EAS Build

Installez EAS CLI localement et initialisez votre projet :

```bash
npm install -g eas-cli
cd /home/ubuntu/kiosk-print-app
eas init
```

Cela créera un fichier `eas.json` avec la configuration de build.

### 6. Déclencher la Build

Vous avez deux options :

#### Option A : Build automatique (à chaque push)
Le workflow GitHub Actions se déclenche automatiquement à chaque push sur la branche `main`.

#### Option B : Build manuelle
1. Allez sur votre dépôt GitHub
2. Cliquez sur l'onglet "Actions"
3. Sélectionnez le workflow "Build APK"
4. Cliquez sur "Run workflow"

### 7. Télécharger l'APK

Une fois la build terminée :

1. Allez sur l'onglet "Actions"
2. Cliquez sur le workflow terminé
3. Téléchargez l'artefact "kiosk-print-app-apk"
4. Extrayez le fichier `.apk`
5. Transférez-le sur votre téléphone Android
6. Installez-le en double-cliquant sur le fichier

## Dépannage

### Erreur : "EAS_TOKEN not found"
- Vérifiez que le secret `EAS_TOKEN` est bien configuré dans les paramètres GitHub
- Assurez-vous que le token n'a pas expiré

### Erreur : "Build failed"
- Consultez les logs du workflow pour plus de détails
- Vérifiez que `eas.json` est correctement configuré
- Assurez-vous que toutes les dépendances sont installées

### L'APK ne s'installe pas
- Vérifiez que votre téléphone autorise l'installation d'apps provenant de sources inconnues
- Assurez-vous que l'APK a été généré pour la bonne architecture (arm64-v8a ou armeabi-v7a)

## Configuration Avancée

### Personnaliser le Workflow

Modifiez `.github/workflows/build-apk.yml` pour :
- Changer les branches déclenchant la build
- Ajouter des étapes de test
- Configurer des notifications Slack/Discord
- Publier automatiquement les releases

### Générer des Builds de Release

Pour générer une build de release signée :

```bash
eas build --platform android --release
```

Cela générera un APK optimisé et signé prêt pour la production.

## Ressources Utiles

- [Documentation Expo EAS Build](https://docs.expo.dev/build/introduction/)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [React Native WebView Documentation](https://github.com/react-native-webview/react-native-webview)
- [Expo Bluetooth Documentation](https://docs.expo.dev/versions/latest/sdk/bluetooth-classic/)

## Support

Pour toute question ou problème :
1. Consultez les logs GitHub Actions
2. Vérifiez la documentation Expo
3. Ouvrez une issue sur le dépôt GitHub
