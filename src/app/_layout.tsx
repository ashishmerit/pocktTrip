import { Stack } from 'expo-router/stack';
import { StatusBar } from 'expo-status-bar';

import { TripsProvider } from '@/contexts/trips-context';
import { palette } from '@/constants/pockettrip-theme';

export default function RootLayout() {
  return (
    <TripsProvider>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          contentStyle: { backgroundColor: palette.canvas },
          headerStyle: { backgroundColor: palette.canvas },
          headerTintColor: palette.ink,
          headerTitleStyle: { color: palette.ink, fontWeight: '700' },
          headerShadowVisible: false,
          headerBackButtonDisplayMode: 'minimal',
        }}>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="create-trip" options={{ title: 'Plan a trip' }} />
        <Stack.Screen name="trips/[id]" options={{ title: 'Trip details' }} />
      </Stack>
    </TripsProvider>
  );
}
