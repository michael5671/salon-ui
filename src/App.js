import logo from './logo.svg';
import 'react-bootstrap'
import './App.css';
import Navbar from 'react-bootstrap/Navbar';
import Container from 'react-bootstrap/Container';


function App() {
  return (
    <Navbar id="nav" expand="lg" className="bg-body-tertiary">
      <Container>
        <Navbar.Brand>Brand link</Navbar.Brand>
      </Container>
    </Navbar>
  );
}

export default App;
