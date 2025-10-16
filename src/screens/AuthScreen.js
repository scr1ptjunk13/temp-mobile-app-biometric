import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuthStore } from '../store/authStore';
import { useProofGeneration } from '../hooks/useProofGeneration';
import { formatTimestamp } from '../utils/biometric';

const AuthScreen = () => {
  const navigation = useNavigation();
  const [showLogs, setShowLogs] = useState(false);
  
  const { authenticate, isGenerating } = useProofGeneration();
  const { 
    biometricType, 
    authStatus, 
    logs, 
    lastAuthTime,
    isRegistered,
  } = useAuthStore();

  useEffect(() => {
    if (authStatus === 'success' && !isGenerating) {
      setTimeout(() => {
        navigation.navigate('Success');
      }, 1500);
    }
  }, [authStatus, isGenerating, navigation]);

  const handleAuth = async () => {
    if (!isRegistered) {
      navigation.navigate('Register');
      return;
    }
    setShowLogs(true);
    await authenticate();
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity>
          <Text style={styles.headerButton}>☰</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Logs')}>
          <Text style={styles.headerButton}>⚙</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        {/* User Avatar */}
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Text style={styles.avatarIcon}>👤</Text>
          </View>
        </View>

        {/* Welcome Text */}
        <View style={styles.welcomeContainer}>
          <Text style={styles.welcomeTitle}>Welcome Back</Text>
          <Text style={styles.welcomeDescription}>
            Authenticate to continue
          </Text>
        </View>

        {/* Authentication Button */}
        <View style={styles.authButtonContainer}>
          <TouchableOpacity
            style={[
              styles.authButton,
              isAuthenticating && styles.authButtonLoading
            ]}
            onPress={handleAuth}
            disabled={isAuthenticating}
          >
            <Text style={styles.authButtonText}>
              {isAuthenticating ? 'Authenticating...' : '👆 Touch ID'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Status Card */}
        <View style={styles.statusCard}>
          <View style={styles.statusIndicator}>
            <Text style={styles.statusDot}>●</Text>
          </View>
          <View style={styles.statusContent}>
            <Text style={styles.statusTitle}>
              {isAuthenticating ? 'Authenticating...' : 'Ready'}
            </Text>
            <Text style={styles.statusDescription}>
              Never authenticated
            </Text>
          </View>
        </View>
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
  headerButton: {
    color: '#ffffff',
    fontSize: 20,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  avatarContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  avatar: {
    width: 128,
    height: 128,
    borderRadius: 64,
    backgroundColor: '#1a1a1a',
    borderWidth: 2,
    borderColor: '#333333',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarIcon: {
    fontSize: 64,
    color: '#ffffff',
  },
  welcomeContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  welcomeTitle: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  welcomeDescription: {
    fontSize: 16,
    color: '#888888',
    textAlign: 'center',
  },
  authButtonContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  authButton: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingVertical: 20,
    paddingHorizontal: 40,
    minWidth: 200,
    alignItems: 'center',
  },
  authButtonLoading: {
    backgroundColor: '#333333',
  },
  authButtonText: {
    color: '#000000',
    fontSize: 18,
    fontWeight: '600',
  },
  statusCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#333333',
    width: '100%',
    maxWidth: 400,
  },
  statusIndicator: {
    marginRight: 16,
  },
  statusDot: {
    color: '#00ff88',
    fontSize: 20,
  },
  statusContent: {
    flex: 1,
  },
  statusTitle: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  statusDescription: {
    color: '#888888',
    fontSize: 14,
  },
});

export default AuthScreen;
