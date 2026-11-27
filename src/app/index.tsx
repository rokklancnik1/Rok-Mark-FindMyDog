import { useRouter } from 'expo-router';
import {
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors } from '@/theme';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <Text style={styles.logo}>🐾 FindMyDog</Text>
        <Text style={styles.headerText}>
          Najdi svojega prijatelja
        </Text>
      </View>

      <View style={styles.hero}>
        <Text style={styles.dogEmoji}>🐶</Text>

        <Text style={styles.title}>
          Vsak pes si zasluži
          {'\n'}
          popoln dom.
        </Text>

        <Text style={styles.description}>
          Poišči pasmo psa, ki najbolj ustreza
          tvojemu življenjskemu slogu.
        </Text>

        <View style={styles.infoCard}>
          <Text style={styles.infoEmoji}>❤️</Text>
          <Text style={styles.infoText}>
            Pravi pes. Pravo prijateljstvo.
            Za vse življenje.
          </Text>
        </View>

        <Pressable
          style={styles.button}
          onPress={() => router.push('/questionnaire')}
        >
          <Text style={styles.buttonText}>
            Poišči svojega psa
          </Text>
          <Text style={styles.arrow}>→</Text>
        </Pressable>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          FINDMYDOG © 2026
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 24,
  },
  header: {
    marginTop: 15,
  },
  logo: {
    fontSize: 27,
    fontWeight: 'bold',
    color: colors.primaryDark,
  },
  headerText: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 4,
  },
  hero: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dogEmoji: {
    fontSize: 125,
    marginBottom: 25,
  },
  title: {
    fontSize: 34,
    fontWeight: 'bold',
    color: colors.primaryDark,
    textAlign: 'center',
    lineHeight: 43,
  },
  description: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 25,
    marginTop: 18,
    marginHorizontal: 10,
  },
  infoCard: {
    backgroundColor: colors.secondary,
    padding: 18,
    borderRadius: 16,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 35,
    gap: 12,
  },
  infoEmoji: {
    fontSize: 28,
  },
  infoText: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '600',
    flex: 1,
    lineHeight: 21,
  },
  button: {
    backgroundColor: colors.primary,
    width: '100%',
    padding: 19,
    borderRadius: 15,
    marginTop: 25,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  arrow: {
    color: colors.white,
    fontSize: 21,
    position: 'absolute',
    right: 20,
  },
  footer: {
    alignItems: 'center',
    paddingBottom: 15,
  },
  footerText: {
    fontSize: 11,
    color: colors.textLight,
    letterSpacing: 2,
  },
});
