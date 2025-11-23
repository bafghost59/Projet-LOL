import { Form } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import LolServices from './Services/LolServices';
import { useEffect, useState } from 'react';





const QuizCard = ({question, onNextQuestion, resetQuiz, score, setScore, answers}) => {
const [selectedAnswer, setSelectedAnswer] = useState(null);

function FetchAnswerUser(e){

  setSelectedAnswer(e.target.value)
}

const goodAnswer = (answers, question, selectedAnswer) => {
  const foundAnswer = answers.find(answer => answer.id === question.id);
  return foundAnswer && foundAnswer.answer === selectedAnswer;
  
};
  const HandleSubmit = async (e) => {
  e.preventDefault();
  try {
    
    const isGood = goodAnswer(answers, question, selectedAnswer);
   if (isGood) { 
    if (question.id === 10) {
    alert("Bravo, vous avez répondu correctement à toutes les questions !" );
    resetQuiz();
  
    setSelectedAnswer(null)
  } else {
    alert('Bonne réponse - + 5 points !');
    onNextQuestion();
    setScore(prevScore => Math.min(prevScore + 5, 50));
    setSelectedAnswer(null)
  }

    } else {
    alert('Mauvaise réponse');
    setSelectedAnswer(null)
    }
    
  } catch (error) {
   console.error("Erreur dans la validation :", error);
  }
}


  return (
    <Card className="text-center">
      <Card.Header>Testez vos connaissances !</Card.Header>
      <Card.Body>
        <Card.Title>Question {question.id}</Card.Title>
        <Card.Text> {question.question}
            </Card.Text>
            
            <Form onSubmit={HandleSubmit}>
        {question.choices.map((choice, index) => (
        <Form.Check className='d-flex flex-row '
          key={index}
          type="radio"              
          name={`question-${question.id}`}  
          id={`choice-${question.id}-${index}`}
          checked={selectedAnswer === choice}
          label={choice} value={choice} onChange={FetchAnswerUser}

        />
        
      ))}
        <Button variant="primary" type='submit'>Valider</Button>
          </Form>
      </Card.Body>
      <Card.Footer className="text-muted">Score {score}</Card.Footer>
    </Card>
  );
}

export default QuizCard;


