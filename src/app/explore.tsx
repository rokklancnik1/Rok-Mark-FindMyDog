import { ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import DogCard from '@/components/dog-card';
import { colors } from '@/theme';
import { breeds } from '@/utils/breeds';

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Pasme psov 🐾</Text>

        <Text style={styles.subtitle}>
          Spoznaj različne pasme in njihove značilnosti.
        </Text>

        {breeds.map((breed) => (
          <DogCard
            key={breed.name}
            name={breed.name}
            description={breed.description}
            emoji={breed.emoji}
          />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 20,
  },
  title: {
    fontSize: 29,
    fontWeight: 'bold',
    color: colors.primaryDark,
    marginTop: 15,
  },
  subtitle: {
    fontSize: 15,
    color: colors.textSecondary,
    marginTop: 8,
    marginBottom: 25,
  },
});
