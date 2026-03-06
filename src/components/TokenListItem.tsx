import { Image, Text, View } from 'react-native'

type TokenListItemProps = {
  symbol: string
  name: string
  balance: number
  usdValue: number
  logo?: string
}

export function TokenListItem({ symbol, name, balance, usdValue, logo }: TokenListItemProps) {
  return (
    <View className="mb-2 flex-row items-center rounded-2xl border border-white/10 bg-[#0b1735]/70 px-3 py-3">
      {logo ? (
        <Image
          source={{ uri: logo }}
          style={{
            marginRight: 12,
            width: 40,
            height: 40,
            borderRadius: 999,
          }}
        />
      ) : (
        <View className="mr-3 h-10 w-10 items-center justify-center rounded-full bg-white/10">
          <Text className="font-semibold text-white">{symbol.slice(0, 1)}</Text>
        </View>
      )}
      <View className="flex-1">
        <Text className="text-xl font-semibold text-white">{symbol}</Text>
        <Text className="text-sm text-white/50">{name}</Text>
      </View>
      <View className="items-end">
        <Text className="text-xl font-semibold text-white">{balance.toLocaleString(undefined, { maximumFractionDigits: 4 })}</Text>
        <Text className="text-base text-white/60">${usdValue.toLocaleString(undefined, { maximumFractionDigits: 2 })}</Text>
      </View>
    </View>
  )
}
