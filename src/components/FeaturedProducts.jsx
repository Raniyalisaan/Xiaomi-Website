import { Button, Col, Container, Image, Nav, Row } from "react-bootstrap"
import './FeaturedProducts.css'
function FeaturedProducts(){
  return(
 <Container className=" py-5">

      <h2 className="text-center mb-4 fw-bold">Featured Products</h2>

      <Nav
        variant="underline"
        className="justify-content-center mb-4 gap-4 fw-semibold"
      >
        <Nav.Item>
          <Nav.Link>Event</Nav.Link>
        </Nav.Item>
        <Nav.Item>
          <Nav.Link>Phones</Nav.Link>
        </Nav.Item>
        <Nav.Item>
          <Nav.Link >Smart TVs</Nav.Link>
        </Nav.Item>
        <Nav.Item>
          <Nav.Link>Tablets</Nav.Link>
        </Nav.Item>
        <Nav.Item>
          <Nav.Link >Lifestyle</Nav.Link>
        </Nav.Item>
      </Nav>

     
      <div className="banner-box p-4">

        <Row className="align-items-center">

    
          <Col md={7}>
            <Image fluid rounded
              src="/banner.webp"  
        
            />
          </Col>
          
          <Col md={5} className="text-center  mt-4 ">
            <h3 className="fw-bold ">Valentine’s Deals Live!</h3>
            <p className="text-muted">Limited Period Offers</p>

            <Button variant="dark" className="px-4">
              Shop Now
            </Button>
          </Col>

        </Row>

      </div>

    </Container>
  )
}
export default FeaturedProducts