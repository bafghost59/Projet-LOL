import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { useNavigate } from 'react-router-dom';



function NavScrollExample () {
  const navigate = useNavigate();


return (
    <Navbar expand="lg" className="navbar">
      <Container fluid className='light'>
        <Navbar.Brand onClick={() => {navigate('/')}}>LoL</Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="d-flex justify-content-center col-11"
            navbarScroll
          >
            <Nav.Link onClick={() => {navigate('/champions')}}>Champions</Nav.Link>
            <Nav.Link onClick={() => {navigate('/regions')}}>Régions</Nav.Link>
              <Nav.Link onClick={() => {navigate('/quiz')}}>Quiz</Nav.Link>




          </Nav>
         
        </Navbar.Collapse>
      </Container>
    </Navbar>
);
}

 
export default NavScrollExample;