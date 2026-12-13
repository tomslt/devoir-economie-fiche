import { useEffect } from 'react';
import { useRoute } from './lib/router';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { ChapterPage, CoursIndex, FichePage, SynthesePage } from './pages/Cours';
import { FlashcardsPage } from './pages/Flashcards';
import { TrainingPage } from './pages/Training';
import { QuizPage } from './pages/Quiz';
import { ExercisePage } from './pages/Exercise';
import { ExamHome, ExamQuestionPage, ExamSession } from './pages/Exam';
import { ExpressPage } from './pages/Express';
import { ProgressPage, ReviewPage, SourcesPage } from './pages/Review';
import { NotFound } from './pages/NotFound';
import { SprintPage } from './pages/Sprint';

function Page() {
  const { segments } = useRoute();
  const [a, b, c, d] = segments;
  switch (a) {
    case undefined:
      return <Home />;
    case 'cours':
      if (!b) return <CoursIndex />;
      if (!c) return <ChapterPage id={b} />;
      if (c === 'synthese' && d) return <SynthesePage chapter={b} id={d} />;
      return <FichePage chapter={b} id={c} />;
    case 'cartes':
      return <FlashcardsPage />;
    case 'entrainement':
      if (b === 'qcm') return <QuizPage />;
      if (b === 'exercices' && c) return <ExercisePage key={c} id={c} />;
      return <TrainingPage />;
    case 'examen':
      if (b === 'sujet' && c) return <ExamSession key={c} id={c} />;
      if (b === 'question' && c) return <ExamQuestionPage key={c} id={c} />;
      return <ExamHome />;
    case 'express':
      return <ExpressPage />;
    case '1h':
      return <SprintPage />;
    case 'a-revoir':
      return <ReviewPage />;
    case 'progression':
      return <ProgressPage />;
    case 'sources':
      return <SourcesPage />;
    default:
      return <NotFound />;
  }
}

export function App() {
  const { path } = useRoute();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [path]);
  return (
    <Layout>
      <Page />
    </Layout>
  );
}
