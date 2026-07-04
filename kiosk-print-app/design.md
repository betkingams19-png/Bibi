# Design - Kiosk Print App

## Vue d'ensemble
Application mobile de type kiosque affichant un site web en plein écran, verrouillée par défaut, avec accès administrateur via un bouton engrenage discret. Support de l'impression sur imprimantes Bluetooth thermiques.

## Orientation et Ergonomie
- **Orientation** : Portrait (9:16)
- **Interaction** : Optimisée pour une main (bouton engrenage en haut à droite, facilement accessible au pouce)
- **Philosophie** : Minimaliste, discret, non intrusif

## Écrans

### 1. Écran Principal (Kiosk Mode)
**Contenu** :
- WebView plein écran affichant le site web configuré
- Bouton engrenage (⚙️) discret en haut à droite
- Barre de statut système visible (heure, batterie, signal)
- Pas de barre de navigation visible

**Fonctionnalité** :
- Affichage du site web sans possibilité de navigation externe
- Gestion des gestes : blocage des gestes système (swipe de retour, etc.)
- Interception des liens : les clics restent dans le WebView
- Capture des données d'impression depuis le site web

### 2. Modal Admin (Accès Protégé)
**Déclencheur** : Appui sur le bouton engrenage

**Contenu** :
- Champ de saisie pour le mot de passe
- Boutons "Valider" et "Annuler"
- Message d'erreur si mot de passe incorrect
- Clavier numérique/alphanumérique selon configuration

**Fonctionnalité** :
- Validation du mot de passe
- Accès à l'écran Admin si succès
- Fermeture de la modal si annulation

### 3. Écran Admin
**Contenu** :
- URL du site web (champ éditable)
- Mot de passe admin (champ éditable, masqué)
- État du Bluetooth (connecté/déconnecté)
- Liste des imprimantes Bluetooth disponibles
- Bouton "Déverrouiller le mode kiosque"
- Bouton "Retour au kiosque"

**Fonctionnalité** :
- Modification de l'URL du site web
- Modification du mot de passe admin
- Scan et appairage des imprimantes Bluetooth
- Sélection de l'imprimante par défaut
- Activation/désactivation du mode kiosque
- Sauvegarde locale des paramètres

## Flux Utilisateur Principal

### Flux Utilisateur Normal
1. Utilisateur ouvre l'app
2. Écran Kiosk s'affiche avec le site web
3. Utilisateur interagit avec le site web
4. Données d'impression capturées automatiquement
5. Impression envoyée à l'imprimante Bluetooth

### Flux Administrateur
1. Utilisateur appuie sur engrenage (⚙️)
2. Modal de mot de passe s'affiche
3. Utilisateur entre le mot de passe
4. Accès à l'écran Admin
5. Modification des paramètres
6. Retour au mode Kiosk

## Couleurs et Thème
- **Fond** : Blanc (#FFFFFF) en clair, Gris foncé (#151718) en sombre
- **Texte principal** : Noir (#11181C) en clair, Blanc (#ECEDEE) en sombre
- **Accent** : Bleu (#0a7ea4)
- **Erreur** : Rouge (#EF4444)
- **Succès** : Vert (#22C55E)

## Permissions Requises
- **Bluetooth** : Connexion et communication avec imprimantes
- **Bluetooth Admin** : Scan et appairage des appareils
- **Internet** : Chargement du site web
- **Accès réseau** : Communication avec le serveur backend (si nécessaire)

## Données Persistantes
- URL du site web
- Mot de passe admin (chiffré)
- Adresse MAC de l'imprimante sélectionnée
- État du mode kiosque (verrouillé/déverrouillé)
- Historique d'impressions (optionnel)

## Considérations Techniques
- WebView isolée avec gestion des permissions
- Interception des événements d'impression du site web
- Communication Bluetooth via modules natifs
- Stockage sécurisé du mot de passe admin
- Gestion des états de connexion Bluetooth
- Récupération automatique en cas de déconnexion
