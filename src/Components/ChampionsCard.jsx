
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { useNavigate } from 'react-router-dom';


const ChampionsCard = ({champions}) => {
    const navigate = useNavigate();

    
    return <>
        <Card className="text-center" variant="dark" onClick={() => {navigate('/champion/' + champions.name)}} >
      <Card.Header className='title'>{champions.id}</Card.Header>
      <Card.Body>
        <Card.Title className='title'>{champions.title}</Card.Title>
        <Card.Text>
        <img src={"https://ddragon.leagueoflegends.com/cdn/15.21.1/img/champion/" + champions.image.full}/>
        </Card.Text>
        <Button variant="primary" onClick={() => {navigate('/champion/' + champions.name)}}>Voir Plus</Button>
      </Card.Body>
      <Card.Footer className="title">{champions.tags}</Card.Footer>
    </Card>
    
    </>;
}
 
export default ChampionsCard;