import { Col, Container, Row } from "react-bootstrap";
import './Footer.css'
function Footer(){
  return(
     <footer className="bg-dark footer">
      <Container fluid>
        <Row>

          {/* Support */}
          <Col md={3}>
            <h5 className="text-light">SUPPORT</h5>
            <ul>
              <li>Online Help</li>
              <li>Customer Service</li>
              <li>Shipping FAQ</li>
              <li>Warranty</li>
              <li>Xiomi Exchange</li>
              <li>User Guide</li>
              <li>Laptop Drivers</li>
              <li>Mi Screen Protect</li>
              <li>Mi Extend Warranty</li>
              <li>Mi Complete Protect</li>
              <li>Certification</li>
              <li> Service Center</li>
              <li>Xiomi Easy Finance</li>
            </ul>
          </Col>

          
          <Col md={3}>
            <h5 className="text-light">SHOP & LEARN</h5>
            <ul>
              <li>Xaomi Phones</li>
              <li>Redmi Phones</li>
              <li>Tv's</li>
              <li>Laptops and Tablets</li>
              <li>Audio</li>
              <li>Lifestyle</li>
              <li>Smart Home</li>
            </ul>
          </Col>

          <Col md={3}>
            <h5 className="text-light">RETAIL STORE</h5>
            <ul>
              <li>Mi Home</li>
              <li>Mi Authorized Store</li>
              <li>Mi Store Franchise</li>
            </ul>
          </Col>


          <Col md={3}>
            <h5 className="text-light">ABOUT US</h5>
            <ul>
              <li>Xiaomi</li>
              <li>Privacy Policy</li>
              <li>User Agreement</li>
              <li>Integrity & Compliance</li>
              <li>CSR and Disclosures</li>
              <li>E-Waste Management</li>
              <li>In The Press</li>
              <li>Trust Center</li>
              <li>Culture</li>
              <li>Smartphone Quality</li>
              <li>TV Quality</li>
              <li>Service Quality</li>
              <li>Xiaomi HyperOS</li>

            </ul>
          </Col>
         
          <Col md={3}>
            <h5 className="text-light">CUSTOMER SERVICE</h5>
            <p>1800 103 6286</p>
            <input
              type="email"
              placeholder="Enter email address"
              className="footer-input"
            />
          </Col>

        </Row>

        <hr />

        <div className="  footer-bottom ">
          Copyright &copy; 2026 Xiaomi. All Rights Reserved
        </div>
      </Container>
    </footer>
  )
}
export default Footer;