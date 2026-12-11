import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import DogCard from '@/components/dog-card';
import FeedbackMessage from '@/components/feedback-message';
import PrimaryButton from '@/components/primary-button';
import ScreenContainer from '@/components/screen-container';
import ScreenHeader from '@/components/screen-header';
import { useAppData } from '@/context/app-data-context';
import { Breed } from '@/data/breeds';
import { Answers, QuestionId, questions } from '@/data/questions';
import { useFeedback } from '@/hooks/use-feedback';
import { borderRadius, colors, fontSize, spacing } from '@/theme';
import { calculateProgress, recommendBreed } from '@/utils/recommend-breed';

export default function QuestionnaireScreen() {
  const [answers, setAnswers] = useState<Answers>({});
  const [result, setResult] = useState<Breed | null>(null);
  const [isSaved, setIsSaved] = useState(false);
  const { addSearchResult, isFavorite } = useAppData();
  const { feedback, showFeedback } = useFeedback();

  const answeredCount = Object.keys(answers).length;
  const progress = calculateProgress(answeredCount, questions.length);
  const completed = answeredCount === questions.length;

  const handleAnswer = (id: QuestionId, value: string) => {
    setAnswers((previous) => ({ ...previous, [id]: value }));
    setResult(null);
    setIsSaved(false);
  };

  const handleShowResult = () => {
    if (!completed) {
      showFeedback('error', 'Odgovori na vsa vprašanja, preden prikažeš rezultat.');
      return;
    }
    setResult(recommendBreed(answers));
  };

  // Berljivi odgovori, npr. ["Stanovanje", "Zelo aktiven", ...]
  const answerLabels = questions.map(
    (question) =>
      question.options.find((option) => option.value === answers[question.id])?.label ?? ''
  );

  const handleSaveResult = async () => {
    if (!result) return;
    const saved = await addSearchResult({ breedId: result.id, answers: answerLabels });
    if (saved) {
      setIsSaved(true);
      showFeedback('success', 'Rezultat je shranjen v zgodovino iskanj (zavihek Profil).');
    } else {
      showFeedback('error', 'Rezultata ni bilo mogoče shraniti. Poskusi znova.');
    }
  };

  const handleReset = () => {
    setAnswers({});
    setResult(null);
    setIsSaved(false);
  };

  return (
    <ScreenContainer>
      <ScreenHeader
        title="Spoznajmo te!"
        subtitle="Odgovori na nekaj vprašanj in pomagali ti bomo najti primernega pasjega prijatelja."
      />

      <View style={styles.progressContainer}>
        <View style={styles.progressBackground}>
          <View style={[styles.progress, { width: `${progress}%` }]} />
        </View>
        <Text style={styles.progressText}>
          {answeredCount} / {questions.length} odgovorov
        </Text>
      </View>

      {questions.map((question, index) => (
        <View key={question.id} style={styles.questionCard}>
          <Text style={styles.questionNumber}>VPRAŠANJE {index + 1}</Text>
          <Text style={styles.questionTitle}>{question.title}</Text>

          {question.options.map((option) => {
            const selected = answers[question.id] === option.value;
            return (
              <Pressable
                key={option.value}
                accessibilityRole="radio"
                accessibilityState={{ selected }}
                style={[styles.option, selected && styles.selectedOption]}
                onPress={() => handleAnswer(question.id, option.value)}>
                <Text style={[styles.optionText, selected && styles.selectedText]}>
                  {option.label}
                </Text>
                {selected && <Text style={styles.check}>✓</Text>}
              </Pressable>
            );
          })}
        </View>
      ))}

      <PrimaryButton label="Poišči mojo pasmo →" onPress={handleShowResult} />

      {result && (
        <View style={styles.result}>
          <Text style={styles.resultTitle}>Odlično! 🐶</Text>
          <Text style={styles.resultText}>Glede na tvoje odgovore ti priporočamo:</Text>
          <DogCard
            name={result.name}
            description={result.shortDescription}
            emoji={result.emoji}
            isFavorite={isFavorite(result.id)}
            onPress={() => router.push({ pathname: '/breed/[id]', params: { id: result.id } })}
          />
          <PrimaryButton
            label={isSaved ? '✓ Shranjeno' : 'Shrani rezultat'}
            onPress={handleSaveResult}
            disabled={isSaved}
          />
          <PrimaryButton label="Začni znova" variant="secondary" onPress={handleReset} />
        </View>
      )}

      {feedback && <FeedbackMessage type={feedback.type} message={feedback.message} />}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  progressContainer: {
    marginBottom: spacing.lg,
  },
  progressBackground: {
    height: 10,
    backgroundColor: colors.secondary,
    borderRadius: 10,
    overflow: 'hidden',
  },
  progress: {
    height: 10,
    backgroundColor: colors.primary,
    borderRadius: 10,
  },
  progressText: {
    color: colors.textSecondary,
    fontSize: fontSize.small,
    marginTop: spacing.sm,
  },
  questionCard: {
    backgroundColor: colors.white,
    padding: spacing.md + 2,
    borderRadius: borderRadius.medium + 2,
    marginBottom: spacing.md + 2,
    borderWidth: 1,
    borderColor: colors.border,
  },
  questionNumber: {
    color: colors.primary,
    fontSize: fontSize.small - 1,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  questionTitle: {
    fontSize: fontSize.large + 1,
    fontWeight: 'bold',
    color: colors.primaryDark,
    marginTop: spacing.sm,
    marginBottom: spacing.md - 1,
  },
  option: {
    minHeight: 48,
    paddingHorizontal: spacing.md - 2,
    paddingVertical: spacing.sm + spacing.xs,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: borderRadius.small + 2,
    marginBottom: spacing.sm + 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  selectedOption: {
    backgroundColor: colors.secondary,
    borderColor: colors.primary,
  },
  optionText: {
    color: colors.text,
    fontSize: fontSize.body - 1,
    flexShrink: 1,
  },
  selectedText: {
    fontWeight: 'bold',
  },
  check: {
    color: colors.primary,
    fontWeight: 'bold',
    fontSize: fontSize.large,
  },
  result: {
    backgroundColor: colors.secondary,
    padding: spacing.md + 2,
    borderRadius: borderRadius.medium,
    marginTop: spacing.md + 2,
  },
  resultTitle: {
    color: colors.primaryDark,
    fontSize: fontSize.large + 2,
    fontWeight: 'bold',
  },
  resultText: {
    color: colors.text,
    fontSize: fontSize.body - 1,
    marginTop: spacing.sm,
    marginBottom: spacing.sm + spacing.xs,
    lineHeight: 22,
  },
});
