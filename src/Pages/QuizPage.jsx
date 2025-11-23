import { useEffect, useState } from "react";
import LolServices from "../Components/Services/LolServices";
import { useParams } from "react-router-dom";
import QuizCard from "../Components/QuizCard";

const QuizPage = () => {
   
    const { id } = useParams();
    const [question, setQuestion] = useState([]);
    const [liste, setListe] = useState([]);
    const [answers, setAnswers] = useState([]);
    const [score, setScore] = useState(0);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

    const fetchGetQuestionAndAnswers = async () => {
        
        try {
        const response = await LolServices.getQuiz()
        setAnswers(response.answers)
        setListe(response.questions);

        } catch (error) {
            console.error ("error", error)
        }
    }

    const goToNextQuestion = () => {
        setCurrentQuestionIndex(currentQuestionIndex => {
  if (currentQuestionIndex >= 9) {
    resetQuiz();
    return 0;
  }
  return currentQuestionIndex + 1;
});

    };
  
    const resetQuiz = () => {
    setScore(0);
    setCurrentQuestionIndex(0);

  };

 

    useEffect (() => {
fetchGetQuestionAndAnswers();
goToNextQuestion();
resetQuiz();

    }, [])

    return <>
<div className="d-flex justify-content-center align-items-center mt-5">  
<div className="d-flex flex-column col-7 gap-3 justify-content-center">

    
{liste.length > 0 && currentQuestionIndex < liste.length ? (
  <QuizCard
    question={liste[currentQuestionIndex]}
    setCurrentQuestionIndex={setCurrentQuestionIndex}
    answers={answers}
    score={score} setScore={setScore}
    onNextQuestion={goToNextQuestion} resetQuiz={resetQuiz} />
) : (
  <div>Quiz terminé !</div>
)}

            </div>
</div>  
    </>;
}
 
export default QuizPage;