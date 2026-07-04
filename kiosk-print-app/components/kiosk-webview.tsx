import React, { useRef, useState, useEffect } from 'react';
import { View, StyleSheet, Pressable, Text, Modal, TextInput, Alert } from 'react-native';
import { WebView as RNWebView } from 'react-native-webview';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { MaterialIcons } from '@expo/vector-icons';
import { useColors } from '@/hooks/use-colors';

interface KioskWebViewProps {
  defaultUrl?: string;
  adminPassword?: string;
}

export function KioskWebView({ 
  defaultUrl = 'https://example.com',
  adminPassword = 'admin123'
}: KioskWebViewProps) {
  const colors = useColors();
  const webViewRef = useRef<RNWebView>(null);
  
  const [url, setUrl] = useState(defaultUrl);
  const [isLocked, setIsLocked] = useState(true);
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [adminInput, setAdminInput] = useState('');
  const [adminAttempts, setAdminAttempts] = useState(0);
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [editUrl, setEditUrl] = useState(url);
  const [editPassword, setEditPassword] = useState(adminPassword);
  const [bluetoothDevices, setBluetoothDevices] = useState<any[]>([]);

  // Charger les paramètres au démarrage
  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const savedUrl = await AsyncStorage.getItem('kioskUrl');
      const savedPassword = await SecureStore.getItemAsync('adminPassword');
      const savedLocked = await AsyncStorage.getItem('kioskLocked');
      
      if (savedUrl) setUrl(savedUrl);
      if (savedUrl) setEditUrl(savedUrl);
      if (savedPassword) setEditPassword(savedPassword);
      if (savedLocked !== null) setIsLocked(JSON.parse(savedLocked));
    } catch (error) {
      console.error('Erreur lors du chargement des paramètres:', error);
    }
  };

  const saveSettings = async () => {
    try {
      await AsyncStorage.setItem('kioskUrl', editUrl);
      await SecureStore.setItemAsync('adminPassword', editPassword);
      await AsyncStorage.setItem('kioskLocked', JSON.stringify(isLocked));
      setUrl(editUrl);
      Alert.alert('Succès', 'Paramètres sauvegardés');
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error);
      Alert.alert('Erreur', 'Impossible de sauvegarder les paramètres');
    }
  };

  const handleAdminPress = () => {
    setShowAdminModal(true);
    setAdminInput('');
    setAdminAttempts(0);
  };

  const handlePasswordSubmit = () => {
    if (adminInput === editPassword) {
      setShowAdminModal(false);
      setShowAdminPanel(true);
    } else {
      setAdminAttempts(prev => prev + 1);
      setAdminInput('');
      
      if (adminAttempts >= 2) {
        Alert.alert('Accès refusé', 'Trop de tentatives. Réessayez plus tard.');
        setShowAdminModal(false);
      } else {
        Alert.alert('Erreur', 'Mot de passe incorrect');
      }
    }
  };

  const handleToggleLock = () => {
    setIsLocked(!isLocked);
  };

  const handleSaveAndReturn = () => {
    saveSettings();
    setShowAdminPanel(false);
  };

  const handleReturnToKiosk = () => {
    setShowAdminPanel(false);
  };

  const handleWebViewMessage = (event: any) => {
    try {
      const data = JSON.parse(event.nativeEvent.data);
      
      if (data.type === 'print') {
        // Capturer les données d'impression
        console.log('Données d\'impression capturées:', data.content);
        // TODO: Envoyer à l'imprimante Bluetooth
        Alert.alert('Impression', 'Données capturées (impression non encore implémentée)');
      }
    } catch (error) {
      console.error('Erreur lors du traitement du message:', error);
    }
  };

  const injectedJavaScript = `
    (function() {
      // Intercepter les appels d'impression
      window.print = function() {
        window.ReactNativeWebView.postMessage(JSON.stringify({
          type: 'print',
          content: document.documentElement.innerHTML
        }));
      };
      
      // Bloquer les gestes de navigation
      document.addEventListener('touchstart', function(e) {
        // Permettre les interactions normales
      }, false);
    })();
  `;

  if (showAdminPanel) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.adminHeader}>
          <Text style={[styles.adminTitle, { color: colors.foreground }]}>
            Panneau Administrateur
          </Text>
          <Pressable onPress={handleReturnToKiosk}>
            <MaterialIcons name="close" size={24} color={colors.foreground} />
          </Pressable>
        </View>

        <View style={styles.adminContent}>
          <Text style={[styles.label, { color: colors.foreground }]}>URL du site web</Text>
          <TextInput
            style={[styles.input, { borderColor: colors.border, color: colors.foreground }]}
            value={editUrl}
            onChangeText={setEditUrl}
            placeholder="https://example.com"
            placeholderTextColor={colors.muted}
          />

          <Text style={[styles.label, { color: colors.foreground }]}>Mot de passe admin</Text>
          <TextInput
            style={[styles.input, { borderColor: colors.border, color: colors.foreground }]}
            value={editPassword}
            onChangeText={setEditPassword}
            placeholder="Mot de passe"
            placeholderTextColor={colors.muted}
            secureTextEntry
          />

          <View style={styles.lockToggle}>
            <Text style={[styles.label, { color: colors.foreground }]}>Mode kiosque</Text>
            <Pressable
              onPress={handleToggleLock}
              style={[
                styles.toggleButton,
                { backgroundColor: isLocked ? colors.success : colors.error }
              ]}
            >
              <Text style={styles.toggleText}>
                {isLocked ? 'Verrouillé' : 'Déverrouillé'}
              </Text>
            </Pressable>
          </View>

          <Pressable
            onPress={handleSaveAndReturn}
            style={[styles.saveButton, { backgroundColor: colors.primary }]}
          >
            <Text style={styles.saveButtonText}>Sauvegarder et retourner</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* WebView */}
      {/* @ts-ignore */}
      <RNWebView
        ref={webViewRef}
        source={{ uri: url }}
        style={styles.webview}
        onMessage={handleWebViewMessage}
        injectedJavaScript={injectedJavaScript}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        startInLoadingState={true}
        scalesPageToFit={true}
        scrollEnabled={true}
        allowsBackForwardNavigationGestures={!isLocked}
      />

      {/* Bouton engrenage */}
      <Pressable
        onPress={handleAdminPress}
        style={[styles.gearButton, { backgroundColor: colors.primary }]}
      >
        <MaterialIcons name="settings" size={24} color="white" />
      </Pressable>

      {/* Modal de mot de passe */}
      <Modal
        visible={showAdminModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowAdminModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: colors.surface }]}>
            <Text style={[styles.modalTitle, { color: colors.foreground }]}>
              Accès administrateur
            </Text>
            <Text style={[styles.modalSubtitle, { color: colors.muted }]}>
              Entrez le mot de passe admin
            </Text>

            <TextInput
              style={[styles.passwordInput, { borderColor: colors.border, color: colors.foreground }]}
              value={adminInput}
              onChangeText={setAdminInput}
              placeholder="Mot de passe"
              placeholderTextColor={colors.muted}
              secureTextEntry
              autoFocus
            />

            <View style={styles.modalButtons}>
              <Pressable
                onPress={() => setShowAdminModal(false)}
                style={[styles.modalButton, { backgroundColor: colors.border }]}
              >
                <Text style={[styles.modalButtonText, { color: colors.foreground }]}>
                  Annuler
                </Text>
              </Pressable>

              <Pressable
                onPress={handlePasswordSubmit}
                style={[styles.modalButton, { backgroundColor: colors.primary }]}
              >
                <Text style={styles.modalButtonText}>Valider</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  webview: {
    flex: 1,
  },
  gearButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    zIndex: 10,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '80%',
    borderRadius: 12,
    padding: 20,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  modalSubtitle: {
    fontSize: 14,
    marginBottom: 16,
  },
  passwordInput: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    fontSize: 16,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  modalButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
  },
  adminHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  adminTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  adminContent: {
    flex: 1,
    padding: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  lockToggle: {
    marginTop: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  toggleButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  toggleText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 14,
  },
  saveButton: {
    marginTop: 24,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  saveButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});
