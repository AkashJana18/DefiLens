import { Pressable, Text, View } from 'react-native'

type QuickActionButtonProps = {
  label: string
  icon: string
}

export function QuickActionButton({ label, icon }: QuickActionButtonProps) {
  return (
    <Pressable className="mr-3 flex-1 rounded-3xl border border-white/10 bg-[#0c1838]/80 px-4 py-5 active:opacity-80">
      <View className="mx-auto h-11 w-11 items-center justify-center rounded-2xl bg-white/5">
        <Text className="text-lg text-[#79a8ff]">{icon}</Text>
      </View>
      <Text className="mt-4 text-center text-xl font-semibold text-white">{label}</Text>
    </Pressable>
  )
}
