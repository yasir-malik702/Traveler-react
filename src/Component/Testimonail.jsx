import React, { useState } from "react";
import { Container, Row, Col, Carousel, Button } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

// Images
import mikeImg from "../assets/Image.png";
import chrisImg from "../assets/business-concept-smiling-thoughtful-handsome-man-standing-white-isolated-background-touching-his-chin-with-hand.jpg";

const Testimonial = () => {
  const [activeCard, setActiveCard] = useState(0);

  const cards = [
    {
      text: `“On the Windows talking painted pasture yet its
        express parties use. Sure last upon he same as knew next. Of believed or diverted no.”`,
      name: "Mike Taylor",
      location: "Lahore, Pakistan",
      img: mikeImg,
    },
    {
      text: `“Never regret anything that made you smile. Travel is the only thing you buy that
        makes you richer.”`,
      name: "Chris Evans",
      location: "Karachi, Pakistan",
      img: chrisImg,
    },
  ];

  const prevCard = () => {
    setActiveCard((prev) => (prev === 0 ? cards.length - 1 : prev - 1));
  };

  const nextCard = () => {
    setActiveCard((prev) => (prev === cards.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="test">
      <Container>
        <Row>
          {/* Carousel Section */}
          <Col md={6} className="mb-5">
            <Carousel interval={3000} indicators={true}>
              <Carousel.Item>
                <h6 className="text-muted">Easy and Fast</h6>
                <h1 className="dis-4">What people say<br />about Us.</h1>
              </Carousel.Item>
              <Carousel.Item>
                <h6 className="text-muted">Adventure Awaits</h6>
                <h1 className="dis-4">Plan your dream vacation <br />in world</h1>
              </Carousel.Item>
              <Carousel.Item>
                <h6 className="text-muted">Travel Smart</h6>
                <h1 className="dis-4">Save money and travel<br />with comfort</h1>
              </Carousel.Item>
            </Carousel>
          </Col>

          {/* Cards Section */}
          <Col md={6} className="mt-sm-5 position-relative men-top">
            {cards.map((card, index) => (
              <div
                key={index}
                className={`men-card ${activeCard === index ? "active" : "men-card-2"}`}
              >
                <p className="gray">{card.text}</p>
                <h5 className="gray mt-5">{card.name}</h5>
                <p className="gray">{card.location}</p>
                <div className="men-img">
                  <img src={card.img} alt={card.name} />
                </div>
              </div>
            ))}

            {/* Switch Buttons */}
            <div className="switch-buttons d-flex justify-content-center flex-md-column" >
              <Button variant="light" onClick={prevCard} className="mb-2">
                <i className="fa-solid fa-angle-up"></i>
              </Button>
              <Button variant="light" onClick={nextCard}>
                <i className="fa-solid fa-angle-down"></i>
              </Button>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Testimonial;
