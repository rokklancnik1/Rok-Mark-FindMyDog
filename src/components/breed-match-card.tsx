import { Pressable, StyleSheet, Text, View } from 'react-native';

import { borderRadius, colors, fontSize, spacing } from '@/theme';

type BreedMatchCardProps = {
  rank: number;
  name: string;
  emoji: string;
  percent: number;
  onPress: () => void;
};

/** Barva vrstice glede na odstotek ujemanja. */
function barColor(percent: number): string {
  if (percent >= 75) return colors.success;
  if (percent >= 50) return colors.warning;
  return colors.error;
}

/** Vrstica na lestvici pasem z odstotkom ujemanja. */
export default function BreedMatchCard({
  rank,
  name,
  emoji,
  percent,
  onPress,
}: BreedMatchCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${rank}. ${name}, ujemanje ${percent} odstotkov`}
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <Text style={styles.rank}>{rank}.</Text>
      <Text style={styles.emoji}>{emoji}</Text>

      <View style={styles.info}>
        <View style={styles.titleRow}>
          <Text style={styles.name} numberOfLines={1}>
            {name}
          </Text>
          <Text style={[styles.percent, { color: barColor(percent) }]}>{percent} %</Text>
        </View>
        <View style={styles.barBackground}>
          <View
            style={[styles.bar, { width: `${percent}%`, backgroundColor: barColor(percent) }]}
          />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: borderRadius.medium,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: spacing.sm + spacing.xs,
    paddingHorizontal: spacing.md - 2,
    marginBottom: spacing.sm,
  },
  pressed: {
    opacity: 0.75,
  },
  rank: {
    width: 26,
    fontSize: fontSize.body - 1,
    fontWeight: 'bold',
    color: colors.textSecondary,
  },
  emoji: {
    fontSize: 28,
    marginRight: spacing.sm + spacing.xs,
  },
  info: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.sm,
  },
  name: {
    flex: 1,
    fontSize: fontSize.body - 1,
    fontWeight: '600',
    color: colors.primaryDark,
  },
  percent: {
    fontSize: fontSize.body - 1,
    fontWeight: 'bold',
  },
  barBackground: {
    height: 8,
    backgroundColor: colors.secondary,
    borderRadius: 8,
    overflow: 'hidden',
    marginTop: spacing.xs + 2,
  },
  bar: {
    height: 8,
    borderRadius: 8,
  },
});
