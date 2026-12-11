import { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, maxContentWidth, spacing } from '@/theme';

type ScreenContainerProps = {
  children: ReactNode;
  /** Zasloni s Stack glavo že imajo prostor na vrhu. */
  withTopInset?: boolean;
};

/** Skupni ovoj za vse zaslone: varno območje, drsenje in omejena širina. */
export default function ScreenContainer({
  children,
  withTopInset = true,
}: ScreenContainerProps) {
  return (
    <SafeAreaView style={styles.safeArea} edges={withTopInset ? ['top'] : []}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <View style={styles.content}>{children}</View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    paddingHorizontal: spacing.md + spacing.xs,
    paddingBottom: spacing.xl,
  },
  content: {
    flex: 1,
    width: '100%',
    maxWidth: maxContentWidth,
  },
});
