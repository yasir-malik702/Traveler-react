import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import "@fortawesome/fontawesome-free/css/all.min.css";
import play from "../assets/Play Store.png"
import google from "../assets/Google Play.png"


const Footer = () => {
  return (
    <footer className="bg-light pt-5 pb-3">
      <Container>
        <Row>
          <Col md={3}>
            <p className="jado">Jadoo.</p>
            <p className="gray mt-3 jago">
              Book your trip in minute, get full
              <br />
              Control for much longer.
            </p>
          </Col>

          <Col md={2}>
            <h6>Company</h6>
            <ul className="list-unstyled">
              <li><a href="">About</a></li>
              <li><a href="">Careers</a></li>
              <li><a href="">Mobile</a></li>
            </ul>
          </Col>

          <Col md={2}>
            <h6>About</h6>
            <ul className="list-unstyled">
              <li><a href="">Help/FAQ</a></li>
              <li><a href="">Press</a></li>
              <li><a href="">Affiliates</a></li>
            </ul>
          </Col>

          <Col md={2}>
            <h6>More</h6>
            <ul className="list-unstyled">
              <li><a href="">Airline fees</a></li>
              <li><a href="">Airline</a></li>
              <li><a href="">Low fare tips</a></li>
            </ul>
          </Col>

          <Col md={3}>
            <div className="d-flex footer-icon">
              <div className="f-icon me-3">
                <i className="fab fa-facebook-f"></i>
              </div>
              <div className="i-icon me-3">
                <i className="fab fa-instagram"></i>
              </div>
              <div className="f-icon">
                <i className="fab fa-twitter"></i>
              </div>
            </div>

            <h6 className="gray mt-3 mb-2" style={{ fontSize: "20px", fontWeight: 400 }}>
              Discover our app
            </h6>

            <div className="foot-img d-flex gap-2">
              <img src={play} alt="Google Play" />
              <img src={google} alt="Play Store" />
            </div>
          </Col>
        </Row>

        <Row className="mt-4">
          <Col className="text-center gray">
            <p>All rights reserved @jadoo.co</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
