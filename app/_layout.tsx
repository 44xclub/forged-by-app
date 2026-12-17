import { Manrope_300Light, Manrope_400Regular, Manrope_500Medium, Manrope_600SemiBold, Manrope_700Bold, useFonts } from '@expo-google-fonts/manrope';
import { DarkTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StoreProvider, useStore } from '../src/store';
import { C } from '../src/theme';

SplashScreen.preventAutoHideAsync().catch(() => {});

const theme = { ...DarkTheme, colors: { ...DarkTheme.colors, background: C.bg, card: C.bg, primary: C.acc, text: C.ink, border: C.line } };

function Gate() {
  const { ready } = useStore();
  const [fonts] = useFonts({ Manrope_300Light, Manrope_400Regular, Manrope_500Medium, Manrope_600SemiBold, Manrope_700Bold });
  useEffect(() => { if (ready && fonts) SplashScreen.hideAsync().catch(() => {}); }, [ready, fonts]);
  if (!ready || !fonts) return null;
  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: C.bg }, animation: 'slide_from_right' }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="log" options={{ presentation: 'formSheet', sheetAllowedDetents: [0.55], animation: 'slide_from_bottom' }} />
      <Stack.Screen name="habits" options={{ presentation: 'formSheet', sheetAllowedDetents: [0.7], animation: 'slide_from_bottom' }} />
      <Stack.Screen name="food-add" options={{ presentation: 'modal', animation: 'slide_from_bottom' }} />
      <Stack.Screen name="workout" options={{ gestureEnabled: false }} />
    </Stack>
  );
}

export default function Root() {
  return (
    <SafeAreaProvider>
      <ThemeProvider value={theme}>
        <StoreProvider>
          <StatusBar style="light" />
          <Gate />
        </StoreProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
