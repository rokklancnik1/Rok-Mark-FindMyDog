import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, TextInput } from 'react-native';

import DogCard from '@/components/dog-card';
import EmptyState from '@/components/empty-state';
import ScreenContainer from '@/components/screen-container';
import ScreenHeader from '@/components/screen-header';
import { useAppData } from '@/context/app-data-context';
import { breeds } from '@/data/breeds';
import { borderRadius, colors, fontSize, spacing } from '@/theme';

export default function ExploreScreen() {
  const [search, setSearch] = useState('');
  const { isFavorite } = useAppData();

  const query = search.trim().toLowerCase();
  const filteredBreeds = breeds.filter((breed) => breed.name.toLowerCase().includes(query));

  return (
    <ScreenContainer>
      <ScreenHeader
        title="Pasme psov 🐾"
        subtitle="Spoznaj različne pasme. Tapni na pasmo za podrobnosti."
      />

      <TextInput
        accessibilityLabel="Išči pasmo"
        style={styles.search}
        value={search}
        onChangeText={setSearch}
        placeholder="🔍  Išči pasmo ..."
        placeholderTextColor={colors.textLight}
      />

      {filteredBreeds.length === 0 ? (
        <EmptyState
          emoji="🔎"
          title="Ni zadetkov"
          message={`Nobena pasma ne ustreza iskanju »${search.trim()}«.`}
          actionLabel="Počisti iskanje"
          onAction={() => setSearch('')}
        />
      ) : (
        filteredBreeds.map((breed) => (
          <DogCard
            key={breed.id}
            name={breed.name}
            description={breed.shortDescription}
            emoji={breed.emoji}
            isFavorite={isFavorite(breed.id)}
            onPress={() => router.push({ pathname: '/breed/[id]', params: { id: breed.id } })}
          />
        ))
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  search: {
    minHeight: 50,
    backgroundColor: colors.white,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: borderRadius.medium,
    paddingHorizontal: spacing.md,
    fontSize: fontSize.body,
    color: colors.text,
    marginBottom: spacing.md,
  },
});
