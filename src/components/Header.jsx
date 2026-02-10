import { Container, Image, Nav, Navbar, NavDropdown } from "react-bootstrap";
import './Header.css'
import { Link } from "react-router-dom";
function Header(){
  return(
 <Navbar expand="lg" className="header-bg">
      <Container fluid>
        <Navbar.Brand as = {Link} to="/">
          <Image src="/logo.png" alt="logo" className="logo"/>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto align-items-center gap-3">
            <Nav.Link as = {Link}to ="/">Store</Nav.Link>
            <Nav.Link href="/phone">Phone</Nav.Link>
              <Nav.Link as = {Link}to="/tablets">Tablets</Nav.Link>
            <Nav.Link as = {Link}to="/tv">TV & Smart Home</Nav.Link>
            <Nav.Link as = {Link}to="/watch">Smart Watch & audio</Nav.Link>
          </Nav>

          <Nav className="ms-auto align-items-center gap-3">
            <Nav.Link as = {Link}to="/discover">Discover</Nav.Link>
            <Nav.Link as = {Link}to="/support">Support</Nav.Link>
            
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}
export default Header;