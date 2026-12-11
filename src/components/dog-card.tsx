import { Pressable, StyleSheet, Text, View } from 'react-native';

import { borderRadius, colors, fontSize, spacing } from '@/theme';

type DogCardProps = {
  name: string;
  description: string;
  emoji: string;
  isFavorite?: boolean;
  onPress?: () => void;
};

/** Kartica pasme. Če ima onPress, odpre podrobnosti. */
export default function DogCard({
  name,
  description,
  emoji,
  isFavorite = false,
  onPress,
}: DogCardProps) {
  return (
    <Pressable
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityLabel={`${name}. ${description}`}
      disabled={!onPress}
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <Text style={styles.emoji}>{emoji}</Text>

      <View style={styles.info}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>

      {isFavorite && <Text style={styles.favorite}>♥</Text>}
      {onPress && <Text style={styles.arrow}>›</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    padding: spacing.md + 2,
    borderRadius: borderRadius.medium + 2,
    marginBottom: spacing.md - 2,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  pressed: {
    opacity: 0.75,
  },
  emoji: {
    fontSize: 40,
    marginRight: spacing.md,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: fontSize.large,
    fontWeight: 'bold',
    color: colors.primaryDark,
  },
  description: {
    fontSize: fontSize.small + 1,
    color: colors.textSecondary,
    marginTop: spacing.xs,
    lineHeight: 20,
  },
  favorite: {
    fontSize: 20,
    color: colors.favorite,
    marginLeft: spacing.sm,
  },
  arrow: {
    fontSize: 28,
    color: colors.textLight,
    marginLeft: spacing.sm,
  },
});
