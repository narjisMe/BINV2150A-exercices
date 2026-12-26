import type { Question } from "../models/Question";

type QuestionCardProps = {
  question: Question;
  questionNumber: number;
  selected: number | null;
  onAnswer: (choiceIndex: number) => void;
  onNext: () => void;
};

const QuestionCard = (props: QuestionCardProps) => {
  return (
    <>
        <p>Question {props.questionNumber}</p>
      <p>{props.question.text}</p>

      {props.question.choices.map((choice, index) => (
        <button
          key={choice}
          onClick={() => props.onAnswer(index)}
          disabled={props.selected !== null}
        >
          {choice}
        </button>
      ))}
      {props.selected !== null ? (
        <>
          <p>
            {props.selected === props.question.answerIndex ? "Juste" : "Faux"}
          </p>
          <button onClick={props.onNext}>Suivante</button>
        </>
      ) : null}
    </>
  );
};

export default QuestionCard;