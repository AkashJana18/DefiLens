import { SafeAreaView, ScrollView, Text, View } from 'react-native'
import { AppHeader } from '#src/components/AppHeader'
import { GlassCard } from '#src/components/GlassCard'
import { PositionCard } from '#src/components/PositionCard'
import { SectionHeader } from '#src/components/SectionHeader'
import { TokenListItem } from '#src/components/TokenListItem'
// import { usePortfolioViewModel } from '#src/hooks/usePortfolioViewModel'

export default function PositionsScreen() {
  // const vm = usePortfolioViewModel()
  const vm = {
    totalValueUSD: 18243.91,
    protocolExposure: [
      { protocol: 'Raydium', percentage: 42.5 },
      { protocol: 'Kamino', percentage: 35.2 },
      { protocol: 'Marginfi', percentage: 22.3 },
    ],
    topHoldings: [
      {
        mint: 'mock-sol',
        symbol: 'SOL',
        name: 'Solana',
        balance: 32.4412,
        usdValue: 4821.12,
        logo: 'https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/solana/info/logo.png',
      },
      {
        mint: 'mock-jup',
        symbol: 'JUP',
        name: 'Jupiter',
        balance: 1840.22,
        usdValue: 2610.55,
        logo: 'https://assets.coingecko.com/coins/images/34188/large/jup.png',
      },
      {
        mint: 'mock-usdc',
        symbol: 'USDC',
        name: 'USD Coin',
        balance: 3050.77,
        usdValue: 3050.77,
        logo: 'https://assets.coingecko.com/coins/images/6319/large/USD_Coin_icon.png',
      },
    ],
    lpPositions: [
      {
        protocol: 'Raydium',
        pair: 'SOL-USDC',
        valueUSD: 3287.41,
        apy: 13.42,
        rewardsUSD: 41.62,
      },
      {
        protocol: 'Orca',
        pair: 'JUP-SOL',
        valueUSD: 2176.93,
        apy: 9.84,
        rewardsUSD: 22.44,
      },
    ],
  }

  return (
    <SafeAreaView className="flex-1 bg-[#020b22]">
      <ScrollView
        className="flex-1 px-5"
        contentContainerStyle={{ paddingBottom: 140 }}
        showsVerticalScrollIndicator={false}
      >
        <AppHeader title="Positions" />
        <Text className="text-xl text-white/65">
          Net Worth:{' '}
          <Text className="font-semibold text-[#23dfa7]">
            ${vm.totalValueUSD.toLocaleString(undefined, { maximumFractionDigits: 2 })}
          </Text>
        </Text>

        <SectionHeader title="Protocol Exposure" />
        <GlassCard>
          {vm.protocolExposure.map((item) => (
            <View key={item.protocol} className="mb-3">
              <View className="mb-1 flex-row items-center justify-between">
                <Text className="text-lg font-semibold text-white">{item.protocol}</Text>
                <Text className="text-lg text-white/70">{item.percentage}%</Text>
              </View>
              <View className="h-2 overflow-hidden rounded-full bg-white/10">
                <View
                  className="h-full rounded-full bg-[#23dfa7]"
                  style={{ width: `${Math.max(6, item.percentage)}%` }}
                />
              </View>
            </View>
          ))}
        </GlassCard>

        <SectionHeader title="Token Holdings" />
        <GlassCard>
          {vm.topHoldings.length === 0 ? (
            <Text className="text-base text-white/55">No assets yet. Load a wallet from settings.</Text>
          ) : (
            vm.topHoldings.map((asset) => (
              <TokenListItem
                key={asset.mint}
                symbol={asset.symbol}
                name={asset.name}
                balance={asset.balance}
                usdValue={asset.usdValue ?? 0}
                logo={asset.logo}
              />
            ))
          )}
        </GlassCard>

        <SectionHeader title="LP Positions" />
        {vm.lpPositions.map((position) => (
          <PositionCard
            key={`${position.protocol}-${position.pair}`}
            protocol={position.protocol}
            pair={position.pair}
            valueUSD={position.valueUSD}
            apy={position.apy}
            rewardsUSD={position.rewardsUSD}
          />
        ))}

        <GlassCard className="border-[#21dfaa]/30 bg-[#0b2b2a]/75">
          <Text className="text-3xl font-semibold text-[#22e0ab]">AI Smart Alert</Text>
          <Text className="mt-2 text-lg leading-8 text-white/75">
            Your SOL/USDC LP is experiencing elevated impermanent loss. Consider rebalancing collateral.
          </Text>
        </GlassCard>
      </ScrollView>
    </SafeAreaView>
  )
}
