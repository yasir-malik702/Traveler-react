import React from "react";
import {
  Navbar,
  Nav,
  Container,
  Row,
  Col,
  Button,
} from "react-bootstrap";

// images import
import logo from "../assets/Logo.png";
import traveller from "../assets/Traveller 1.png";
import plane from "../assets/plane.png";

const Header = () => {
  return (
    <>
      <header>
        {/* ===== NAVBAR ===== */}
        <Navbar expand="lg">
          <Container>
            <Navbar.Brand href="#">
              <img src={logo} alt="Logo" height="40" />
            </Navbar.Brand>

            <Navbar.Toggle aria-controls="navbarNav" />
            <Navbar.Collapse id="navbarNav">
              <Nav className="ms-auto align-items-center">
                <Nav.Link className="nav-item" href="#">Destination</Nav.Link>
                <Nav.Link className="nav-item" href="#">Hostels</Nav.Link>
                <Nav.Link className="nav-item" href="#">Flights</Nav.Link>
                <Nav.Link className="nav-item" href="#">Booking</Nav.Link>
                <Nav.Link  href="#" className="me-4 nav-item">
                  Login
                </Nav.Link>

                <Button variant="outline-dark" className="me-3 rounded-2">
                  Sign Up
                </Button>

                <Nav.Link href="#">
                  Eng <i className="fa-solid fa-angle-down"></i>
                </Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        {/* ===== HERO SECTION ===== */}
        <Container>
          <Row className="align-items-center">
            {/* LEFT */}
            <Col md={6} sm={12}>
              <div className="trave-text">
                <h6 className="dis">
                  Best Destinations around the world
                </h6>

                <h1 className="dis-2">
                  Travel, enjoy <br className="d-md-block d-none" />
                  and live a new <br className="d-md-block d-none" />
                  and full life
                </h1>

                <p className="dis-3">
                  Built Wicket longer admire do barton vanity itself do in it.
                  <br className="d-md-block d-none" />
                  Preferred to sportsmen it engrossed listening.
                  <br className="d-md-block d-none" />
                  Park gate sell they west hard for the.
                </p>
              </div>

              <div className="bot d-flex align-items-center mt-5 position-relative">
                <Button className="bot-1">Find out more</Button>

                <div className="play-icon ms-4">
                  <i className="fa-solid fa-play text-white"></i>
                </div>

                <p className="ms-3 mt-3">Play Demo</p>
              </div>
            </Col>

            {/* RIGHT */}
            <Col md={6} sm={12} className="position-relative Aro-card">
              <div className="first-img mt-4">
                <img src={traveller} alt="Traveller" className="img-fluid" />
              </div>

              <div className="Aro">
                <img src={plane} alt="Plane" />
              </div>
            </Col>
          </Row>
        </Container>
      </header>
    </>
  );
};

export default Header;
