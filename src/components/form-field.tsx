import { KeyboardTypeOptions, StyleSheet, Text, TextInput, View } from 'react-native';

import { borderRadius, colors, fontSize, spacing } from '@/theme';

type FormFieldProps = {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  error?: string;
  keyboardType?: KeyboardTypeOptions;
  maxLength?: number;
  /** Skrije vnos (za gesla). */
  secure?: boolean;
  autoCapitalize?: 'none' | 'sentences' | 'words';
  /** Kaj se zgodi ob pritisku na Enter / »Pojdi« na tipkovnici. */
  onSubmitEditing?: () => void;
};

/** Vnosno polje z oznako in sporočilom o napaki. */
export default function FormField({
  label,
  value,
  onChangeText,
  placeholder,
  error,
  keyboardType = 'default',
  maxLength,
  secure = false,
  autoCapitalize = 'sentences',
  onSubmitEditing,
}: FormFieldProps) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        style={[styles.input, error && styles.inputError]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textLight}
        keyboardType={keyboardType}
        maxLength={maxLength}
        secureTextEntry={secure}
        autoCapitalize={secure ? 'none' : autoCapitalize}
        autoCorrect={!secure && autoCapitalize !== 'none'}
        onSubmitEditing={onSubmitEditing}
        returnKeyType={onSubmitEditing ? 'go' : 'default'}
      />
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    marginBottom: spacing.md,
  },
  label: {
    fontSize: fontSize.body - 1,
    fontWeight: '600',
    color: colors.primaryDark,
    marginBottom: spacing.xs + 2,
  },
  input: {
    minHeight: 50,
    backgroundColor: colors.white,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: borderRadius.small + 2,
    paddingHorizontal: spacing.md - 2,
    fontSize: fontSize.body,
    color: colors.text,
  },
  inputError: {
    borderColor: colors.error,
  },
  error: {
    color: colors.error,
    fontSize: fontSize.small + 1,
    marginTop: spacing.xs + 2,
  },
});
