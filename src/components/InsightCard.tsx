import { Pressable, Text, View } from 'react-native'
import { GlassCard } from './GlassCard'

type InsightCardProps = {
  title: string
  detail: string
  tone: 'neutral' | 'positive' | 'warning'
  action?: string
}

const toneClass: Record<InsightCardProps['tone'], string> = {
  neutral: 'text-white',
  positive: 'text-[#22dba4]',
  warning: 'text-[#f4b832]',
}

export function InsightCard({ title, detail, tone, action }: InsightCardProps) {
  return (
    <GlassCard className="mb-3">
      <View className="flex-row items-center justify-between">
        <Text className={`text-2xl font-semibold ${toneClass[tone]}`}>{title}</Text>
        {action ? (
          <Pressable className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 active:opacity-80">
            <Text className="font-semibold text-white">{action}</Text>
          </Pressable>
        ) : null}
      </View>
      <Text className="mt-2 text-lg leading-7 text-white/60">{detail}</Text>
    </GlassCard>
  )
}
