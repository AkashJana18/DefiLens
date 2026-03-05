import { StatusBar } from 'expo-status-bar'
import { Text, View, Pressable, ScrollView, ActivityIndicator, Image } from 'react-native'
import { useWalletSync } from '../hooks/useWalletSync'
import { useWalletStore } from '../store/walletStore'
import { usePortfolioStore } from '../store/portfolioStore'
import { usePortfolio } from '../hooks/usePortfolio'

function formatWalletAddress(address: string | null) {
  if (!address) {
    return 'Not connected'
  }
  return `${address.slice(0, 6)}...${address.slice(-6)}`
}

function formatAmount(value: number) {
  return value.toLocaleString(undefined, { maximumFractionDigits: 6 })
}

export default function App() {
  const { account, connect, disconnect } = useWalletSync()
  const walletAddress = useWalletStore((state) => state.walletAddress)
  const isConnected = useWalletStore((state) => state.isConnected)
  const assets = usePortfolioStore((state) => state.assets)
  const storeLoading = usePortfolioStore((state) => state.isLoading)
  const totalValueUSD = usePortfolioStore((state) => state.totalValueUSD)
  const portfolioQuery = usePortfolio(walletAddress)

  const solAsset = assets.find((asset) => asset.symbol === 'SOL')
  const tokenAssets = assets.filter((asset) => asset.symbol !== 'SOL')

  return (
    <View className="flex-1 bg-white px-5 pt-14 pb-8">
      <Text className="text-3xl font-bold text-gray-900">DefiLens</Text>
      <Text className="mt-2 text-sm text-gray-600">Wallet: {formatWalletAddress(walletAddress)}</Text>

      <View className="mt-5">
        {account ? (
          <Pressable onPress={disconnect} className="self-start rounded-xl bg-red-500 px-4 py-2 active:bg-red-600">
            <Text className="font-semibold text-white">Disconnect Wallet</Text>
          </Pressable>
        ) : (
          <Pressable onPress={connect} className="self-start rounded-xl bg-blue-600 px-4 py-2 active:bg-blue-700">
            <Text className="font-semibold text-white">Connect Wallet</Text>
          </Pressable>
        )}
      </View>

      <View className="mt-6 rounded-2xl bg-gray-100 p-4">
        <Text className="text-sm text-gray-600">Portfolio Value (USD)</Text>
        <Text className="mt-1 text-2xl font-bold text-gray-900">${totalValueUSD.toFixed(2)}</Text>
        <Text className="mt-3 text-sm text-gray-600">SOL Balance</Text>
        <Text className="text-xl font-semibold text-gray-900">{solAsset ? formatAmount(solAsset.balance) : '0'} SOL</Text>
      </View>

      <View className="mt-6 flex-1">
        <Text className="mb-3 text-lg font-semibold text-gray-900">Assets</Text>

        {!isConnected ? (
          <Text className="text-gray-500">Connect a wallet to load your portfolio.</Text>
        ) : null}

        {storeLoading ? (
          <View className="items-center py-10">
            <ActivityIndicator />
            <Text className="mt-3 text-gray-600">Loading portfolio...</Text>
          </View>
        ) : (
          <>
            {portfolioQuery.error ? (
              <Text className="text-red-600">
                {(portfolioQuery.error as Error).message || 'Failed to fetch portfolio assets.'}
              </Text>
            ) : null}

            {!portfolioQuery.error && isConnected && assets.length === 0 ? (
              <Text className="text-gray-500">This wallet has no assets yet.</Text>
            ) : null}

            <ScrollView className="flex-1">
              {tokenAssets.map((asset) => (
                <View key={asset.mint} className="mb-3 flex-row items-center rounded-xl border border-gray-200 p-3">
                  {asset.logo ? <Image source={{ uri: asset.logo }} className="mr-3 h-10 w-10 rounded-full" /> : null}
                  <View className="flex-1">
                    <Text className="font-semibold text-gray-900">{asset.symbol}</Text>
                    <Text className="text-xs text-gray-500">{asset.name}</Text>
                  </View>
                  <View className="items-end">
                    <Text className="font-medium text-gray-900">{formatAmount(asset.balance)}</Text>
                    <Text className="text-xs text-gray-500">${(asset.usdValue ?? 0).toFixed(2)}</Text>
                  </View>
                </View>
              ))}
            </ScrollView>
          </>
        )}
      </View>

      <StatusBar style="auto" />
    </View>
  )
}
