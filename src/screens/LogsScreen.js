import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuthStore } from '../store/authStore';
import { formatTimestamp } from '../utils/biometric';

const LogsScreen = () => {
  const navigation = useNavigation();
  const { logs, clearLogs } = useAuthStore();

  const getLogTypeStyle = (type) => {
    switch (type) {
      case 'success':
        return styles.logSuccess;
      case 'error':
        return styles.logError;
      case 'loading':
        return styles.logLoading;
      case 'info':
      default:
        return styles.logInfo;
    }
  };

  const getLogTypeIcon = (type) => {
    switch (type) {
      case 'success':
        return '✓';
      case 'error':
        return '✗';
      case 'loading':
        return '⟳';
      case 'info':
      default:
        return 'ℹ';
    }
  };

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString();
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Debug Logs</Text>
        <TouchableOpacity onPress={clearLogs} disabled={logs.length === 0}>
          <Text style={[styles.clearButton, logs.length === 0 && styles.clearButtonDisabled]}>Clear</Text>
        </TouchableOpacity>
      </View>

      {/* Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{logs.length}</Text>
          <Text style={styles.statLabel}>Total Logs</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>
            {logs.filter(log => log.type === 'success').length}
          </Text>
          <Text style={styles.statLabel}>Success</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>
            {logs.filter(log => log.type === 'error').length}
          </Text>
          <Text style={styles.statLabel}>Errors</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>
            {logs.filter(log => log.type === 'loading').length}
          </Text>
          <Text style={styles.statLabel}>Loading</Text>
        </View>
      </View>

      {/* Logs List */}
      {logs.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>📋</Text>
          <Text style={styles.emptyTitle}>No Logs Yet</Text>
          <Text style={styles.emptyDescription}>
            Logs will appear here when you perform biometric operations
          </Text>
        </View>
      ) : (
        <ScrollView style={styles.logsList} showsVerticalScrollIndicator={false}>
          {logs.map((log) => (
          <View key={log.id} style={styles.logEntry}>
            <View style={styles.logHeader}>
              <View style={styles.logTypeContainer}>
                <Text style={[styles.logTypeIcon, getLogTypeStyle(log.type)]}>
                  {getLogTypeIcon(log.type)}
                </Text>
                <Text style={[styles.logType, getLogTypeStyle(log.type)]}>
                  {log.type.toUpperCase()}
                </Text>
              </View>
              <Text style={styles.logTimestamp}>
                {formatTimestamp(log.timestamp)}
              </Text>
            </View>
            <Text style={[styles.logMessage, getLogTypeStyle(log.type)]}>
              {log.message}
            </Text>
          </View>
        ))}
        </ScrollView>
      )}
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
    minWidth: 60,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  clearButton: {
    color: '#ff4444',
    fontSize: 16,
    minWidth: 60,
    textAlign: 'right',
  },
  clearButtonDisabled: {
    color: '#444444',
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  emptyDescription: {
    fontSize: 16,
    color: '#888888',
    textAlign: 'center',
    maxWidth: 300,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 24,
    paddingVertical: 20,
    backgroundColor: '#1a1a1a',
    marginHorizontal: 24,
    marginBottom: 20,
    borderRadius: 12,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#888888',
  },
  logsList: {
    flex: 1,
    paddingHorizontal: 24,
  },
  logEntry: {
    backgroundColor: '#1a1a1a',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#333333',
  },
  logHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  logTypeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logTypeIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  logType: {
    fontSize: 12,
    fontWeight: '600',
    fontFamily: 'monospace',
  },
  logTimestamp: {
    fontSize: 12,
    color: '#666666',
    fontFamily: 'monospace',
  },
  logMessage: {
    fontSize: 14,
    fontFamily: 'monospace',
    lineHeight: 20,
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

export default LogsScreen;
