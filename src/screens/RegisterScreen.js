import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuthStore } from '../store/authStore';
import { useBiometric } from '../hooks/useBiometric';

const RegisterScreen = () => {
  const navigation = useNavigation();
  const [selectedType, setSelectedType] = useState(null);
  const [step, setStep] = useState(1);
  const [showLogs, setShowLogs] = useState(false);
  
  const { registerBiometric, isProcessing } = useBiometric();
  const { logs, isRegistered, setBiometricType } = useAuthStore();

  useEffect(() => {
    if (isRegistered && step === 2) {
      setTimeout(() => {
        setStep(3);
        setTimeout(() => {
          navigation.navigate('Auth');
        }, 2000);
      }, 1000);
    }
  }, [isRegistered, step, navigation]);

  const handleSelectType = (type) => {
    setSelectedType(type);
    setBiometricType(type);
  };

  const handleStartScan = async () => {
    if (!selectedType) return;
    setStep(2);
    setShowLogs(true);
    await registerBiometric(selectedType);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('Onboarding')}>
          <Text style={styles.backButton}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.stepIndicator}>Step {step}/3</Text>
      </View>

      <View style={styles.content}>
        {/* Title */}
        <View style={styles.titleContainer}>
          <Text style={styles.title}>Register Biometric</Text>
          <Text style={styles.description}>
            {step === 1 && 'Choose your authentication method'}
            {step === 2 && 'Scanning and generating proof...'}
            {step === 3 && 'Registration complete!'}
          </Text>
        </View>

        {/* Step Content */}
        {step === 1 && (
          <View style={styles.selectorContainer}>
            <TouchableOpacity
              style={[
                styles.typeButton,
                selectedType === 'touchid' && styles.selectedTypeButton
              ]}
              onPress={() => handleSelectType('touchid')}
            >
              <Text style={styles.typeButtonText}>👆 Touch ID</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[
                styles.typeButton,
                selectedType === 'faceid' && styles.selectedTypeButton
              ]}
              onPress={() => handleSelectType('faceid')}
            >
              <Text style={styles.typeButtonText}>👤 Face ID</Text>
            </TouchableOpacity>

            {selectedType && (
              <TouchableOpacity
                style={styles.startButton}
                onPress={handleStartScan}
              >
                <Text style={styles.startButtonText}>
                  Scan {selectedType === 'faceid' ? 'Face' : 'Fingerprint'}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        )}

        {step === 2 && (
          <View style={styles.scanningContainer}>
            <View style={styles.biometricIcon}>
              <Text style={styles.biometricIconText}>
                {selectedType === 'faceid' ? '👤' : '👆'}
              </Text>
            </View>
            <Text style={styles.scanningText}>Scanning...</Text>
          </View>
        )}

        {step === 3 && (
          <View style={styles.successContainer}>
            <Text style={styles.successIcon}>✓</Text>
            <Text style={styles.successTitle}>Success!</Text>
            <Text style={styles.successDescription}>
              Redirecting to authentication...
            </Text>
          </View>
        )}

        {/* Progress Logger */}
        {showLogs && logs.length > 0 && (
          <View style={styles.logsContainer}>
            <ScrollView style={styles.logsScroll} showsVerticalScrollIndicator={false}>
              {logs.map((log) => (
                <View key={log.id} style={styles.logEntry}>
                  <Text style={[styles.logText, styles[`log${log.type.charAt(0).toUpperCase() + log.type.slice(1)}`]]}>
                    {log.message}
                  </Text>
                </View>
              ))}
            </ScrollView>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 20,
  },
  backButton: {
    color: '#ffffff',
    fontSize: 16,
  },
  stepIndicator: {
    color: '#888888',
    fontSize: 14,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    color: '#888888',
    textAlign: 'center',
  },
  selectorContainer: {
    alignItems: 'center',
    gap: 16,
  },
  typeButton: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    paddingVertical: 20,
    paddingHorizontal: 40,
    borderWidth: 2,
    borderColor: '#333333',
    width: '100%',
    alignItems: 'center',
  },
  selectedTypeButton: {
    borderColor: '#00ff88',
    backgroundColor: '#002211',
  },
  typeButtonText: {
    color: '#ffffff',
    fontSize: 18,
  },
  startButton: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    paddingVertical: 16,
    paddingHorizontal: 32,
    marginTop: 24,
  },
  startButtonText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: '600',
  },
  scanningContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  biometricIcon: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#1a1a1a',
    borderWidth: 2,
    borderColor: '#00ff88',
    alignItems: 'center',
    justifyContent: 'center',
  },
  biometricIconText: {
    fontSize: 48,
  },
  scanningText: {
    color: '#00ff88',
    fontSize: 14,
    marginTop: 20,
  },
  successContainer: {
    alignItems: 'center',
    paddingVertical: 48,
  },
  successIcon: {
    fontSize: 96,
    color: '#00ff88',
    marginBottom: 16,
  },
  successTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  successDescription: {
    fontSize: 16,
    color: '#888888',
    textAlign: 'center',
  },
  logsContainer: {
    marginTop: 24,
    backgroundColor: '#1a1a1a',
    borderRadius: 8,
    padding: 16,
    maxHeight: 300,
  },
  logsScroll: {
    flex: 1,
  },
  logEntry: {
    marginBottom: 8,
  },
  logText: {
    fontSize: 12,
    fontFamily: 'monospace',
  },
  logInfo: {
    color: '#888888',
  },
  logSuccess: {
    color: '#00ff88',
  },
  logError: {
    color: '#ff4444',
  },
  logLoading: {
    color: '#ffaa00',
  },
});

export default RegisterScreen;
