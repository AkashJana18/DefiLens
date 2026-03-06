import { Pressable, Text, View } from 'react-native'
import { GlassCard } from './GlassCard'

type OpportunityCardProps = {
  title: string
  subtitle: string
  apy: number
  cta: string
}

export function OpportunityCard({ title, subtitle, apy, cta }: OpportunityCardProps) {
  return (
    <GlassCard className="mb-3">
      <View className="flex-row items-center justify-between">
        <Text className="text-2xl font-semibold text-white">{title}</Text>
        <View className="rounded-full bg-[#0f4539] px-3 py-1">
          <Text className="text-base font-semibold text-[#25e4a6]">+{apy}% APY</Text>
        </View>
      </View>
      <Text className="mt-2 text-lg text-white/60">{subtitle}</Text>
      <Pressable className="mt-4 rounded-2xl bg-[#22dba4] px-4 py-3 active:opacity-80">
        <Text className="text-center text-xl font-semibold text-[#061423]">{cta}</Text>
      </Pressable>
    </GlassCard>
  )
}
