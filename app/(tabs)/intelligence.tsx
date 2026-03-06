import { SafeAreaView, ScrollView, Text, View } from 'react-native'
import { AppHeader } from '#src/components/AppHeader'
import { GlassCard } from '#src/components/GlassCard'
import { InsightCard } from '#src/components/InsightCard'
import { SectionHeader } from '#src/components/SectionHeader'
// import { usePortfolioViewModel } from '#src/hooks/usePortfolioViewModel'

export default function IntelligenceScreen() {
  // const vm = usePortfolioViewModel()
  const vm = {
    change24hPct: 3.42,
    healthStatus: 'Good',
    healthScore: 82,
    insights: [
      {
        title: 'Risk concentration',
        detail: 'Your largest asset is below the risk threshold, but monitor SOL volatility.',
        tone: 'neutral' as const,
        action: 'Rebalance',
      },
      {
        title: 'Idle capital detected',
        detail: 'Part of your stablecoin balance is sitting idle and can be routed to safer yield.',
        tone: 'positive' as const,
        action: 'Deposit',
      },
      {
        title: 'Impermanent loss watch',
        detail: 'SOL-USDC pool volatility is up in the last 24h. Consider reducing LP exposure.',
        tone: 'warning' as const,
        action: 'Withdraw',
      },
    ],
    alerts: [
      'Impermanent loss risk elevated on SOL-USDC pool.',
      'Leverage-sensitive positions may require collateral top-up.',
    ],
    recommendedActions: ['Deposit', 'Rebalance', 'Withdraw'],
  }

  return (
    <SafeAreaView className="flex-1 bg-[#020b22]">
      <ScrollView className="flex-1 px-5" contentContainerStyle={{ paddingBottom: 140 }} showsVerticalScrollIndicator={false}>
        <AppHeader title="Intelligence" />

        <GlassCard className="mt-3 bg-[#111e47]/85">
          <Text className="text-sm font-semibold uppercase tracking-[2px] text-white/50">AI Intelligence Summary</Text>
          <Text className="mt-4 text-4xl leading-[44px] text-white">
            Your portfolio moved <Text className={vm.change24hPct >= 0 ? 'text-[#22dba4]' : 'text-[#ff6f7d]'}>{vm.change24hPct}%</Text> in the last 24h.
            We identified <Text className="text-[#b073ff]">3 opportunities</Text> to improve expected annual yield.
          </Text>
        </GlassCard>

        <View className="mt-4 flex-row">
          <GlassCard className="mr-2 flex-1">
            <Text className="text-sm uppercase tracking-[2px] text-white/45">Risk Profile</Text>
            <Text className="mt-2 text-4xl font-semibold text-white">{vm.healthStatus}</Text>
          </GlassCard>
          <GlassCard className="ml-2 flex-1">
            <Text className="text-sm uppercase tracking-[2px] text-white/45">Health Factor</Text>
            <Text className="mt-2 text-4xl font-semibold text-[#22dba4]">{(vm.healthScore / 50).toFixed(2)}</Text>
          </GlassCard>
        </View>

        <SectionHeader title="Actionable Insights" actionLabel="View All" />
        {vm.insights.map((insight) => (
          <InsightCard
            key={insight.title}
            title={insight.title}
            detail={insight.detail}
            tone={insight.tone}
            action={insight.action}
          />
        ))}

        <SectionHeader title="Alerts" />
        <GlassCard>
          {vm.alerts.map((alert) => (
            <View key={alert} className="mb-2 rounded-xl border border-[#f7ba33]/20 bg-[#2d210e]/45 px-3 py-3">
              <Text className="text-base text-[#f6bf4b]">{alert}</Text>
            </View>
          ))}
        </GlassCard>

        <SectionHeader title="Recommended Actions" />
        <View className="mb-4 flex-row">
          {vm.recommendedActions.map((action) => (
            <View key={action} className="mr-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2">
              <Text className="text-base font-semibold text-white">{action}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}
