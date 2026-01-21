import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { FaLocationArrow } from "react-icons/fa";

// images import
import img1 from "../assets/img-1.jpg";
import img2 from "../assets/img-2.jpg";
import img3 from "../assets/img-3.jpg";
import decor from "../assets/Decore (1).png";

const TopDestinations = () => {
  return (
    <section className="top">
      <Container>
        <h6 className="gray text-center">Top Selling</h6>
        <h1 className="dis-4 display-5 text-center">
          Top Destinations
        </h1>

        <Row className="mt-4">
          {/* Card 1 */}
          <Col md={4}>
            <Card className="top-card">
              <div className="des-img">
                <Card.Img src={img1} className="img-fluid" />
              </div>

              <Card.Body className="text-div">
                <div className="name-card d-flex justify-content-between">
                  <p className="name">Rome, Italy</p>
                  <p>$5,42k</p>
                </div>

                <div className="day d-flex align-items-center">
                  <FaLocationArrow className="text-dark mt-1" />
                  <p className="ms-2 mb-0">10 Days Trip</p>
                </div>
              </Card.Body>
            </Card>
          </Col>

          {/* Card 2 */}
          <Col md={4}>
            <Card className="top-card">
              <div className="des-img">
                <Card.Img src={img2} className="img-fluid" />
              </div>

              <Card.Body className="text-div">
                <div className="name-card d-flex justify-content-between">
                  <p className="name">London, UK</p>
                  <p>$5,42k</p>
                </div>

                <div className="day d-flex align-items-center">
                  <FaLocationArrow className="text-dark mt-1" />
                  <p className="ms-2 mb-0">23 Days Trip</p>
                </div>
              </Card.Body>
            </Card>
          </Col>

          {/* Card 3 */}
          <Col md={4}>
            <Card className="top-card">
              <div className="des-img">
                <Card.Img src={img3} className="img-fluid" />
              </div>

              <Card.Body className="text-div">
                <div className="name-card d-flex justify-content-between">
                  <p className="name">Full Europe</p>
                  <p>$5,42k</p>
                </div>

                <div className="day d-flex align-items-center">
                  <FaLocationArrow className="text-dark mt-1" />
                  <p className="ms-2 mb-0">28 Days Trip</p>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Decorative image (mobile only) */}
        <div className="line-img d-sm-none text-center mt-4">
          <img src={decor} alt="decor" />
        </div>
      </Container>
    </section>
  );
};

export default TopDestinations;
