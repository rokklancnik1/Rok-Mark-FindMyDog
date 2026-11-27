import { StyleSheet, Text, View } from 'react-native';
import { colors } from '@/theme';

type DogCardProps = {
  name: string;
  description: string;
  emoji: string;
};

export default function DogCard({
  name,
  description,
  emoji,
}: DogCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.emoji}>{emoji}</Text>

      <View style={styles.info}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    padding: 18,
    borderRadius: 16,
    marginBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  emoji: {
    fontSize: 42,
    marginRight: 16,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primaryDark,
  },
  description: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 5,
  },
});
