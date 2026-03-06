import { View } from 'react-native'

type PerformanceSparklineProps = {
  points: number[]
}

export function PerformanceSparkline({ points }: PerformanceSparklineProps) {
  const min = Math.min(...points)
  const max = Math.max(...points)
  const range = max - min || 1

  return (
    <View className="mt-4 h-14 flex-row items-end rounded-2xl border border-white/10 bg-white/5 px-2 pb-2 pt-1">
      {points.map((point, index) => {
        const normalized = (point - min) / range
        return (
          <View
            key={`${point}-${index}`}
            className="mx-[1px] flex-1 rounded-full bg-[#2fe1ae]"
            style={{ height: 12 + normalized * 30, opacity: 0.35 + normalized * 0.65 }}
          />
        )
      })}
    </View>
  )
}
