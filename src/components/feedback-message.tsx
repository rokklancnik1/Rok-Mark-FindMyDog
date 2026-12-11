import { StyleSheet, Text, View } from 'react-native';

import { borderRadius, colors, fontSize, spacing } from '@/theme';

export type FeedbackType = 'success' | 'error';

type FeedbackMessageProps = {
  type: FeedbackType;
  message: string;
};

/** Sporočilo uporabniku ob uspešnem shranjevanju ali napaki. */
export default function FeedbackMessage({ type, message }: FeedbackMessageProps) {
  const isSuccess = type === 'success';

  return (
    <View
      accessibilityLiveRegion="polite"
      accessibilityRole="alert"
      style={[styles.box, isSuccess ? styles.successBox : styles.errorBox]}>
      <Text style={[styles.text, isSuccess ? styles.successText : styles.errorText]}>
        {isSuccess ? '✓ ' : '⚠ '}
        {message}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    padding: spacing.md - 2,
    borderRadius: borderRadius.medium,
    marginTop: spacing.md,
    borderWidth: 1,
  },
  successBox: {
    backgroundColor: colors.successBackground,
    borderColor: colors.success,
  },
  errorBox: {
    backgroundColor: colors.errorBackground,
    borderColor: colors.error,
  },
  text: {
    fontSize: fontSize.body - 1,
    fontWeight: '600',
    lineHeight: 22,
  },
  successText: {
    color: colors.success,
  },
  errorText: {
    color: colors.error,
  },
});
