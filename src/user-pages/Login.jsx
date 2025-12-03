import React from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";

const Login = () => {
  return (
    <div
      className="d-flex align-items-center justify-content-center min-vh-100 position-relative px-3"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=1400')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Dark Overlay */}
      <div
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{ background: "rgba(0,0,0,0.4)" }}
      ></div>

      {/* Login Box */}
      <div
        className="position-relative bg-white rounded-4 shadow-lg p-4 p-md-5"
        style={{
          width: "100%",
          maxWidth: "420px",
          backdropFilter: "blur(10px)",
          border: "1px solid #e5e5e5",
        }}
      >
        {/* Logo */}
        <div className="text-center mb-4">
          <div
            className="mx-auto d-flex align-items-center justify-content-center rounded-3 text-white fw-bold"
            style={{
              width: "65px",
              height: "65px",
              backgroundColor: "#16a34a", // green
              fontSize: "26px",
              boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
            }}
          >
            RM
          </div>

          <h3 className="mt-3 fw-semibold">Welcome Back</h3>
          <p className="text-muted small">Login to continue</p>
        </div>

        {/* Form */}
        <Form>
          {/* Email */}
          <Form.Group className="mb-3">
            <Form.Label className="fw-semibold text-dark">Email</Form.Label>
            <Form.Control
              type="email"
              placeholder="yourname@example.com"
              className="py-2"
            />
          </Form.Group>

          {/* Password */}
          <Form.Group className="mb-3">
            <Form.Label className="fw-semibold text-dark">Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Enter your password"
              className="py-2"
            />
          </Form.Group>

          {/* Remember + Forgot */}
          <div className="d-flex justify-content-between align-items-center mb-3">
            <Form.Check type="checkbox" label="Remember me" className="small" />
            <a href="#!" className="text-success small text-decoration-none">
              Forgot?
            </a>
          </div>

          {/* Sign In Button */}
          <Button
            variant="success"
            className="w-100 py-2 fw-semibold"
            style={{ backgroundColor: "#16a34a" }}
          >
            Sign In
          </Button>

          {/* Divider */}
          <div className="d-flex align-items-center my-4">
            <div className="border-top"></div>
            <span className="text-muted small mx-auto">or</span>
            <div className="border-top"></div>
          </div>

          {/* Social Buttons */}
          <div className="d-flex gap-2">
            <Button variant="outline-secondary" className="w-100 py-2 small">
              Google
            </Button>
          </div>
        </Form>

        {/* Sign Up */}
        <p className="text-center text-muted small mt-4">
          Don’t have an account?{" "}
          <a
            href="#!"
            className="text-success fw-semibold text-decoration-none"
          >
            Create one
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;
