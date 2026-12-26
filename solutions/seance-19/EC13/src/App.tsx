import QuestionCard from "./components/QuestionCard";
import ScoreBoard from "./components/ScoreBoard";
import { useBestScore } from "./hooks/useBestScore";
import { useQuiz } from "./hooks/useQuiz";

function App() {
  const { question, next, answer, selected, score, isFinished, restart, questionNumber } =
    useQuiz();
    const {bestScore, saveScore} = useBestScore();

    const handleNext = () => {
      saveScore(score);
      next();
    };

  if (isFinished) {
    return <ScoreBoard onRestart={restart} score={score} bestScore={bestScore} />
  }

  return (
    <>
      <h1>Accueil</h1>
      <QuestionCard
        question={question}
        onAnswer={answer}
        onNext={handleNext}
        selected={selected}
        questionNumber={questionNumber}
      />
    </>
  );
}

export default App;
