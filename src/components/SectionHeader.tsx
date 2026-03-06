import { Text, View } from 'react-native'

type SectionHeaderProps = {
  title: string
  actionLabel?: string
}

export function SectionHeader({ title, actionLabel }: SectionHeaderProps) {
  return (
    <View className="mb-3 mt-2 flex-row items-center justify-between">
      <Text className="text-2xl font-semibold text-white">{title}</Text>
      {actionLabel ? <Text className="text-base font-semibold text-[#20e6a9]">{actionLabel}</Text> : null}
    </View>
  )
}
