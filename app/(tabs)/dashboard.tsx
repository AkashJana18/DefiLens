import { Pressable, SafeAreaView, ScrollView, Text, View } from 'react-native'

const quickActions = [
  { id: 'swap', label: 'Swap', icon: '↔' },
  { id: 'stake', label: 'Stake', icon: '◈' },
  { id: 'claim', label: 'Claim', icon: '◍' },
]

export default function DashboardScreen() {
  const vm = {
    name: 'Alex.eth',
    healthScore: 84,
    totalValueUSD: 142850.42,
    change24hPct: 12.4,
    riskMessage: '3 positions have high liquidation risk',
    insightTitle: 'AI Prediction',
    insightText: 'ETH is showing bullish divergence on the 4H chart. Potential 5% upside in next 24h.',
  }

  return (
    <SafeAreaView className="flex-1 bg-[#020826]">
      <View className="absolute left-[-120] top-[-80] h-72 w-72 rounded-full bg-[#0ad9b2]/18" />
      <View className="absolute left-10 top-28 h-80 w-80 rounded-full bg-[#00d2bc]/12" />
      <View className="absolute right-[-110] top-24 h-72 w-72 rounded-full bg-[#7168ff]/18" />

      <ScrollView className="flex-1 px-6" contentContainerStyle={{ paddingBottom: 150 }} showsVerticalScrollIndicator={false}>
        <View className="mt-2 flex-row items-center justify-between">
          <View className="flex-row items-center">
            <View className="h-14 w-14 items-center justify-center rounded-full border border-[#f0ceb6] bg-[#f6d9c6]">
              <Text className="text-xl">📄</Text>
            </View>
            <View className="ml-3">
              <Text className="text-4xl font-semibold text-white/55">Welcome back,</Text>
              <Text className="text-5xl font-bold text-white">{vm.name}</Text>
            </View>
          </View>
          <Pressable className="h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/5 active:opacity-80">
            <Text className="text-2xl text-white">◔</Text>
          </Pressable>
        </View>

        <View className="mx-auto mt-8 h-[290px] w-[290px] items-center justify-center rounded-full border-[14px] border-[#10274a]">
          <View className="absolute h-[290px] w-[290px] rounded-full border-[14px] border-[#6f6af7] border-l-[#31c9d0] border-b-[#2ec7bf]" />
          <View className="items-center">
            <View className="h-28 w-28 items-center justify-center bg-[#d8d2c1]">
              <Text className="text-[10px] tracking-[2px] text-[#5a5d5c]">DEFILENS</Text>
            </View>
            <Text className="mt-4 text-7xl font-bold text-white">{vm.healthScore}</Text>
            <Text className="mt-1 text-sm font-semibold uppercase tracking-[3px] text-white/50">Health Score</Text>
          </View>
        </View>

        <View className="mt-8 items-center">
          <Text className="text-sm font-semibold uppercase tracking-[3px] text-white/50">Total Portfolio Value</Text>
          <Text className="mt-3 text-[54px] font-extrabold leading-[58px] text-white">
            ${vm.totalValueUSD.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </Text>
          <Text className="mt-3 text-4xl font-semibold text-[#10d7ab]">↗ +{vm.change24hPct}% <Text className="text-white/55">last 24h</Text></Text>
        </View>

        <View className="mt-10 flex-row items-center rounded-[28px] border border-[#8f650f] bg-[#1b1416] px-5 py-5">
          <View className="h-14 w-14 items-center justify-center rounded-2xl bg-[#3c2b10]">
            <Text className="text-3xl text-[#f4b73e]">⚠</Text>
          </View>
          <View className="ml-4 flex-1">
            <Text className="text-4xl font-bold text-[#f4c33a]">Action Required</Text>
            <Text className="mt-1 text-2xl text-[#b28f39]">{vm.riskMessage}</Text>
          </View>
          <Text className="text-5xl text-white/65">›</Text>
        </View>

        <View className="mt-8 flex-row justify-between">
          {quickActions.map((action) => (
            <Pressable
              key={action.id}
              className="h-40 w-[31%] items-center justify-center rounded-[26px] border border-[#202d5d] bg-[#040f33]/80 active:opacity-80"
            >
              <View className="h-14 w-14 items-center justify-center rounded-2xl bg-[#0b204e]">
                <Text className="text-2xl text-[#4f88ff]">{action.icon}</Text>
              </View>
              <Text className="mt-4 text-4xl font-semibold text-white">{action.label}</Text>
            </Pressable>
          ))}
        </View>

        <View className="mb-3 mt-10 flex-row items-center justify-between">
          <Text className="text-5xl font-bold text-white">Smart Insights</Text>
          <Text className="text-4xl font-bold text-[#12dbac]">View All</Text>
        </View>

        <View className="rounded-[28px] border border-[#223260] bg-[#040f33]/85 px-5 py-5">
          <View className="flex-row items-center">
            <View className="mr-4 h-12 w-12 items-center justify-center rounded-2xl bg-[#0f3f56]">
              <Text className="text-xl text-[#1de7bf]">✦</Text>
            </View>
            <Text className="text-5xl font-bold text-white">{vm.insightTitle}</Text>
          </View>
          <Text className="mt-3 text-[28px] leading-10 text-white/60">{vm.insightText}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}
