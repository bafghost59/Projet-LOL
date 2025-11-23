import { Container } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import "../Styles/ChampionDetail.css"

const RegionDescription = ({region}) => {
console.log()

    return <>

    <Container className='m-5'>
    <Card className="text-center p-5 gap-3">
    <Card.Header><img className="col-6" src={region.image}></img></Card.Header>
    <Card.Body>
    <Card.Title className='variant= dark'>{}</Card.Title>
<Card.Text>
    {region.description}
     </Card.Text>

    </Card.Body>
          <Card.Footer className="text-muted"><img src={region.icon}/></Card.Footer>
    </Card>

    </Container>
    </>;
}
 
export default RegionDescription;