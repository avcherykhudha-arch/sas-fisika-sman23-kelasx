import { useEffect, useMemo, useState } from 'react';
import { QUESTIONS } from './data/questions';
import { OptionKey, SavedProgress, StudentIdentity } from './types/physics';
import {
  calculateAssessmentResult,
  clearSavedProgress,
  loadSavedProgress,
  saveProgressToStorage,
} from './utils/assessment';
import { mrJoNarrator } from './utils/ttsNarrator';
import { LoginView } from './components/LoginView';
import { DashboardView } from './components/DashboardView';
import { QuizView } from './components/QuizView';
import { ResultsView } from './components/ResultsView';
import { TopConfirmationModal } from './components/TopConfirmationModal';

type AppScreen = 'login' | 'dashboard' | 'quiz' | 'results';

export default function App() {
  const [savedProgress, setSavedProgress] = useState<SavedProgress | null>(() =>
    loadSavedProgress()
  );

  const [screen, setScreen] = useState<AppScreen>(() => {
    const params =
      typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
    const existing = loadSavedProgress();
    if (params?.get('autostart') === '1') {
      return existing?.isSubmitted ? 'results' : 'quiz';
    }
    if (existing) {
      return 'login';
    }
    return 'login';
  });

  const [student, setStudent] = useState<StudentIdentity | null>(() => {
    const params =
      typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
    const existing = loadSavedProgress();
    if (existing) return existing.student;
    if (params?.get('autostart') === '1') {
      return { fullName: 'Siswa SMAN 23 Batam', className: 'X-6' };
    }
    return null;
  });

  const [answers, setAnswers] = useState<Record<number, OptionKey>>(
    () => loadSavedProgress()?.answers ?? {}
  );
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(
    () => loadSavedProgress()?.currentQuestionIndex ?? 0
  );
  const [openExplanations, setOpenExplanations] = useState<Record<number, boolean>>(
    () => loadSavedProgress()?.openExplanations ?? {}
  );
  const [isSubmitted, setIsSubmitted] = useState<boolean>(
    () => loadSavedProgress()?.isSubmitted ?? false
  );
  const [submittedAt, setSubmittedAt] = useState<string | undefined>(
    () => loadSavedProgress()?.submittedAt
  );

  const [modalMode, setModalMode] = useState<'submit' | 'reset' | null>(null);

  const assessmentResult = useMemo(() => {
    if (!student) return null;
    return calculateAssessmentResult(student, QUESTIONS, answers);
  }, [student, answers]);

  // Persist progress automatically whenever active student state updates
  useEffect(() => {
    if (!student) return;
    const nextSaved: SavedProgress = {
      student,
      answers,
      currentQuestionIndex,
      openExplanations,
      isSubmitted,
      submittedAt,
      score: isSubmitted ? assessmentResult?.finalScore : undefined,
      updatedAt: new Date().toISOString(),
    };
    saveProgressToStorage(nextSaved);
    setSavedProgress(nextSaved);
  }, [
    student,
    answers,
    currentQuestionIndex,
    openExplanations,
    isSubmitted,
    submittedAt,
    assessmentResult?.finalScore,
  ]);

  // Stop MR JO narration cleanly when changing major screens
  useEffect(() => {
    mrJoNarrator.stop();
  }, [screen]);

  const handleLogin = (newStudent: StudentIdentity) => {
    mrJoNarrator.stop();
    setStudent(newStudent);
    setAnswers({});
    setCurrentQuestionIndex(0);
    setOpenExplanations({});
    setIsSubmitted(false);
    setSubmittedAt(undefined);
    setScreen('dashboard');
  };

  const handleResumeProgress = () => {
    if (!savedProgress) return;
    setStudent(savedProgress.student);
    setAnswers(savedProgress.answers);
    setCurrentQuestionIndex(savedProgress.currentQuestionIndex);
    setOpenExplanations(savedProgress.openExplanations);
    setIsSubmitted(savedProgress.isSubmitted);
    setSubmittedAt(savedProgress.submittedAt);
    setScreen(savedProgress.isSubmitted ? 'results' : 'dashboard');
  };

  const handleConfirmReset = () => {
    mrJoNarrator.stop();
    clearSavedProgress();
    setSavedProgress(null);
    setAnswers({});
    setCurrentQuestionIndex(0);
    setOpenExplanations({});
    setIsSubmitted(false);
    setSubmittedAt(undefined);
    setModalMode(null);
    setStudent(null);
    setScreen('login');
  };

  const handleConfirmSubmit = () => {
    mrJoNarrator.stop();
    setIsSubmitted(true);
    setSubmittedAt(new Date().toISOString());
    setModalMode(null);
    setScreen('results');
  };

  const handleSelectAnswer = (questionId: number, option: OptionKey) => {
    if (isSubmitted) return;
    setAnswers((prev) => ({ ...prev, [questionId]: option }));
  };

  const handleToggleExplanation = (questionId: number) => {
    setOpenExplanations((prev) => ({ ...prev, [questionId]: !prev[questionId] }));
  };

  const answeredCount = Object.keys(answers).length;
  const unansweredCount = QUESTIONS.length - answeredCount;

  return (
    <>
      {screen === 'login' && (
        <LoginView
          savedProgress={savedProgress}
          onLogin={handleLogin}
          onResumeProgress={handleResumeProgress}
          onRequestReset={() => setModalMode('reset')}
        />
      )}

      {screen === 'dashboard' && student && (
        <DashboardView
          student={student}
          questions={QUESTIONS}
          answers={answers}
          currentQuestionIndex={currentQuestionIndex}
          isSubmitted={isSubmitted}
          score={assessmentResult?.finalScore}
          onStartOrContinue={(idx) => {
            if (typeof idx === 'number') {
              setCurrentQuestionIndex(idx);
            }
            setScreen('quiz');
          }}
          onViewResults={() => setScreen('results')}
          onRequestReset={() => setModalMode('reset')}
          onSwitchStudent={() => setScreen('login')}
        />
      )}

      {screen === 'quiz' && student && (
        <QuizView
          student={student}
          questions={QUESTIONS}
          currentIndex={currentQuestionIndex}
          answers={answers}
          openExplanations={openExplanations}
          isSubmitted={isSubmitted}
          onSelectAnswer={handleSelectAnswer}
          onChangeIndex={setCurrentQuestionIndex}
          onToggleExplanation={handleToggleExplanation}
          onBackToDashboard={() => setScreen('dashboard')}
          onRequestSubmit={() => setModalMode('submit')}
          onRequestReset={() => setModalMode('reset')}
        />
      )}

      {screen === 'results' && student && assessmentResult && (
        <ResultsView
          result={assessmentResult}
          questions={QUESTIONS}
          answers={answers}
          onBackToDashboard={() => setScreen('dashboard')}
          onReviewInQuiz={(idx) => {
            setCurrentQuestionIndex(idx);
            setScreen('quiz');
          }}
          onRequestReset={() => setModalMode('reset')}
        />
      )}

      <TopConfirmationModal
        isOpen={modalMode !== null}
        variant={modalMode ?? 'submit'}
        answeredCount={answeredCount}
        unansweredCount={unansweredCount}
        onCancel={() => setModalMode(null)}
        onConfirm={modalMode === 'submit' ? handleConfirmSubmit : handleConfirmReset}
      />
    </>
  );
}
