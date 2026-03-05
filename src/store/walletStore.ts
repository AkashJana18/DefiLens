import AsyncStorage from '@react-native-async-storage/async-storage'
import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

type WalletStore = {
  walletAddress: string | null
  isConnected: boolean
  connectWallet: (walletAddress: string) => void
  disconnectWallet: () => void
}

export const useWalletStore = create<WalletStore>()(
  persist(
    (set) => ({
      walletAddress: null,
      isConnected: false,
      connectWallet: (walletAddress) =>
        set({
          walletAddress,
          isConnected: true,
        }),
      disconnectWallet: () =>
        set({
          walletAddress: null,
          isConnected: false,
        }),
    }),
    {
      name: 'defilens.wallet',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        walletAddress: state.walletAddress,
      }),
    },
  ),
)
