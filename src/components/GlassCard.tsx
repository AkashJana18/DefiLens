import { ReactNode } from 'react'
import { View } from 'react-native'

type GlassCardProps = {
  children: ReactNode
  className?: string
}

export function GlassCard({ children, className }: GlassCardProps) {
  return (
    <View
      className={`rounded-3xl border border-white/10 bg-[#0c1735]/75 p-4 shadow-[0_0_32px_rgba(20,240,175,0.08)] ${className ?? ''}`}
    >
      {children}
    </View>
  )
}
