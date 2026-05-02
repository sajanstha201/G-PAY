import { DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={DefaultTheme}>
      <Stack screenOptions={{ headerShown: false }}>
        {/* Tabs entry point */}
        <Stack.Screen name="(tabs)" />

        {/* Full-screen routes (NO bottom nav) */}
        <Stack.Screen name="scan" />
        <Stack.Screen name="profile" />

      </Stack>

      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
