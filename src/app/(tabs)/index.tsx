import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import PrimaryButton from '@/components/primary-button';
import ScreenContainer from '@/components/screen-container';
import { useAppData } from '@/context/app-data-context';
import { borderRadius, colors, fontSize, spacing } from '@/theme';

export default function HomeScreen() {
  const { profile, favorites, searchHistory } = useAppData();

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <Text style={styles.logo}>🐾 FindMyDog</Text>
        <Text style={styles.headerText}>
          {profile ? `Živjo, ${profile.name}!` : 'Najdi svojega prijatelja'}
        </Text>
      </View>

      <View style={styles.hero}>
        <Text style={styles.dogEmoji}>🐶</Text>

        <Text style={styles.title}>Vsak pes si zasluži{'\n'}popoln dom.</Text>

        <Text style={styles.description}>
          Poišči pasmo psa, ki najbolj ustreza tvojemu življenjskemu slogu.
        </Text>

        <View style={styles.stats}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{favorites.length}</Text>
            <Text style={styles.statLabel}>priljubljenih</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{searchHistory.length}</Text>
            <Text style={styles.statLabel}>shranjenih iskanj</Text>
          </View>
        </View>

        <View style={styles.buttons}>
          <PrimaryButton
            label="Poišči svojega psa →"
            onPress={() => router.navigate('/questionnaire')}
          />
          <PrimaryButton
            label="Preglej pasme"
            variant="secondary"
            onPress={() => router.navigate('/explore')}
          />
        </View>
      </View>

      <Text style={styles.footerText}>FINDMYDOG v0.1 © 2026</Text>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    marginTop: spacing.md,
  },
  logo: {
    fontSize: fontSize.title - 1,
    fontWeight: 'bold',
    color: colors.primaryDark,
  },
  headerText: {
    fontSize: fontSize.body - 1,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  hero: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  dogEmoji: {
    fontSize: 110,
    marginBottom: spacing.md,
  },
  title: {
    fontSize: fontSize.hero - 4,
    fontWeight: 'bold',
    color: colors.primaryDark,
    textAlign: 'center',
    lineHeight: 38,
  },
  description: {
    fontSize: fontSize.body,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    marginTop: spacing.md,
    marginHorizontal: spacing.sm,
  },
  stats: {
    flexDirection: 'row',
    gap: spacing.sm + spacing.xs,
    width: '100%',
    marginTop: spacing.lg,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.secondary,
    borderRadius: borderRadius.medium,
    padding: spacing.md,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: fontSize.title,
    fontWeight: 'bold',
    color: colors.primaryDark,
  },
  statLabel: {
    fontSize: fontSize.small,
    color: colors.text,
    textAlign: 'center',
  },
  buttons: {
    width: '100%',
    marginTop: spacing.sm,
  },
  footerText: {
    fontSize: fontSize.small - 2,
    color: colors.textLight,
    letterSpacing: 2,
    textAlign: 'center',
  },
});
