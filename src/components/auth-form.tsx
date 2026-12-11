import { Link } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import FeedbackMessage from '@/components/feedback-message';
import FormField from '@/components/form-field';
import PrimaryButton from '@/components/primary-button';
import ScreenContainer from '@/components/screen-container';
import { borderRadius, colors, fontSize, spacing } from '@/theme';
import { CredentialErrors, Credentials, hasErrors } from '@/utils/validation';

type AuthFormProps = {
  mode: 'login' | 'register';
  validate: (credentials: Credentials) => CredentialErrors;
  onSubmit: (credentials: Credentials) => Promise<{ ok: true } | { ok: false; error: string }>;
};

const texts = {
  login: {
    title: 'Prijava',
    subtitle: 'Prijavi se, da vidiš svoje priljubljene pasme in rezultate.',
    button: 'Prijava',
    switchText: 'Še nimaš računa?',
    switchLink: 'Registriraj se',
    switchHref: '/register',
  },
  register: {
    title: 'Registracija',
    subtitle: 'Ustvari račun. Vsak uporabnik ima svoje podatke.',
    button: 'Ustvari račun',
    switchText: 'Že imaš račun?',
    switchLink: 'Prijavi se',
    switchHref: '/login',
  },
} as const;

/** Skupni obrazec za prijavo in registracijo. */
export default function AuthForm({ mode, validate, onSubmit }: AuthFormProps) {
  const text = texts[mode];
  const [form, setForm] = useState<Required<Credentials>>({
    username: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState<CredentialErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = (field: keyof Credentials, value: string) => {
    setForm((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => ({ ...previous, [field]: undefined }));
    setSubmitError(null);
  };

  const handleSubmit = async () => {
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (hasErrors(validationErrors)) {
      setSubmitError('Popravi označena polja.');
      return;
    }

    setIsSubmitting(true);
    const result = await onSubmit(form);
    setIsSubmitting(false);
    // Ob uspehu nas navigacija sama preusmeri na začetni zaslon.
    if (!result.ok) setSubmitError(result.error);
  };

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <Text style={styles.logo}>🐾 FindMyDog</Text>
        <Text accessibilityRole="header" style={styles.title}>
          {text.title}
        </Text>
        <Text style={styles.subtitle}>{text.subtitle}</Text>
      </View>

      <View style={styles.card}>
        <FormField
          label="Uporabniško ime"
          value={form.username}
          onChangeText={(value) => updateField('username', value)}
          placeholder="npr. rok_k"
          error={errors.username}
          autoCapitalize="none"
          maxLength={20}
        />
        <FormField
          label="Geslo"
          value={form.password}
          onChangeText={(value) => updateField('password', value)}
          placeholder={mode === 'register' ? 'vsaj 6 znakov, črka in številka' : ''}
          error={errors.password}
          secure
          maxLength={64}
          onSubmitEditing={mode === 'login' ? handleSubmit : undefined}
        />
        {mode === 'register' && (
          <FormField
            label="Ponovi geslo"
            value={form.confirmPassword}
            onChangeText={(value) => updateField('confirmPassword', value)}
            error={errors.confirmPassword}
            secure
            maxLength={64}
            onSubmitEditing={handleSubmit}
          />
        )}

        <PrimaryButton
          label={isSubmitting ? 'Počakaj ...' : text.button}
          onPress={handleSubmit}
          disabled={isSubmitting}
        />
        {submitError && <FeedbackMessage type="error" message={submitError} />}
      </View>

      <View style={styles.switchRow}>
        <Text style={styles.switchText}>{text.switchText} </Text>
        <Link href={text.switchHref} replace style={styles.switchLink}>
          {text.switchLink}
        </Link>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    marginTop: spacing.xl,
    marginBottom: spacing.lg,
  },
  logo: {
    fontSize: fontSize.large + 2,
    fontWeight: 'bold',
    color: colors.primary,
  },
  title: {
    fontSize: fontSize.title + 2,
    fontWeight: 'bold',
    color: colors.primaryDark,
    marginTop: spacing.md,
  },
  subtitle: {
    fontSize: fontSize.body - 1,
    color: colors.textSecondary,
    lineHeight: 22,
    marginTop: spacing.sm,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.medium + 2,
    padding: spacing.md + 2,
    borderWidth: 1,
    borderColor: colors.border,
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
    marginTop: spacing.lg,
  },
  switchText: {
    fontSize: fontSize.body,
    color: colors.textSecondary,
  },
  switchLink: {
    fontSize: fontSize.body,
    fontWeight: 'bold',
    color: colors.primary,
    textDecorationLine: 'underline',
    padding: spacing.xs,
  },
});
