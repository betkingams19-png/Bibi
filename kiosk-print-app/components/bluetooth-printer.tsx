import React, { useState, useEffect } from 'react';
import { View, Text, Pressable, StyleSheet, FlatList, Alert } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useColors } from '@/hooks/use-colors';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface BluetoothDevice {
  id: string;
  name: string;
  address: string;
  isConnected?: boolean;
}

interface BluetoothPrinterProps {
  onDeviceSelected?: (device: BluetoothDevice) => void;
}

export function BluetoothPrinter({ onDeviceSelected }: BluetoothPrinterProps) {
  const colors = useColors();
  const [devices, setDevices] = useState<BluetoothDevice[]>([]);
  const [selectedDevice, setSelectedDevice] = useState<BluetoothDevice | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    loadSelectedDevice();
  }, []);

  const loadSelectedDevice = async () => {
    try {
      const saved = await AsyncStorage.getItem('selectedBluetoothDevice');
      if (saved) {
        const device = JSON.parse(saved);
        setSelectedDevice(device);
      }
    } catch (error) {
      console.error('Erreur lors du chargement du périphérique:', error);
    }
  };

  const scanDevices = async () => {
    setIsScanning(true);
    try {
      // Simulation de scan Bluetooth
      // En production, utiliser react-native-ble-plx ou react-native-bluetooth-classic
      const mockDevices: BluetoothDevice[] = [
        {
          id: '1',
          name: 'MTP-2 Printer',
          address: '00:1A:7D:DA:71:13',
          isConnected: false,
        },
        {
          id: '2',
          name: 'Thermal Printer',
          address: '00:1A:7D:DA:71:14',
          isConnected: false,
        },
      ];
      
      setDevices(mockDevices);
      Alert.alert('Scan terminé', `${mockDevices.length} périphérique(s) trouvé(s)`);
    } catch (error) {
      console.error('Erreur lors du scan:', error);
      Alert.alert('Erreur', 'Impossible de scanner les périphériques Bluetooth');
    } finally {
      setIsScanning(false);
    }
  };

  const connectDevice = async (device: BluetoothDevice) => {
    try {
      setSelectedDevice(device);
      setIsConnected(true);
      await AsyncStorage.setItem('selectedBluetoothDevice', JSON.stringify(device));
      
      if (onDeviceSelected) {
        onDeviceSelected(device);
      }
      
      Alert.alert('Succès', `Connecté à ${device.name}`);
    } catch (error) {
      console.error('Erreur lors de la connexion:', error);
      Alert.alert('Erreur', 'Impossible de se connecter au périphérique');
    }
  };

  const disconnectDevice = async () => {
    try {
      setSelectedDevice(null);
      setIsConnected(false);
      await AsyncStorage.removeItem('selectedBluetoothDevice');
      Alert.alert('Déconnecté', 'Périphérique déconnecté');
    } catch (error) {
      console.error('Erreur lors de la déconnexion:', error);
    }
  };

  const printTest = async () => {
    if (!selectedDevice) {
      Alert.alert('Erreur', 'Aucun périphérique sélectionné');
      return;
    }

    try {
      // Simulation d'impression
      Alert.alert('Impression', `Envoi d'un test d'impression à ${selectedDevice.name}`);
      // En production, envoyer les données ESC/POS à l'imprimante
    } catch (error) {
      console.error('Erreur lors de l\'impression:', error);
      Alert.alert('Erreur', 'Impossible d\'imprimer');
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
          Imprimante Bluetooth
        </Text>

        {/* Périphérique sélectionné */}
        <View style={[styles.selectedDevice, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={styles.deviceInfo}>
            <MaterialIcons
              name={isConnected ? 'bluetooth-connected' : 'bluetooth-disabled'}
              size={24}
              color={isConnected ? colors.success : colors.muted}
            />
            <View style={styles.deviceText}>
              <Text style={[styles.deviceName, { color: colors.foreground }]}>
                {selectedDevice?.name || 'Aucun périphérique'}
              </Text>
              <Text style={[styles.deviceAddress, { color: colors.muted }]}>
                {selectedDevice?.address || 'Non connecté'}
              </Text>
            </View>
          </View>

          {selectedDevice && (
            <Pressable
              onPress={disconnectDevice}
              style={[styles.disconnectButton, { backgroundColor: colors.error }]}
            >
              <MaterialIcons name="close" size={18} color="white" />
            </Pressable>
          )}
        </View>

        {/* Boutons d'action */}
        <View style={styles.buttonGroup}>
          <Pressable
            onPress={scanDevices}
            disabled={isScanning}
            style={[
              styles.button,
              { backgroundColor: colors.primary, opacity: isScanning ? 0.6 : 1 }
            ]}
          >
            <MaterialIcons name="bluetooth-searching" size={20} color="white" />
            <Text style={styles.buttonText}>
              {isScanning ? 'Scan en cours...' : 'Scanner'}
            </Text>
          </Pressable>

          <Pressable
            onPress={printTest}
            disabled={!selectedDevice}
            style={[
              styles.button,
              { backgroundColor: colors.success, opacity: !selectedDevice ? 0.6 : 1 }
            ]}
          >
            <MaterialIcons name="print" size={20} color="white" />
            <Text style={styles.buttonText}>Test</Text>
          </Pressable>
        </View>
      </View>

      {/* Liste des périphériques */}
      {devices.length > 0 && (
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
            Périphériques disponibles
          </Text>

          <FlatList
            data={devices}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            renderItem={({ item }) => (
              <Pressable
                onPress={() => connectDevice(item)}
                style={[
                  styles.deviceItem,
                  {
                    backgroundColor: colors.surface,
                    borderColor: selectedDevice?.id === item.id ? colors.primary : colors.border,
                  }
                ]}
              >
                <View style={styles.deviceItemContent}>
                  <MaterialIcons name="devices-other" size={20} color={colors.primary} />
                  <View style={styles.deviceItemText}>
                    <Text style={[styles.deviceItemName, { color: colors.foreground }]}>
                      {item.name}
                    </Text>
                    <Text style={[styles.deviceItemAddress, { color: colors.muted }]}>
                      {item.address}
                    </Text>
                  </View>
                </View>
                {selectedDevice?.id === item.id && (
                  <MaterialIcons name="check-circle" size={20} color={colors.success} />
                )}
              </Pressable>
            )}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  selectedDevice: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  deviceInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  deviceText: {
    flex: 1,
  },
  deviceName: {
    fontSize: 14,
    fontWeight: '600',
  },
  deviceAddress: {
    fontSize: 12,
    marginTop: 4,
  },
  disconnectButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonGroup: {
    flexDirection: 'row',
    gap: 12,
  },
  button: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  deviceItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },
  deviceItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  deviceItemText: {
    flex: 1,
  },
  deviceItemName: {
    fontSize: 14,
    fontWeight: '600',
  },
  deviceItemAddress: {
    fontSize: 12,
    marginTop: 4,
  },
});
