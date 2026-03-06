import { Text, View } from 'react-native'
import { GlassCard } from './GlassCard'

type PositionCardProps = {
  protocol: string
  pair: string
  valueUSD: number
  apy: number
  rewardsUSD: number
}

export function PositionCard({ protocol, pair, valueUSD, apy, rewardsUSD }: PositionCardProps) {
  return (
    <GlassCard className="mb-3">
      <View className="flex-row items-center justify-between">
        <View>
          <Text className="text-3xl font-semibold text-white">{protocol}</Text>
          <Text className="text-base uppercase tracking-wider text-white/50">{pair}</Text>
        </View>
        <Text className="text-3xl font-bold text-white">${valueUSD.toLocaleString(undefined, { maximumFractionDigits: 2 })}</Text>
      </View>
      <View className="mt-3 flex-row items-center justify-between rounded-2xl bg-white/5 px-3 py-2">
        <Text className="text-base text-white/60">Net APY</Text>
        <Text className="text-xl font-semibold text-[#22dba4]">{apy}%</Text>
      </View>
      <Text className="mt-2 text-base text-white/65">Accrued rewards: ${rewardsUSD.toFixed(2)}</Text>
    </GlassCard>
  )
}
