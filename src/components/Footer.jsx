import React from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import './Footer.css'
import logo from '../assets/Dineflow-logo.png'

const Footer = () => {
  return (
    <footer className="footer">
      <Container>
        <Row className="footer-content">
          <Col md={4} className="footer-col">
            <div className="footer-brand">
              <img className='footer-logo' src={logo} alt="Dineflow logo"/>
              <p className='footer-description'>
                Experience the best dining experience with our seamless ordering and delivery service.
              </p>
            </div>
          </Col>
          
          <Col md={2} className="footer-col">
            <h5 className='footer-heading'>Quick Links</h5>
            <ul className='footer-links'>
              <li><a href="#home">Home</a></li>
              <li><a href="#menu">Menu</a></li>
              <li><a href="#order">Order</a></li>
              <li><a href="#profile">Profile</a></li>
            </ul>
          </Col>
          
          <Col md={3} className="footer-col">
            <h5 className='footer-heading'>Support</h5>
            <ul className='footer-links'>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#contact">Contact Us</a></li>
              <li><a href="#terms">Terms of Service</a></li>
              <li><a href="#privacy">Privacy Policy</a></li>
            </ul>
          </Col>
          
          <Col md={3} className="footer-col">
            <h5 className='footer-heading'>Connect</h5>
            <ul className='footer-links'>
              <li><a href="#facebook">Facebook</a></li>
              <li><a href="#instagram">Instagram</a></li>
              <li><a href="#twitter">Twitter</a></li>
              <li><a href="#linkedin">LinkedIn</a></li>
            </ul>
          </Col>
        </Row>
        
        <div className="footer-bottom">
          <p className='footer-copyright'>
            © {new Date().getFullYear()} DineFlow. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  )
}

export default Footer
