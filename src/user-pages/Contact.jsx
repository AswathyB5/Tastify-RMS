import React from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Button from "react-bootstrap/Button";
import Header from "../components/Header"; 

const Contact = () => {
  return (
    <div>
      <Header />
      <div
        style={{
          backgroundImage:
            "url('https://media.cntraveler.com/photos/66668a4b352fb7400e650b24/16:9/w_2560,c_limit/Belly%20of%20the%20beast%20menu%20August%202023%20-%20Claire%20Gunn%20Photo.jpg?mbid=social_retweet')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          minHeight: "100vh",
          paddingTop: "80px", 
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          className="text-center"
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.7)",
            backdropFilter: "blur(8px)",
            borderRadius: "15px",
            padding: "40px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
            width: "250%",
            maxWidth: "1000px",
          }}
        >
          <Container className="py-2">
            <h2 className="text-center fw-bold mb-3">Contact Us</h2>
            <p
              className="text-center ]text-dark mb-4 mx-auto"
              style={{ maxWidth: "600px" }}
            >
              Have questions or need help? We would love to hear from you. Reach
              out anytime!
            </p>

            <Row className="g-4 justify-content-center">
              <Col md={6}>
                <div
                  className="p-4 rounded shadow-lg"
                  style={{
                    background: "rgba(255, 255, 255, 0.9)",
                    backdropFilter: "blur(6px)",
                    border: "1px solid rgba(255,255,255,0.6)",
                  }}
                >
                  <h4 className="fw-semibold mb-3">Send Us a Message</h4>
                  <label className="fw-medium">Your Name</label>
                  <input
                    type="text"
                    className="form-control mb-3 py-2"
                    placeholder="Enter your name"
                  />

                  <label className="fw-medium">Email Address</label>
                  <input
                    type="email"
                    className="form-control mb-3 py-2"
                    placeholder="Enter your email"
                  />

                  <label className="fw-medium">Subject</label>
                  <input
                    type="text"
                    className="form-control mb-3 py-2"
                    placeholder="Enter subject"
                  />

                  <label className="fw-medium">Message</label>
                  <textarea
                    rows="4"
                    className="form-control mb-3 py-2"
                    placeholder="Write your message..."
                  ></textarea>

                  <Button
                    className="w-100 py-2 text-white fw-semibold border-0"
                    style={{ backgroundColor: "#16a34a" }}
                  >
                    Send Message
                  </Button>
                </div>
              </Col>

              <Col md={6}>
                <div
                  className="p-4 rounded shadow-lg h-100"
                  style={{
                    background: "rgba(255, 255, 255, 0.9)",
                    backdropFilter: "blur(6px)",
                    border: "1px solid rgba(255,255,255,0.6)",
                  }}
                >
                  <h4 className="fw-semibold mb-3">Contact Information</h4>
                  <p>
                    <strong>📍 Address:</strong>
                    <br />
                    Trivandrum, Kerala 695581
                  </p>
                  <p>
                    <strong>📞 Phone:</strong>
                    <br />
                    +91 98765 43210
                  </p>
                  <p>
                    <strong>✉️ Email:</strong>
                    <br />
                    support@Tastify.com
                  </p>
                  <p>
                    <strong>🕒 Working Hours:</strong>
                    <br />
                    Mon - Sun: 10:00 AM - 11:00 PM
                  </p>

                  <div className="mt-4">
                    <h5 className="fw-semibold mb-2">Follow Us</h5>
                    <p>Instagram | Facebook | Twitter</p>
                  </div>
                </div>
              </Col>
            </Row>
          </Container>
        </div>
      </div>
    </div>
  );
};

export default Contact;
