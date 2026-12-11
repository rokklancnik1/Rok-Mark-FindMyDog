import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, View } from 'react-native';

import { AppDataProvider } from '@/context/app-data-context';
import { AuthProvider, useAuth } from '@/context/auth-context';
import { colors } from '@/theme';

function RootNavigator() {
  const { isLoaded, user } = useAuth();

  // Dokler ne preberemo seje, pokažemo nalaganje.
  if (!isLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', backgroundColor: colors.background }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  const isLoggedIn = user !== null;

  return (
    // key: ob menjavi uporabnika se naložijo podatki drugega uporabnika.
    <AppDataProvider key={user?.id ?? 'guest'} userId={user?.id ?? null}>
      <Stack
        screenOptions={{
          headerTintColor: colors.primaryDark,
          headerStyle: { backgroundColor: colors.background },
          headerShadowVisible: false,
          headerBackTitle: 'Nazaj',
          contentStyle: { backgroundColor: colors.background },
        }}>
        <Stack.Protected guard={isLoggedIn}>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="breed/[id]" options={{ title: 'Podrobnosti pasme' }} />
        </Stack.Protected>

        <Stack.Protected guard={!isLoggedIn}>
          <Stack.Screen name="login" options={{ headerShown: false }} />
          <Stack.Screen name="register" options={{ headerShown: false, animation: 'none' }} />
        </Stack.Protected>
      </Stack>
    </AppDataProvider>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <StatusBar style="dark" />
      <RootNavigator />
    </AuthProvider>
  );
}
