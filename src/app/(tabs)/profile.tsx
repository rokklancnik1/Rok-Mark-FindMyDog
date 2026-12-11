import { router } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, Text, View } from 'react-native';

import DogCard from '@/components/dog-card';
import EmptyState from '@/components/empty-state';
import FeedbackMessage from '@/components/feedback-message';
import FormField from '@/components/form-field';
import PrimaryButton from '@/components/primary-button';
import ScreenContainer from '@/components/screen-container';
import ScreenHeader from '@/components/screen-header';
import { useAppData } from '@/context/app-data-context';
import { findBreedById } from '@/data/breeds';
import { useFeedback } from '@/hooks/use-feedback';
import { borderRadius, colors, fontSize, spacing } from '@/theme';
import { hasErrors, Profile, ProfileErrors, validateProfile } from '@/utils/validation';

const emptyProfile: Profile = { name: '', age: '', city: '' };

function ProfileForm({ initialProfile }: { initialProfile: Profile | null }) {
  const { saveProfile } = useAppData();
  const [form, setForm] = useState<Profile>(initialProfile ?? emptyProfile);
  const [errors, setErrors] = useState<ProfileErrors>({});
  const { feedback, showFeedback } = useFeedback();

  const updateField = (field: keyof Profile, value: string) => {
    setForm((previous) => ({ ...previous, [field]: value }));
    // Ko uporabnik popravi polje, skrijemo staro napako.
    setErrors((previous) => ({ ...previous, [field]: undefined }));
  };

  const handleSave = async () => {
    const validationErrors = validateProfile(form);
    setErrors(validationErrors);

    if (hasErrors(validationErrors)) {
      showFeedback('error', 'Profil ni shranjen. Popravi označena polja.');
      return;
    }

    const saved = await saveProfile(form);
    if (saved) {
      showFeedback('success', 'Profil je uspešno shranjen.');
    } else {
      showFeedback('error', 'Pri shranjevanju je prišlo do napake. Poskusi znova.');
    }
  };

  return (
    <View style={styles.card}>
      <Text style={styles.sectionTitle}>Moji podatki</Text>
      <FormField
        label="Ime"
        value={form.name}
        onChangeText={(text) => updateField('name', text)}
        placeholder="npr. Rok"
        error={errors.name}
        maxLength={30}
      />
      <FormField
        label="Starost"
        value={form.age}
        onChangeText={(text) => updateField('age', text)}
        placeholder="npr. 17"
        error={errors.age}
        keyboardType="number-pad"
        maxLength={3}
      />
      <FormField
        label="Kraj"
        value={form.city}
        onChangeText={(text) => updateField('city', text)}
        placeholder="npr. Ljubljana"
        error={errors.city}
        maxLength={40}
      />
      <PrimaryButton label="Shrani profil" onPress={handleSave} />
      {feedback && <FeedbackMessage type={feedback.type} message={feedback.message} />}
    </View>
  );
}

function formatDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString('sl-SI', {
    day: 'numeric',
    month: 'numeric',
    year: 'numeric',
  });
}

export default function ProfileScreen() {
  const { isLoaded, profile, searchHistory, clearSearchHistory } = useAppData();

  const confirmClearHistory = () => {
    Alert.alert('Izbriši zgodovino', 'Ali res želiš izbrisati vse shranjene rezultate?', [
      { text: 'Prekliči', style: 'cancel' },
      {
        text: 'Izbriši',
        style: 'destructive',
        onPress: async () => {
          const cleared = await clearSearchHistory();
          if (!cleared) Alert.alert('Napaka', 'Zgodovine ni bilo mogoče izbrisati.');
        },
      },
    ]);
  };

  return (
    <ScreenContainer>
      <ScreenHeader
        title={profile ? `Živjo, ${profile.name}! 👋` : 'Moj profil 👤'}
        subtitle="Tvoji podatki in rezultati vprašalnika so shranjeni na tem telefonu."
      />

      {!isLoaded ? (
        <ActivityIndicator color={colors.primary} size="large" />
      ) : (
        <>
          <ProfileForm initialProfile={profile} />

          <Text style={[styles.sectionTitle, styles.historyTitle]}>Zgodovina iskanj</Text>

          {searchHistory.length === 0 ? (
            <EmptyState
              emoji="📋"
              title="Ni shranjenih rezultatov"
              message="Izpolni vprašalnik in shrani rezultat, da se prikaže tukaj."
              actionLabel="Na vprašalnik"
              onAction={() => router.navigate('/questionnaire')}
            />
          ) : (
            <>
              {searchHistory.map((entry) => {
                const breed = findBreedById(entry.breedId);
                if (!breed) return null;
                return (
                  <View key={entry.id}>
                    <Text style={styles.historyMeta}>
                      {formatDate(entry.date)}
                      {entry.matchPercent !== undefined && ` · ujemanje ${entry.matchPercent} %`}
                      {'\n'}
                      {entry.answers.join(' · ')}
                    </Text>
                    <DogCard
                      name={breed.name}
                      description={breed.shortDescription}
                      emoji={breed.emoji}
                      onPress={() =>
                        router.push({ pathname: '/breed/[id]', params: { id: breed.id } })
                      }
                    />
                  </View>
                );
              })}
              <PrimaryButton
                label="Izbriši zgodovino"
                variant="danger"
                onPress={confirmClearHistory}
              />
            </>
          )}
        </>
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.medium + 2,
    padding: spacing.md + 2,
    borderWidth: 1,
    borderColor: colors.border,
  },
  sectionTitle: {
    fontSize: fontSize.large + 1,
    fontWeight: 'bold',
    color: colors.primaryDark,
    marginBottom: spacing.md,
  },
  historyTitle: {
    marginTop: spacing.xl,
  },
  historyMeta: {
    fontSize: fontSize.small,
    color: colors.textSecondary,
    marginBottom: spacing.xs + 2,
  },
});
