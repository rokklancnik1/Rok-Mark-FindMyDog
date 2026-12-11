import { Pressable, StyleSheet, Text, View } from 'react-native';

import BreedImage from '@/components/breed-image';
import { Breed } from '@/data/breeds';
import { borderRadius, colors, fontSize, spacing } from '@/theme';

type DogCardProps = {
  breed: Breed;
  isFavorite?: boolean;
  onPress?: () => void;
};

/** Kartica pasme s fotografijo. Če ima onPress, odpre podrobnosti. */
export default function DogCard({ breed, isFavorite = false, onPress }: DogCardProps) {
  return (
    <Pressable
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityLabel={`${breed.name}. ${breed.shortDescription}`}
      disabled={!onPress}
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <BreedImage breed={breed} size={64} />

      <View style={styles.info}>
        <Text style={styles.name}>{breed.name}</Text>
        <Text style={styles.description}>{breed.shortDescription}</Text>
      </View>

      {isFavorite && <Text style={styles.favorite}>♥</Text>}
      {onPress && <Text style={styles.arrow}>›</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    padding: spacing.md - 2,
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
  info: {
    flex: 1,
    marginLeft: spacing.md - 2,
  },
  name: {
    fontSize: fontSize.large - 1,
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
