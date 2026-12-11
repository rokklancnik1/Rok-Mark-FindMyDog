import { StyleSheet, Text, View } from 'react-native';

import PrimaryButton from '@/components/primary-button';
import { borderRadius, colors, fontSize, spacing } from '@/theme';

type EmptyStateProps = {
  emoji: string;
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
};

/** Prikaz, ko je seznam prazen. */
export default function EmptyState({
  emoji,
  title,
  message,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>{emoji}</Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
      {actionLabel && onAction && (
        <View style={styles.action}>
          <PrimaryButton label={actionLabel} onPress={onAction} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: borderRadius.large,
    padding: spacing.lg,
    marginTop: spacing.sm,
  },
  emoji: {
    fontSize: 56,
  },
  title: {
    fontSize: fontSize.large,
    fontWeight: 'bold',
    color: colors.primaryDark,
    marginTop: spacing.sm + spacing.xs,
    textAlign: 'center',
  },
  message: {
    fontSize: fontSize.body - 1,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginTop: spacing.sm,
  },
  action: {
    alignSelf: 'stretch',
    marginTop: spacing.sm,
  },
});
