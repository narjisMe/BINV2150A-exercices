import { useEffect, useState } from "react";

const loadBestScore = (): number => {
    try {
      const stored = localStorage.getItem("bestScore");
      if (stored === null) return 0;
      const parsed: unknown = JSON.parse(stored);
      if (typeof parsed === "number") return parsed;
      return 0;
    } catch {
      return 0;
    }
  };

export const useBestScore = ()=> {

    const [bestScore, setBestscore] = useState(()=> loadBestScore());

    useEffect(()=>{
        localStorage.setItem("bestScore", JSON.stringify(bestScore));
    }, [bestScore]);

    const stored = localStorage.getItem("bestScore");

    const saveScore = (newScore: number) => {
       if(newScore > JSON.parse(stored)){
        setBestscore(newScore);
       }

    };

    return {bestScore, saveScore};

}