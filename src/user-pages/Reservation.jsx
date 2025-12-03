import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";


import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Button from "react-bootstrap/Button";

const Reservation = () => {
  return (
    <div>
      <Header />

      <div className="py-5 bg-light mt-5">
        <Container>
          <Row className="g-4">
            
            <Col md={6}>
              <div
                className="rounded-4 overflow-hidden shadow"
                style={{ height: "100%" }}
              >
                <img
                  src="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
                  alt="Restaurant"
                  className="w-100 h-100 object-cover"
                  style={{ minHeight: "450px" }}
                />
              </div>
            </Col>

            
            <Col md={6} className="d-flex">
              <div className="p-4 p-md-5 bg-white rounded-4 shadow w-100 d-flex flex-column justify-content-center">
                <h2 className="text-center fw-bold mb-3">Reserve Your Table</h2>
                <p className="text-center text-muted mb-4">
                  Book your table in advance for a seamless dining experience.
                </p>

                <form className="d-flex flex-column gap-3">
                  <div>
                    <label className="form-label fw-semibold">Full Name</label>
                    <input
                      type="text"
                      className="form-control py-2"
                      placeholder="Enter your name"
                    />
                  </div>

                  <div>
                    <label className="form-label fw-semibold">
                      Phone Number
                    </label>
                    <input
                      type="text"
                      className="form-control py-2"
                      placeholder="Enter your phone number"
                    />
                  </div>

                  <Row className="g-3">
                    <Col md={6}>
                      <label className="form-label fw-semibold">Date</label>
                      <input type="date" className="form-control py-2" />
                    </Col>

                    <Col md={6}>
                      <label className="form-label fw-semibold">Time</label>
                      <input type="time" className="form-control py-2" />
                    </Col>
                  </Row>

                  <div>
                    <label className="form-label fw-semibold">
                      No. of Guests
                    </label>
                    <select className="form-select py-2">
                      <option value="">Select guests</option>
                      <option value="1">1 Person</option>
                      <option value="2">2 People</option>
                      <option value="3">3 People</option>
                      <option value="4">4 People</option>
                      <option value="5">5 People</option>
                      <option value="6">6+ People</option>
                    </select>
                  </div>

                  <Button
                    className="w-100 py-2 text-white fw-semibold"
                    style={{ backgroundColor: "#28a745", border: "none" }}
                  >
                    Book Table
                  </Button>
                </form>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      <Footer />
    </div>
  );
};

export default Reservation;
