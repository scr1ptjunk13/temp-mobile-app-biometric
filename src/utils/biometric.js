import * as LocalAuthentication from 'expo-local-authentication';

export const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const generateHash = () => {
  const chars = '0123456789abcdef';
  let hash = '0x';
  for (let i = 0; i < 64; i++) {
    hash += chars[Math.floor(Math.random() * chars.length)];
  }
  return hash;
};

export const generateCommitment = () => {
  return generateHash();
};

export const generateNullifier = () => {
  return generateHash();
};

export const generateTxHash = () => {
  return generateHash();
};

// Enhanced with real biometric authentication
export const authenticateWithBiometrics = async () => {
  try {
    const hasHardware = await LocalAuthentication.hasHardwareAsync();
    const isEnrolled = await LocalAuthentication.isEnrolledAsync();
    
    if (!hasHardware || !isEnrolled) {
      // Fallback to simulation if no biometrics available
      return simulateBiometricScan('touchid');
    }
    
    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: 'Authenticate to continue',
      cancelLabel: 'Cancel',
      fallbackLabel: 'Use Passcode',
    });
    
    return result.success;
  } catch (error) {
    console.error('Biometric authentication error:', error);
    return false;
  }
};

// Keep original simulation for demo purposes
export const simulateBiometricScan = async (type) => {
  // Simulate biometric prompt
  await delay(800);
  
  // In a real app, this would call native biometric APIs
  // For demo, we simulate success
  return true;
};

export const generateZKProof = async () => {
  const startTime = Date.now();
  
  // Simulate proof generation steps
  await delay(150); // Load circuit
  await delay(100); // Prepare witness
  await delay(150); // Run prover
  
  const duration = Date.now() - startTime;
  
  return {
    proof: generateHash(),
    nullifier: generateNullifier(),
    timestamp: Date.now(),
    duration,
  };
};

export const submitTransaction = async (proof) => {
  await delay(800); // Simulate blockchain submission
  return generateTxHash();
};

export const formatHash = (hash, length = 8) => {
  if (!hash) return '';
  return `${hash.slice(0, length)}...${hash.slice(-4)}`;
};

export const formatTimestamp = (timestamp) => {
  const date = new Date(timestamp);
  return date.toLocaleString();
};
