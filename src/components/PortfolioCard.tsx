import { Text } from 'react-native'
import { GlassCard } from './GlassCard'
import { PerformanceSparkline } from './PerformanceSparkline'

type PortfolioCardProps = {
  totalValueUSD: number
  change24hPct: number
  sparklinePoints: number[]
}

export function PortfolioCard({ totalValueUSD, change24hPct, sparklinePoints }: PortfolioCardProps) {
  const isPositive = change24hPct >= 0

  return (
    <GlassCard className="mt-5">
      <Text className="text-sm font-semibold uppercase tracking-wider text-white/55">Total Portfolio Value</Text>
      <Text className="mt-2 text-5xl font-bold text-white">${totalValueUSD.toLocaleString(undefined, { maximumFractionDigits: 2 })}</Text>
      <Text className={`mt-2 text-xl font-semibold ${isPositive ? 'text-[#23dfa7]' : 'text-[#ff6f7d]'}`}>
        {isPositive ? '+' : ''}
        {change24hPct}% <Text className="text-white/55">last 24h</Text>
      </Text>
      <PerformanceSparkline points={sparklinePoints} />
    </GlassCard>
  )
}
