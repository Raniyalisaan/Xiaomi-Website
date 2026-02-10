import { Card, Col, Container, Row } from "react-bootstrap";
import './ExclusiveOffer.css'
function ExclusiveOffer() {
  return (
    <div className=" py-5">

      <Container>


        <h2 className="text-center fw-bold mb-5">Exclusive Offers</h2>

        <Row className="g-4">


          <Col md={4}>
            <Card className="offer-card h-100 " >
              <div className="img-wrapper">
                <Card.Img variant="top" src="/offers/card-1.webp" />
              </div>

              <Card.Body className="text-center">
                <h5 className="fw-bold">Free Spotify Premium Standard</h5>
                <p className="text-muted">
                  Enjoy up to 4 Months of Ad-free Music </p>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="offer-card h-100">
              <div className="img-wrapper">
                <Card.Img variant="top" src="/offers/card-2.webp" />

              </div>
              <Card.Body className="text-center">
                <h5 className="fw-bold">Student Deals</h5>
                <p className="text-muted">
                  Unlock Xiaomi Deals for Students </p>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="offer-card h-100">
              <div className="img-wrapper">
                <Card.Img variant="top" src="/offers/card-3.webp" />
              </div>
              <Card.Body className="text-center">
                <h5 className="fw-bold">New User Zone</h5>
                <p className="text-muted">
                  Get the Xiaomi Store App
                </p>

              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  )
}
export default ExclusiveOffer;