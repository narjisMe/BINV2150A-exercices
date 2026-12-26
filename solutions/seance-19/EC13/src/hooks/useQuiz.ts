import { useState } from "react"
import { questions } from "../data/questions";

export const useQuiz = ()=>{
    const [currentIndex, setCurrentIndex] = useState(0);
    const [selected, setSelected] = useState<number | null>(null);
    const question = questions[currentIndex];
    const [score, setScore] = useState(0);
    const isFinished = currentIndex >= questions.length;
    const questionNumber = currentIndex + 1

    const restart = ()=> {
        setCurrentIndex(0);
        setSelected(null);
        setScore(0);
    }


    const next = () => {
        setCurrentIndex(currentIndex+1);
        setSelected(null);
    }

    const answer = (choiceIndex : number)=>{
        setSelected(choiceIndex);

        if(choiceIndex === question.answerIndex){
            setScore(score+1);
        }
        
    }

    return { question, next, answer, selected, score , restart, isFinished, questionNumber};
}