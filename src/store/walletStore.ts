import { create } from 'zustand'

type WalletStore = {
  walletAddress: string | null
  isConnected: boolean
  connectWallet: (walletAddress: string) => void
  disconnectWallet: () => void
}

export const useWalletStore = create<WalletStore>((set) => ({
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
}))
