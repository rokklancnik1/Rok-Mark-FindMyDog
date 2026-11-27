import { Tabs } from 'expo-router/js-tabs';
import { Text } from 'react-native';

import { colors } from '@/theme';

function TabIcon({ emoji }: { emoji: string }) {
  return <Text style={{ fontSize: 20 }}>{emoji}</Text>;
}

export default function RootLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: { backgroundColor: colors.white },
      }}>
      <Tabs.Screen
        name="index"
        options={{ title: 'Domov', tabBarIcon: () => <TabIcon emoji="🏠" /> }}
      />
      <Tabs.Screen
        name="explore"
        options={{ title: 'Pasme', tabBarIcon: () => <TabIcon emoji="🐾" /> }}
      />
      <Tabs.Screen
        name="questionnaire"
        options={{ title: 'Vprašalnik', tabBarIcon: () => <TabIcon emoji="📝" /> }}
      />
    </Tabs>
  );
}
