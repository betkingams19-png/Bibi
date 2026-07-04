# Kiosk Print App - TODO

## Fonctionnalités Principales

### Mode Kiosk
- [x] WebView plein écran pour afficher le site web
- [x] Blocage des gestes système (swipe de retour, etc.)
- [x] Interception des liens pour rester dans le WebView
- [x] Bouton engrenage (⚙️) discret en haut à droite
- [x] Gestion des permissions Bluetooth

### Accès Admin
- [x] Modal de saisie du mot de passe
- [x] Validation du mot de passe
- [x] Écran Admin avec paramètres
- [x] Modification de l'URL du site web
- [x] Modification du mot de passe admin
- [x] Stockage sécurisé du mot de passe (chiffrement)
- [x] Activation/désactivation du mode kiosque

### Impression Bluetooth
- [x] Scan des appareils Bluetooth disponibles
- [x] Appairage des imprimantes
- [x] Sélection de l'imprimante par défaut
- [ ] Capture des données d'impression depuis le WebView
- [ ] Envoi des données à l'imprimante thermique (MTP-2)
- [ ] Gestion des erreurs de connexion Bluetooth
- [ ] Récupération automatique en cas de déconnexion

### Persistance des Données
- [x] Sauvegarde de l'URL du site web
- [x] Sauvegarde du mot de passe admin (chiffré)
- [x] Sauvegarde de l'adresse MAC de l'imprimante
- [x] Sauvegarde de l'état du mode kiosque

### Branding et Configuration
- [x] Génération du logo de l'application
- [x] Mise à jour de app.config.ts avec le nom et le logo
- [x] Configuration des icônes Android et iOS

### GitHub Actions
- [x] Création du workflow de build APK
- [ ] Configuration des secrets GitHub
- [ ] Test du workflow de compilation

## Améliorations Futures
- [ ] Historique des impressions
- [ ] Statistiques d'utilisation
- [ ] Support de plusieurs imprimantes
- [ ] Interface de configuration avancée
- [ ] Logs détaillés des impressions
