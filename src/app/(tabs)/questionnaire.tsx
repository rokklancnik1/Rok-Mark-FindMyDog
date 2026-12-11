import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import BreedMatchCard from '@/components/breed-match-card';
import DogCard from '@/components/dog-card';
import FeedbackMessage from '@/components/feedback-message';
import PrimaryButton from '@/components/primary-button';
import ScreenContainer from '@/components/screen-container';
import ScreenHeader from '@/components/screen-header';
import { useAppData } from '@/context/app-data-context';
import { Answers, QuestionId, questions } from '@/data/questions';
import { useFeedback } from '@/hooks/use-feedback';
import { borderRadius, colors, fontSize, spacing } from '@/theme';
import { BreedMatch, calculateProgress, rankBreeds } from '@/utils/recommend-breed';

// Koliko pasem pokažemo na lestvici, preden uporabnik tapne »Prikaži vse«.
const TOP_COUNT = 5;

function openBreed(id: string) {
  router.push({ pathname: '/breed/[id]', params: { id } });
}

export default function QuestionnaireScreen() {
  const [answers, setAnswers] = useState<Answers>({});
  const [ranking, setRanking] = useState<BreedMatch[] | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const { addSearchResult, isFavorite } = useAppData();
  const { feedback, showFeedback } = useFeedback();

  const answeredCount = Object.keys(answers).length;
  const progress = calculateProgress(answeredCount, questions.length);
  const completed = answeredCount === questions.length;

  const handleAnswer = (id: QuestionId, value: string) => {
    setAnswers((previous) => ({ ...previous, [id]: value }));
    setRanking(null);
    setIsSaved(false);
  };

  const handleShowResult = () => {
    if (!completed) {
      showFeedback('error', 'Odgovori na vsa vprašanja, preden prikažeš rezultat.');
      return;
    }
    setRanking(rankBreeds(answers));
    setShowAll(false);
  };

  const best = ranking?.[0];
  const visibleRanking = ranking ? (showAll ? ranking : ranking.slice(0, TOP_COUNT)) : [];

  // Berljivi odgovori, npr. ["Stanovanje", "Zelo aktiven", ...]
  const answerLabels = questions.map(
    (question) =>
      question.options.find((option) => option.value === answers[question.id])?.label ?? ''
  );

  const handleSaveResult = async () => {
    if (!best) return;
    const saved = await addSearchResult({
      breedId: best.breed.id,
      matchPercent: best.percent,
      answers: answerLabels,
    });
    if (saved) {
      setIsSaved(true);
      showFeedback('success', 'Rezultat je shranjen v zgodovino iskanj (zavihek Profil).');
    } else {
      showFeedback('error', 'Rezultata ni bilo mogoče shraniti. Poskusi znova.');
    }
  };

  const handleReset = () => {
    setAnswers({});
    setRanking(null);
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

      {ranking && best && (
        <View style={styles.result}>
          <Text style={styles.resultTitle}>Odlično! 🐶</Text>
          <Text style={styles.resultText}>Najbolj ti ustreza:</Text>
          <DogCard
            name={best.breed.name}
            description={best.breed.shortDescription}
            emoji={best.breed.emoji}
            isFavorite={isFavorite(best.breed.id)}
            onPress={() => openBreed(best.breed.id)}
          />
          <Text style={styles.bestPercent}>Ujemanje: {best.percent} %</Text>

          <Text style={styles.rankingTitle}>Lestvica ujemanja</Text>
          {visibleRanking.map((match, index) => (
            <BreedMatchCard
              key={match.breed.id}
              rank={index + 1}
              name={match.breed.name}
              emoji={match.breed.emoji}
              percent={match.percent}
              onPress={() => openBreed(match.breed.id)}
            />
          ))}
          {ranking.length > TOP_COUNT && (
            <PrimaryButton
              label={showAll ? 'Prikaži manj' : `Prikaži vse pasme (${ranking.length})`}
              variant="secondary"
              onPress={() => setShowAll((previous) => !previous)}
            />
          )}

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
  bestPercent: {
    fontSize: fontSize.large + 2,
    fontWeight: 'bold',
    color: colors.success,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  rankingTitle: {
    fontSize: fontSize.large,
    fontWeight: 'bold',
    color: colors.primaryDark,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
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
