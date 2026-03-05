import { useEffect } from 'react'
import { useMobileWallet } from '@wallet-ui/react-native-kit'
import { useWalletStore } from '../store/walletStore'

export function useWalletSync() {
  const { account, connect, disconnect } = useMobileWallet()
  const connectWallet = useWalletStore((state) => state.connectWallet)
  const disconnectWallet = useWalletStore((state) => state.disconnectWallet)

  useEffect(() => {
    if (account?.address) {
      connectWallet(account.address.toString())
    }
  }, [account, connectWallet])

  const disconnectAndClear = async () => {
    await disconnect()
    disconnectWallet()
  }

  return {
    account,
    connect,
    disconnect: disconnectAndClear,
  }
}
