import Card from 'react-bootstrap/Card';
import { useNavigate } from 'react-router-dom';



const SkinCard = ({toto}) => {

   return <> 


    <Card style={{ width: '15rem', display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
      <Card.Body>
        <Card.Title>{toto.name}</Card.Title>
      </Card.Body>
    </Card>
    </>
}

 
export default SkinCard;