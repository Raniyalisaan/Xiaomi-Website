import { Col, Container, Row } from "react-bootstrap"
import './Explore.css'
function Explore() {
  return (
    <div className="py-5">

      <Container>

        <h2 className="text-center fw-bold mb-5">Explore Xiaomi</h2>

        <Row className="g-4">

          <Col md={4}>
            <div className="offer-card">
              <div className="img-wrapper">
                <img src="/explore/card-1.webp" alt="reward" />
              </div>
              <div className="offer-card-body text-center">
                <h5>Xiaomi Rewards Club</h5>
              </div>
            </div>
          </Col>

          <Col md={4}>
            <div className="offer-card">
              <div className="img-wrapper">
                <img src="/explore/card-2.webp" alt="leica" />
              </div>
              <div className="offer-card-body text-center">
                <h5>Xiaomi x Leica</h5>
              </div>
            </div>
          </Col>

          <Col md={4}>
            <div className="offer-card">
              <div className="img-wrapper">
                <img src="/explore/card-3.webp" alt="india" />
              </div>
              <div className="offer-card-body text-center">
                <h5>Xiaomi India : 10 Years Of</h5>
              </div>
            </div>
          </Col>

        </Row>

      </Container>

    </div>
  )
} export default Explore