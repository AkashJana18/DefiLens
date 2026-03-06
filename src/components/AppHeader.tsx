import { Pressable, Text, View } from 'react-native'
import { useSettingsDrawer } from '#src/context/SettingsDrawerContext'

type AppHeaderProps = {
  title: string
  subtitle?: string
}

export function AppHeader({ title, subtitle }: AppHeaderProps) {
  const { openDrawer } = useSettingsDrawer()

  return (
    <View className="mb-4 flex-row items-center justify-between pt-2">
      <View>
        {subtitle ? <Text className="text-lg text-white/55">{subtitle}</Text> : null}
        <Text className="text-5xl font-bold text-white">{title}</Text>
      </View>
      <Pressable
        onPress={openDrawer}
        className="h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 active:opacity-80"
      >
        <Text className="text-2xl text-white">◎</Text>
      </Pressable>
    </View>
  )
}
