import { router } from 'expo-router';

import DogCard from '@/components/dog-card';
import EmptyState from '@/components/empty-state';
import ScreenContainer from '@/components/screen-container';
import ScreenHeader from '@/components/screen-header';
import { useAppData } from '@/context/app-data-context';
import { breeds } from '@/data/breeds';

export default function FavoritesScreen() {
  const { favorites } = useAppData();
  const favoriteBreeds = breeds.filter((breed) => favorites.includes(breed.id));

  return (
    <ScreenContainer>
      <ScreenHeader
        title="Priljubljene ❤️"
        subtitle="Pasme, ki si jih shranil. Ostanejo shranjene tudi po zaprtju aplikacije."
      />

      {favoriteBreeds.length === 0 ? (
        <EmptyState
          emoji="💔"
          title="Še nimaš priljubljenih pasem"
          message="Odpri pasmo in tapni »Dodaj med priljubljene«."
          actionLabel="Poglej pasme"
          onAction={() => router.navigate('/explore')}
        />
      ) : (
        favoriteBreeds.map((breed) => (
          <DogCard
            key={breed.id}
            name={breed.name}
            description={breed.shortDescription}
            emoji={breed.emoji}
            isFavorite
            onPress={() => router.push({ pathname: '/breed/[id]', params: { id: breed.id } })}
          />
        ))
      )}
    </ScreenContainer>
  );
}
