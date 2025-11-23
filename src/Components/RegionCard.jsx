import { Container } from 'react-bootstrap';
import Card from 'react-bootstrap/Card';
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';
import { useNavigate } from 'react-router-dom';


const RegionCard = ({entries}) => {
  const navigate = useNavigate();

    return <> 
   
    <Col xs={1} md={6} className="g- w-100">
          <Card onClick={() => {navigate('/region/' + entries[0])}}> 
            <Card.Img variant="top" src={entries[1].image} />
            <Card.Body>
              <Card.Title className='title d-flex justify-content-center'>{entries[0]}</Card.Title>
              <Card.Text>

              </Card.Text>
            </Card.Body>
          </Card>
    </Col>
    </>;
}
 
export default RegionCard;