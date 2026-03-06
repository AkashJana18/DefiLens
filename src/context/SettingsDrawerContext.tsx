import {
  Animated,
  PanResponder,
  Pressable,
  ScrollView,
  Switch,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from 'react-native'
import {
  ReactNode,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useWalletStore } from '#src/store/walletStore'
import { useWalletSync } from '#src/hooks/useWalletSync'

type SettingsDrawerContextValue = {
  isOpen: boolean
  openDrawer: () => void
  closeDrawer: () => void
  toggleDrawer: () => void
}

const SettingsDrawerContext = createContext<SettingsDrawerContextValue | undefined>(undefined)

function validateWalletAddress(value: string) {
  const trimmed = value.trim()
  const isBase58 = /^[1-9A-HJ-NP-Za-km-z]+$/.test(trimmed)
  const isValidLength = trimmed.length >= 32 && trimmed.length <= 44
  return trimmed.length > 0 && isBase58 && isValidLength
}

type SettingsDrawerProviderProps = {
  children: ReactNode
}

function DrawerSectionTitle({ title }: { title: string }) {
  return <Text className="mb-2 mt-5 text-sm font-semibold uppercase tracking-[2px] text-white/40">{title}</Text>
}

export function SettingsDrawerProvider({ children }: SettingsDrawerProviderProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [notificationsEnabled, setNotificationsEnabled] = useState(true)
  const [devModeEnabled, setDevModeEnabled] = useState(false)
  const [walletInput, setWalletInput] = useState('')
  const [walletInputError, setWalletInputError] = useState<string | null>(null)
  const slide = useRef(new Animated.Value(0)).current
  const { width } = useWindowDimensions()
  const insets = useSafeAreaInsets()

  const walletAddress = useWalletStore((state) => state.walletAddress)
  const connectWallet = useWalletStore((state) => state.connectWallet)
  const { account, connect, disconnect } = useWalletSync()

  const drawerWidth = Math.min(420, width * 0.88)

  const openDrawer = useCallback(() => {
    setIsOpen(true)
  }, [])

  const closeDrawer = useCallback(() => {
    Animated.timing(slide, {
      toValue: 0,
      duration: 180,
      useNativeDriver: true,
    }).start(() => {
      setIsOpen(false)
    })
  }, [slide])

  const toggleDrawer = useCallback(() => {
    if (isOpen) {
      closeDrawer()
      return
    }
    openDrawer()
  }, [closeDrawer, isOpen, openDrawer])

  useEffect(() => {
    if (isOpen) {
      Animated.timing(slide, {
        toValue: 1,
        duration: 220,
        useNativeDriver: true,
      }).start()
    }
  }, [isOpen, slide])

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, gesture) => Math.abs(gesture.dx) > 8,
        onPanResponderMove: (_, gesture) => {
          if (gesture.dx < 0) {
            const next = Math.max(0, 1 + gesture.dx / drawerWidth)
            slide.setValue(next)
          }
        },
        onPanResponderRelease: (_, gesture) => {
          if (gesture.dx < -drawerWidth * 0.25) {
            closeDrawer()
            return
          }
          Animated.timing(slide, {
            toValue: 1,
            duration: 120,
            useNativeDriver: true,
          }).start()
        },
      }),
    [closeDrawer, drawerWidth, slide],
  )

  const onLoadWallet = () => {
    if (!validateWalletAddress(walletInput)) {
      setWalletInputError('Enter a valid Solana public key.')
      return
    }
    connectWallet(walletInput.trim())
    setWalletInputError(null)
  }

  const translateX = slide.interpolate({
    inputRange: [0, 1],
    outputRange: [drawerWidth, 0],
  })

  const overlayOpacity = slide.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 0.55],
  })

  return (
    <SettingsDrawerContext.Provider value={{ isOpen, openDrawer, closeDrawer, toggleDrawer }}>
      {children}

      {isOpen ? (
        <View className="absolute inset-0 z-50">
          <Pressable className="absolute inset-0" onPress={closeDrawer}>
            <Animated.View className="h-full w-full bg-black" style={{ opacity: overlayOpacity }} />
          </Pressable>

          <Animated.View
            className="absolute right-0 h-full border-l border-white/10 bg-[#081631]"
            style={{ width: drawerWidth, transform: [{ translateX }] }}
            {...panResponder.panHandlers}
          >
            <View style={{ paddingTop: insets.top + 14 }} className="h-full px-5 pb-6">
              <ScrollView showsVerticalScrollIndicator={false}>
                <View className="flex-row items-center">
                  <View className="h-16 w-16 items-center justify-center rounded-full border-2 border-[#53ef5f] bg-white/10">
                    <Text className="text-2xl text-white">◉</Text>
                  </View>
                  <View className="ml-4 flex-1">
                    <Text className="text-4xl font-bold text-white">Alex.eth</Text>
                    <Text className="text-lg text-white/55">Pro Plan Member</Text>
                  </View>
                </View>

                <DrawerSectionTitle title="Account" />
                <View className="rounded-2xl border border-white/10 bg-white/5 p-3">
                  <Text className="text-lg text-white">Connected Wallet</Text>
                  <Text className="mt-1 text-sm text-white/55">{walletAddress ?? 'No wallet loaded'}</Text>
                </View>

                <View className="mt-3 rounded-2xl border border-white/10 bg-white/5 p-3">
                  <Text className="text-lg text-white">Load Wallet by Public Key</Text>
                  <TextInput
                    value={walletInput}
                    onChangeText={(value) => {
                      setWalletInput(value)
                      if (walletInputError) {
                        setWalletInputError(null)
                      }
                    }}
                    placeholder="Enter Solana public key"
                    placeholderTextColor="rgba(255,255,255,0.4)"
                    className="mt-2 rounded-xl border border-white/15 px-3 py-3 text-white"
                    autoCapitalize="none"
                    autoCorrect={false}
                  />
                  {walletInputError ? <Text className="mt-2 text-sm text-[#ff7383]">{walletInputError}</Text> : null}
                  <Pressable onPress={onLoadWallet} className="mt-3 rounded-xl bg-[#24ddaa] px-3 py-3 active:opacity-80">
                    <Text className="text-center text-lg font-semibold text-[#041324]">Load Portfolio</Text>
                  </Pressable>
                </View>

                <View className="mt-3 flex-row">
                  {account ? (
                    <Pressable onPress={disconnect} className="mr-2 flex-1 rounded-xl bg-[#ff6f7d] px-3 py-3 active:opacity-80">
                      <Text className="text-center font-semibold text-[#220914]">Disconnect</Text>
                    </Pressable>
                  ) : (
                    <Pressable onPress={connect} className="mr-2 flex-1 rounded-xl bg-[#79a8ff] px-3 py-3 active:opacity-80">
                      <Text className="text-center font-semibold text-[#061526]">Connect Wallet</Text>
                    </Pressable>
                  )}
                </View>

                <DrawerSectionTitle title="Preferences" />
                <View className="rounded-2xl border border-white/10 bg-white/5 p-3">
                  <View className="flex-row items-center justify-between py-2">
                    <Text className="text-lg text-white">Currency</Text>
                    <Text className="text-xl font-semibold text-[#4bf266]">USD($)</Text>
                  </View>
                  <View className="flex-row items-center justify-between py-2">
                    <Text className="text-lg text-white">Notifications</Text>
                    <Switch value={notificationsEnabled} onValueChange={setNotificationsEnabled} />
                  </View>
                  <View className="flex-row items-center justify-between py-2">
                    <Text className="text-lg text-white">Risk Preference</Text>
                    <Text className="text-xl font-semibold text-[#f9b24b]">MODERATE</Text>
                  </View>
                  <View className="flex-row items-center justify-between py-2">
                    <Text className="text-lg text-white">Theme</Text>
                    <Text className="text-lg font-semibold text-white/70">Dark</Text>
                  </View>
                  <View className="flex-row items-center justify-between py-2">
                    <Text className="text-lg text-white">RPC Settings</Text>
                    <Text className="text-white/60">Mainnet</Text>
                  </View>
                </View>

                <DrawerSectionTitle title="Advanced" />
                <View className="mb-4 rounded-2xl border border-white/10 bg-white/5 p-3">
                  <View className="flex-row items-center justify-between">
                    <Text className="text-lg text-white">Developer Mode</Text>
                    <Switch value={devModeEnabled} onValueChange={setDevModeEnabled} />
                  </View>
                </View>

                <Text className="text-center text-base text-white/45">Swipe left or tap outside to close settings</Text>
              </ScrollView>
            </View>
          </Animated.View>
        </View>
      ) : null}
    </SettingsDrawerContext.Provider>
  )
}

export function useSettingsDrawer() {
  const context = useContext(SettingsDrawerContext)
  if (!context) {
    throw new Error('useSettingsDrawer must be used within SettingsDrawerProvider')
  }
  return context
}
