import { useState } from 'react';
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import DogCard from '@/components/dog-card';
import { colors } from '@/theme';
import { calculateProgress, recommendBreed } from '@/utils/breeds';

const questions = [
  {
    id: 'living',
    title: 'Kje živiš?',
    options: ['Stanovanje', 'Hiša', 'Hiša z vrtom'],
  },
  {
    id: 'activity',
    title: 'Kako aktiven si?',
    options: ['Malo aktiven', 'Zmerno aktiven', 'Zelo aktiven'],
  },
  {
    id: 'size',
    title: 'Kako velikega psa želiš?',
    options: ['Majhnega', 'Srednje velikega', 'Velikega', 'Vseeno mi je'],
  },
  {
    id: 'experience',
    title: 'Ali si že imel psa?',
    options: ['Da', 'Ne, to bo moj prvi pes'],
  },
];

export default function QuestionnaireScreen() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleAnswer = (id: string, answer: string) => {
    setAnswers((previous) => ({
      ...previous,
      [id]: answer,
    }));
    setSubmitted(false);
  };

  const completed = questions.every(
    (question) => answers[question.id]
  );
  const answeredCount = Object.keys(answers).length;
  const progress = calculateProgress(answeredCount, questions.length);
  const recommended = recommendBreed(answers);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.logo}>🐾 FindMyDog</Text>

        <Text style={styles.title}>Spoznajmo te!</Text>

        <Text style={styles.subtitle}>
          Odgovori na nekaj vprašanj in pomagali ti bomo
          najti primernega pasjega prijatelja.
        </Text>

        <View style={styles.progressContainer}>
          <View style={styles.progressBackground}>
            <View
              style={[
                styles.progress,
                {
                  width: `${progress}%`,
                },
              ]}
            />
          </View>

          <Text style={styles.progressText}>
            {answeredCount} / {questions.length} odgovorov
          </Text>
        </View>

        {questions.map((question, index) => (
          <View key={question.id} style={styles.questionCard}>
            <Text style={styles.questionNumber}>
              VPRAŠANJE {index + 1}
            </Text>

            <Text style={styles.questionTitle}>
              {question.title}
            </Text>

            {question.options.map((option) => {
              const selected = answers[question.id] === option;

              return (
                <Pressable
                  key={option}
                  style={[
                    styles.option,
                    selected && styles.selectedOption,
                  ]}
                  onPress={() => handleAnswer(question.id, option)}
                >
                  <Text
                    style={[
                      styles.optionText,
                      selected && styles.selectedText,
                    ]}
                  >
                    {option}
                  </Text>

                  {selected && (
                    <Text style={styles.check}>✓</Text>
                  )}
                </Pressable>
              );
            })}
          </View>
        ))}

        <Pressable
          style={[
            styles.button,
            !completed && styles.disabledButton,
          ]}
          disabled={!completed}
          onPress={() => setSubmitted(true)}
        >
          <Text style={styles.buttonText}>
            Poišči mojo pasmo →
          </Text>
        </Pressable>

        {submitted && (
          <View style={styles.result}>
            <Text style={styles.resultTitle}>
              Odlično! 🐶
            </Text>
            <Text style={styles.resultText}>
              Glede na tvoje odgovore ti priporočamo:
            </Text>
            <DogCard
              name={recommended.name}
              description={recommended.description}
              emoji={recommended.emoji}
            />
          </View>
        )}

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            FINDMYDOG © 2026
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 20,
  },
  logo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.primaryDark,
    marginTop: 15,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: colors.primaryDark,
    marginTop: 25,
  },
  subtitle: {
    fontSize: 15,
    color: colors.textSecondary,
    lineHeight: 23,
    marginTop: 10,
    marginBottom: 25,
  },
  progressContainer: {
    marginBottom: 25,
  },
  progressBackground: {
    height: 8,
    backgroundColor: colors.secondary,
    borderRadius: 10,
    overflow: 'hidden',
  },
  progress: {
    height: 8,
    backgroundColor: colors.primary,
    borderRadius: 10,
  },
  progressText: {
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: 8,
  },
  questionCard: {
    backgroundColor: colors.white,
    padding: 18,
    borderRadius: 16,
    marginBottom: 18,
  },
  questionNumber: {
    color: colors.primary,
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  questionTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: colors.primaryDark,
    marginTop: 8,
    marginBottom: 15,
  },
  option: {
    padding: 14,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    marginBottom: 9,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  selectedOption: {
    backgroundColor: colors.secondary,
    borderColor: colors.primary,
  },
  optionText: {
    color: colors.text,
    fontSize: 14,
  },
  selectedText: {
    fontWeight: 'bold',
  },
  check: {
    color: colors.primary,
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: colors.primary,
    padding: 18,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 5,
  },
  disabledButton: {
    opacity: 0.45,
  },
  buttonText: {
    color: colors.white,
    fontSize: 15,
    fontWeight: 'bold',
  },
  result: {
    backgroundColor: colors.secondary,
    padding: 18,
    borderRadius: 14,
    marginTop: 18,
  },
  resultTitle: {
    color: colors.primaryDark,
    fontSize: 19,
    fontWeight: 'bold',
  },
  resultText: {
    color: colors.text,
    marginTop: 8,
    marginBottom: 12,
    lineHeight: 22,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 25,
  },
  footerText: {
    color: colors.textSecondary,
    fontSize: 11,
    letterSpacing: 2,
  },
});
