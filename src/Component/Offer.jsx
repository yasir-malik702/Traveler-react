import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";

// images import
import star from "../assets/Group 4.png";
import satellite from "../assets/satellite-dish.png";
import plane from "../assets/plane.png";
import event from "../assets/image 25.png";
import power from "../assets/power-supply 1.png";

const Offer = () => {
  return (
    <>
      <section className="offer">
        <Container className="text-center">
          <h6>CATEGORY</h6>
          <h1 className="dis-4">We Offer Best Services</h1>

          {/* Star Image (Mobile only) */}
          <div className="star-img d-sm-none">
            <img src={star} alt="Decorative Star" />
          </div>

          <Row className="g-5 justify-content-center">
            {/* Card 1 */}
            <Col sm={6} md={6} lg={3}>
              <Card className="p-3  border-0 hover-card">
                <div className="top-img d-flex justify-content-center">
                  <img src={satellite} className="offer-img-1" alt="" />
                  <div className="color-div"></div>
                </div>
                <p className="plane-para">Calculated Weather</p>
                <p className="para-2">
                  Built Wicket longer <br />
                  admire do barton <br />
                  vanity itself do in it.
                </p>
              </Card>
            </Col>

            {/* Card 2 */}
            <Col sm={6} md={6} lg={3} className="position-relative">
              <Card className="p-3 plane-card border-0" style={{borderRadius:"30px"}}>
                <div className="top-img d-flex justify-content-center">
                  <img src={plane} className="offer-img-2" alt="" />
                  <div className="color-div-3 d-none"></div>
                </div>
                <p className="plane-para mt-2">Best Flights</p>
                <p className="para-2">
                  Engrossed listening. <br />
                  Park gate sell they <br />
                  west hard for the
                </p>
              </Card>

              {/* Decorative card (desktop only) */}
              <div className="brown-card d-none d-lg-block"></div>
            </Col>

            {/* Card 3 */}
            <Col sm={6} md={6} lg={3}>
              <Card className="p-3  border-0 hover-card">
                <div className="top-img d-flex justify-content-center">
                  <img src={event} className="offer-img-3" alt="" />
                  <div className="color-div-1"></div>
                </div>
                <p className="plane-para">Local Events</p>
                <p className="para-2">
                  Barton vanity itself do <br />
                  in it. Preferd to men it <br />
                  engrossed listening.
                </p>
              </Card>
            </Col>

            {/* Card 4 */}
            <Col sm={6} md={6} lg={3}>
              <Card className="p-3 border-0 hover-card">
                <div className="top-img d-flex justify-content-center">
                  <img src={power} className="offer-img-4" alt="" />
                  <div className="color-div-2"></div>
                </div>
                <p className="plane-para">Customization</p>
                <p className="para-2">
                  We deliver outsourced <br />
                  aviation services for <br />
                  military customers
                </p>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
};

export default Offer;
