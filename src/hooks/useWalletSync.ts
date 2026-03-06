import { useWalletStore } from '#src/store/walletStore'

export function useWalletSync() {
  const walletAddress = useWalletStore((state) => state.walletAddress)
  const isConnected = useWalletStore((state) => state.isConnected)
  const connectWallet = useWalletStore((state) => state.connectWallet)
  const disconnectWallet = useWalletStore((state) => state.disconnectWallet)

  const connect = async () => {
    if (walletAddress) {
      connectWallet(walletAddress)
    }
  }

  const disconnectAndClear = async () => {
    disconnectWallet()
  }

  return {
    account: isConnected && walletAddress ? { address: walletAddress } : null,
    connect,
    disconnect: disconnectAndClear,
  }
}
