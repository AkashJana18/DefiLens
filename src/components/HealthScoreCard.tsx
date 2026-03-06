import { Text, View } from 'react-native'
import { GlassCard } from './GlassCard'

type HealthScoreCardProps = {
  score: number
  status: 'Good' | 'Risky' | 'Critical'
}

const statusClass: Record<HealthScoreCardProps['status'], string> = {
  Good: 'text-[#22dca4]',
  Risky: 'text-[#f4ba2d]',
  Critical: 'text-[#ff6f7d]',
}

export function HealthScoreCard({ score, status }: HealthScoreCardProps) {
  return (
    <GlassCard className="mt-5 items-center">
      <View className="h-48 w-48 items-center justify-center rounded-full border-[12px] border-[#30d4b0]/80 bg-[#091630]">
        <Text className="text-6xl font-bold text-white">{score}</Text>
        <Text className="mt-1 text-sm font-semibold uppercase tracking-widest text-white/50">Health Score</Text>
      </View>
      <View className="mt-4 rounded-full border border-white/10 bg-white/5 px-4 py-2">
        <Text className={`text-lg font-semibold ${statusClass[status]}`}>{status}</Text>
      </View>
    </GlassCard>
  )
}
