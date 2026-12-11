import { router, useLocalSearchParams } from 'expo-router';
import { Linking, StyleSheet, Text, View } from 'react-native';

import BreedImage from '@/components/breed-image';
import EmptyState from '@/components/empty-state';
import FeedbackMessage from '@/components/feedback-message';
import PrimaryButton from '@/components/primary-button';
import ScreenContainer from '@/components/screen-container';
import { useAppData } from '@/context/app-data-context';
import { getBreedImage } from '@/data/breed-images';
import { energyLabels, findBreedById, sizeLabels } from '@/data/breeds';
import { useFeedback } from '@/hooks/use-feedback';
import { borderRadius, colors, fontSize, spacing } from '@/theme';

export default function BreedDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const breed = findBreedById(id);
  const { isFavorite, toggleFavorite } = useAppData();
  const { feedback, showFeedback } = useFeedback();

  if (!breed) {
    return (
      <ScreenContainer withTopInset={false}>
        <EmptyState
          emoji="🤔"
          title="Pasme ni mogoče najti"
          message="Ta pasma ne obstaja ali je bila odstranjena."
          actionLabel="Nazaj"
          onAction={() => router.back()}
        />
      </ScreenContainer>
    );
  }

  const favorite = isFavorite(breed.id);
  const image = getBreedImage(breed.id);

  const handleToggleFavorite = async () => {
    const saved = await toggleFavorite(breed.id);
    if (!saved) {
      showFeedback('error', 'Shranjevanje ni uspelo. Poskusi znova.');
    } else if (favorite) {
      showFeedback('success', `${breed.name} je odstranjen iz priljubljenih.`);
    } else {
      showFeedback('success', `${breed.name} je dodan med priljubljene.`);
    }
  };

  const traits = [
    { label: 'Velikost', value: sizeLabels[breed.size] },
    { label: 'Energija', value: energyLabels[breed.energy] },
    { label: 'Za stanovanje', value: breed.apartmentFriendly ? 'Da' : 'Ne' },
    { label: 'Za začetnike', value: breed.beginnerFriendly ? 'Da' : 'Ne' },
    { label: 'Življenjska doba', value: breed.lifespan },
    { label: 'Teža', value: breed.weight },
  ];

  return (
    <ScreenContainer withTopInset={false}>
      <View style={styles.header}>
        <BreedImage breed={breed} size={260} rounded={false} />
        {image && (
          <Text
            style={styles.credit}
            accessibilityRole="link"
            onPress={() => Linking.openURL(image.source)}>
            Foto: {image.author} · {image.license} · Wikimedia Commons
          </Text>
        )}
        <Text style={styles.name}>{breed.name}</Text>
        <Text style={styles.short}>{breed.shortDescription}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>O pasmi</Text>
        <Text style={styles.description}>{breed.description}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Lastnosti</Text>
        {traits.map((trait) => (
          <View key={trait.label} style={styles.traitRow}>
            <Text style={styles.traitLabel}>{trait.label}</Text>
            <Text style={styles.traitValue}>{trait.value}</Text>
          </View>
        ))}
      </View>

      <PrimaryButton
        label={favorite ? '♥ Odstrani iz priljubljenih' : '♡ Dodaj med priljubljene'}
        variant={favorite ? 'secondary' : 'primary'}
        onPress={handleToggleFavorite}
      />
      {feedback && <FeedbackMessage type={feedback.type} message={feedback.message} />}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    marginVertical: spacing.md,
  },
  credit: {
    alignSelf: 'stretch',
    fontSize: fontSize.small - 2,
    color: colors.textSecondary,
    marginTop: spacing.xs,
    textDecorationLine: 'underline',
  },
  name: {
    fontSize: fontSize.title,
    fontWeight: 'bold',
    color: colors.primaryDark,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  short: {
    fontSize: fontSize.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.xs,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.medium + 2,
    padding: spacing.md + 2,
    marginBottom: spacing.md - 2,
    borderWidth: 1,
    borderColor: colors.border,
  },
  sectionTitle: {
    fontSize: fontSize.large,
    fontWeight: 'bold',
    color: colors.primaryDark,
    marginBottom: spacing.sm,
  },
  description: {
    fontSize: fontSize.body - 1,
    color: colors.text,
    lineHeight: 23,
  },
  traitRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.secondary,
    gap: spacing.md,
  },
  traitLabel: {
    fontSize: fontSize.body - 1,
    color: colors.textSecondary,
  },
  traitValue: {
    fontSize: fontSize.body - 1,
    fontWeight: '600',
    color: colors.text,
    flexShrink: 1,
    textAlign: 'right',
  },
});
