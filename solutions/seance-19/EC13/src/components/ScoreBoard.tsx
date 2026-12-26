
type ScoreBoardProps = {
    score : number;
    onRestart: ()=> void;
    bestScore : number;
};


const ScoreBoard = (props: ScoreBoardProps)=> {

    return (
        <>
            <p>Your Best Score {props.bestScore}</p>
          <p>{props.score}/5</p>
          <button onClick={props.onRestart}>recommencer</button>
        </>
      );

}

export default ScoreBoard;