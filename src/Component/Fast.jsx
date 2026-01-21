import React from "react";
import { Container, Row, Col, ProgressBar } from "react-bootstrap";

// images
import groupIcon from "../assets/Group.png";
import waterSport from "../assets/water-sport 1.png";
import taxi from "../assets/taxi 1.png";

import tripImg from "../assets/Rectangle 17.jpg";
import leaf from "../assets/leaf 1.png";
import map from "../assets/Group (2).png";
import send from "../assets/send 2.png";
import building from "../assets/building 1.png";
import heart from "../assets/Group (3).png";

import userImg from "../assets/image 32 (1).png";

const Fast = () => {
  return (
    <section className="fast">
      <Container>
        <Row>
          {/* LEFT CONTENT */}
          <Col md={12} lg={6}>
            <h6 className="gray">Easy and Fast</h6>
            <h1 className="dis-4">
              Book your next trip <br />
              in 3 easy steps
            </h1>

            {/* STEP 1 */}
            <div className="icon-with d-flex mt-3">
              <div className="icon-1">
                <img src={groupIcon} alt="" />
              </div>
              <div className="icon-text ms-3">
                <p className="gray m-0 choose">Choose Destination</p>
                <p className="gray mt-0 make">
                  Lorem ipsum dolor sit amet, consectetur <br />
                  adipiscing elit. Urna, tortor tempus.
                </p>
              </div>
            </div>

            {/* STEP 2 */}
            <div className="icon-with d-flex mt-3">
              <div className="icon-2">
                <img src={waterSport} alt="" />
              </div>
              <div className="icon-text ms-3">
                <p className="gray m-0 choose">Make Payment</p>
                <p className="gray mt-0 make">
                  Lorem ipsum dolor sit amet, consectetur <br />
                  adipiscing elit. Urna, tortor tempus.
                </p>
              </div>
            </div>

            {/* STEP 3 */}
            <div className="icon-with d-flex mt-3">
              <div className="icon-3">
                <img src={taxi} alt="" />
              </div>
              <div className="icon-text ms-3">
                <p className="gray m-0 choose">
                  Reach Airport on Selected Date
                </p>
                <p className="gray mt-0 make">
                  Lorem ipsum dolor sit amet, consectetur <br />
                  adipiscing elit. Urna, tortor tempus.
                </p>
              </div>
            </div>
          </Col>

          {/* RIGHT CARD */}
          <Col md={12} lg={6} className="blue-back position-relative">
            {/* MAIN CARD */}
            <div className="unkown-card">
              <div className="unkown-img">
                <img src={tripImg} alt="" className="img-fluid" />
              </div>

              <div className="unkown-text">
                <h5 className="mt-4">Trip To Greece</h5>
                <p className="gray">14-29 June | by Robbin joseph</p>

                <div className="d-flex">
                  <div className="unkown-icon ms-0">
                    <img src={leaf} alt="" />
                  </div>
                  <div className="unkown-icon">
                    <img src={map} alt="" />
                  </div>
                  <div className="unkown-icon">
                    <img src={send} alt="" />
                  </div>
                </div>
              </div>

              <div className="d-flex justify-content-between mt-4">
                <div className="build d-flex">
                  <img src={building} alt="" className="object-fit-contain" />
                  <p className="mt-3 ms-3 gray">24 people going</p>
                </div>
                <img src={heart} alt="" className="object-fit-contain" />
              </div>
            </div>

            {/* FLOATING CARD */}
            <div className="abs-card d-flex">
              <div className="f-img">
                <img src={userImg} alt="" />
              </div>

              <div className="abs-text ms-3">
                <h6 className="gray">Ongoing</h6>
                <h5 className="fw-bold">Trip to Rome</h5>

                <h6 className="mt-4">
                  <span className="purple-text">40%</span> Completed
                </h6>

                <ProgressBar
                  now={40}
                  style={{ height: "6px", width: "170px" }}
                  variant="custom"
                />
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Fast;
