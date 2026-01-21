import React from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

// Images
import starImg from "../assets/Group 4.png";

const Sub = () => {
  return (
    <section className="sub py-5">
      <Container>
        <Row className="justify-content-center">
          <Col md={10} lg={8} className="text-center subscribe position-relative">
            <h4 className="sub-h mb-4">
              Subscribe to get information, latest news and other<br className="d-md-block d-none" /> 
              interesting offers about Jadoo
            </h4>

            {/* Email Input */}
            <div className="d-flex justify-content-center align-items-center email mb-3">
              <div className="icon-email position-relative me-2">
                <Form.Control
                  type="email"
                  placeholder="Enter Email"
                  className="py-2 pe-5"
                />
                <i className="fa-solid fa-envelope position-absolute" 
                   style={{ top: "50%", right: "10px", transform: "translateY(-50%)" }}></i>
              </div>
              <Button className="email-btn px-4">Subscribe</Button>
            </div>

            {/* Paper Icon */}
            <div className="paper position-absolute" style={{ top: "-20px", right: "10px" }}>
              <i className="fa-regular fa-paper-plane" style={{ color: "#ffffff", fontSize: "1.5rem" }}></i>
            </div>

            {/* Star Image for small screens */}
            <div className="star-img-2 d-sm-none mt-3">
              <img src={starImg} alt="Stars" className="img-fluid" />
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Sub;
