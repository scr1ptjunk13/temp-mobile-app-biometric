import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const SuccessScreen = () => {
  const navigation = useNavigation();

  // Mock transaction data (same as PWA)
  const mockTransactionData = {
    hash: '0x1234567890abcdef1234567890abcdef12345678',
    block: Math.floor(Math.random() * 1000000) + 18000000,
    gasUsed: Math.floor(Math.random() * 100000) + 200000,
    time: (Math.random() * 2 + 2).toFixed(1),
  };

  const handleViewEtherscan = () => {
    Linking.openURL(`https://etherscan.io/tx/${mockTransactionData.hash}`);
  };

  const formatHash = (hash) => {
    return `${hash.slice(0, 8)}...${hash.slice(-4)}`;
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {/* Success Icon */}
        <View style={styles.iconContainer}>
          <View style={styles.checkmark}>
            <Text style={styles.checkmarkText}>✓</Text>
          </View>
        </View>

        {/* Success Message */}
        <View style={styles.messageContainer}>
          <Text style={styles.title}>Authentication Successful</Text>
          <Text style={styles.description}>
            Your proof has been verified and submitted
          </Text>
        </View>

        {/* Transaction Details Card */}
        <View style={styles.transactionCard}>
          <Text style={styles.cardTitle}>Transaction Details</Text>
          
          <View style={styles.detailsContainer}>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Hash:</Text>
              <Text style={styles.detailValue}>
                {formatHash(mockTransactionData.hash)}
              </Text>
            </View>
            
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Block:</Text>
              <Text style={styles.detailValue}>
                {mockTransactionData.block.toLocaleString()}
              </Text>
            </View>
            
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Gas Used:</Text>
              <Text style={styles.detailValue}>
                {mockTransactionData.gasUsed.toLocaleString()}
              </Text>
            </View>
            
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Time:</Text>
              <Text style={styles.detailValue}>
                {mockTransactionData.time}s
              </Text>
            </View>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.etherscanButton}
            onPress={handleViewEtherscan}
          >
            <Text style={styles.etherscanButtonText}>🔗 View on Etherscan</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={styles.doneButton}
            onPress={() => navigation.navigate('Auth')}
          >
            <Text style={styles.doneButtonText}>Done</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  content: {
    width: '100%',
    maxWidth: 400,
    alignItems: 'center',
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
  },
  checkmark: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#00ff88',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmarkText: {
    fontSize: 48,
    color: '#000000',
    fontWeight: 'bold',
  },
  messageContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    color: '#888888',
    textAlign: 'center',
  },
  transactionCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 24,
    width: '100%',
    marginBottom: 32,
    borderWidth: 1,
    borderColor: '#333333',
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#888888',
    marginBottom: 16,
    textAlign: 'center',
  },
  detailsContainer: {
    gap: 12,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 14,
    color: '#888888',
  },
  detailValue: {
    fontSize: 14,
    color: '#ffffff',
    fontFamily: 'monospace',
  },
  buttonContainer: {
    width: '100%',
    gap: 12,
  },
  etherscanButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#333333',
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
  },
  etherscanButtonText: {
    color: '#ffffff',
    fontSize: 16,
  },
  doneButton: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
  },
  doneButtonText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default SuccessScreen;
