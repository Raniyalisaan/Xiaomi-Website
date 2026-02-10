import { Col, Container, Row } from "react-bootstrap";
import HomeCarousel from "../components/HomeCarousel";
import FeaturedProducts from "../components/FeaturedProducts";
import ExclusiveOffer from "../components/ExclusiveOffer";
import Explore from "../components/Explore";

function Home(){
  return(
    <>
      <HomeCarousel/>
    <Container>
      <FeaturedProducts/>
      <ExclusiveOffer/>
      <Explore/>

      <Row>
        <Col>
        </Col>
      </Row>
    </Container>
    </>
  )
}
export default Home;