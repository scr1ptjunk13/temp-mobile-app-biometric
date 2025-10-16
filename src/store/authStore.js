import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  biometricType: null,
  isRegistered: false,
  authStatus: 'idle',
  logs: [],
  commitment: null,
  lastTxHash: null,
  lastAuthTime: null,
  
  setBiometricType: (type) => set({ biometricType: type }),
  setRegistered: (registered) => set({ isRegistered: registered }),
  setAuthStatus: (status) => set({ authStatus: status }),
  
  addLog: (message, type = 'info') => set((state) => ({
    logs: [...state.logs, {
      id: `${Date.now()}-${Math.random()}`,
      timestamp: Date.now(),
      message,
      type,
    }],
  })),
  
  clearLogs: () => set({ logs: [] }),
  
  setCommitment: (commitment) => set({ commitment }),
  
  setLastTx: (txHash) => set({ 
    lastTxHash: txHash, 
    lastAuthTime: Date.now() 
  }),
  
  reset: () => set({
    biometricType: null,
    isRegistered: false,
    authStatus: 'idle',
    logs: [],
    commitment: null,
    lastTxHash: null,
    lastAuthTime: null,
  }),
}));
