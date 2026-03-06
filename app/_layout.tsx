import '#src/global.css'

import { Stack } from 'expo-router'
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClient } from '#src/lib/queryClient'
import { SettingsDrawerProvider } from '#src/context/SettingsDrawerContext'
import { SafeAreaProvider } from 'react-native-safe-area-context'

export default function Layout() {
  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <SettingsDrawerProvider>
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="(tabs)" />
          </Stack>
        </SettingsDrawerProvider>
      </QueryClientProvider>
    </SafeAreaProvider>
  )
}
