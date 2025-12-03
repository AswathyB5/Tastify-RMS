import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import "./Checkout.css";

const Checkout = () => {
  const dish = {
    name: "Margherita Pizza",
    price: 12.99,
    image: "https://images.unsplash.com/photo-1601924572080-74f98f0c6c2f",
    isVeg: true,
  };
  const quantity = 2;
  const selectedSize = "regular";
  const addOns = { extraCheese: true, garlicBread: false };
  const subtotal = 25.98;
  const deliveryFee = 2.99;
  const tax = 2.08;
  const grandTotal = 30.99;

  return (
    <>
      <Header />
      <div className="checkout-section">
        <Container>
          {/* Breadcrumbs */}
          <div className="breadcrumbs">
            <span className="breadcrumb-link">Home</span>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-link">Menu</span>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-link">{dish.name}</span>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">Checkout</span>
          </div>

          <h1 className="checkout-title">Checkout</h1>

          <Row className="mt-4">
            {/* Left Column */}
            <Col lg={7} className="mb-4">
              <div className="checkout-card">
                <h2 className="card-title">Delivery Information</h2>

                <Row>
                  <Col md={12} className="mb-3">
                    <Form.Group>
                      <Form.Label>Full Name *</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="Enter your full name"
                      />
                    </Form.Group>
                  </Col>

                  <Col md={6} className="mb-3">
                    <Form.Group>
                      <Form.Label>Email *</Form.Label>
                      <Form.Control
                        type="email"
                        placeholder="your.email@example.com"
                      />
                    </Form.Group>
                  </Col>

                  <Col md={6} className="mb-3">
                    <Form.Group>
                      <Form.Label>Phone Number *</Form.Label>
                      <Form.Control type="tel" placeholder="+91 9999999999" />
                    </Form.Group>
                  </Col>

                  <Col md={12} className="mb-3">
                    <Form.Group>
                      <Form.Label>Delivery Address *</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="Street address, apartment, suite, etc."
                      />
                    </Form.Group>
                  </Col>

                  <Col md={6} className="mb-3">
                    <Form.Group>
                      <Form.Label>City *</Form.Label>
                      <Form.Control type="text" placeholder="City" />
                    </Form.Group>
                  </Col>

                  <Col md={6} className="mb-3">
                    <Form.Group>
                      <Form.Label>ZIP Code *</Form.Label>
                      <Form.Control type="text" placeholder="12345" />
                    </Form.Group>
                  </Col>
                </Row>
              </div>

              {/* Payment Method */}
              <div className="checkout-card">
                <h2 className="card-title">Payment Method</h2>

                <div className="payment-options">
                  <div className="payment-option active">
                    <input type="radio" name="payment" checked />
                    <span>Credit/Debit Card</span>
                  </div>
                  <div className="payment-option">
                    <input type="radio" name="payment" />
                    <span>UPI</span>
                  </div>
                  <div className="payment-option">
                    <input type="radio" name="payment" />
                    <span>Cash on Delivery</span>
                  </div>
                </div>

                <div className="payment-form">
                  <Row>
                    <Col md={12} className="mb-3">
                      <Form.Group>
                        <Form.Label>Card Number *</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="1234 5678 9012 3456"
                        />
                      </Form.Group>
                    </Col>

                    <Col md={12} className="mb-3">
                      <Form.Group>
                        <Form.Label>Cardholder Name *</Form.Label>
                        <Form.Control type="text" placeholder="Name on card" />
                      </Form.Group>
                    </Col>

                    <Col md={6} className="mb-3">
                      <Form.Group>
                        <Form.Label>Expiry Date *</Form.Label>
                        <Form.Control type="text" placeholder="MM/YY" />
                      </Form.Group>
                    </Col>

                    <Col md={6} className="mb-3">
                      <Form.Group>
                        <Form.Label>CVV *</Form.Label>
                        <Form.Control type="text" placeholder="123" />
                      </Form.Group>
                    </Col>
                  </Row>
                </div>

                <Button className="place-order-btn">
                  Place Order – ₹{grandTotal}
                </Button>
              </div>
            </Col>

            {/* Right Column */}
            <Col lg={5}>
              <div className="order-summary-card">
                <h2 className="card-title">Order Summary</h2>

                <div className="order-item">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="order-item-image"
                  />
                  <div className="order-item-details">
                    <h3>{dish.name}</h3>

                    <div className="order-item-specs">
                      <span className="spec-badge">Qty: {quantity}</span>
                      <span className="spec-badge">
                        Size: {selectedSize === "regular" ? "Regular" : "Large"}
                      </span>
                      {!dish.isVeg && (
                        <span className="spec-badge non-veg">Non-Veg</span>
                      )}
                    </div>

                    {(addOns.extraCheese || addOns.garlicBread) && (
                      <div className="order-addons">
                        <strong>Add-ons:</strong>
                        {addOns.extraCheese && (
                          <span>Extra Cheese (+₹1.50)</span>
                        )}
                        {addOns.garlicBread && (
                          <span>Garlic Bread (+₹2.00)</span>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                <hr className="summary-divider" />

                <div className="price-breakdown">
                  <div className="price-row">
                    <span>Subtotal</span>
                    <span>₹{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="price-row">
                    <span>Delivery Fee</span>
                    <span>₹{deliveryFee.toFixed(2)}</span>
                  </div>
                  <div className="price-row">
                    <span>Tax (8%)</span>
                    <span>₹{tax.toFixed(2)}</span>
                  </div>

                  <hr className="summary-divider" />

                  <div className="price-row total">
                    <span>Total</span>
                    <span>₹{grandTotal.toFixed(2)}</span>
                  </div>
                </div>

                <div className="delivery-estimate">
                  <strong>Estimated Delivery</strong>
                  <p>30-45 minutes</p>
                </div>
              </div>
            </Col>
          </Row>
        </Container>

        <Footer />
      </div>
    </>
  );
};

export default Checkout;
