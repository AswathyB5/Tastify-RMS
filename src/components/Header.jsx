import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Button from 'react-bootstrap/Button';
import './Header.css'
import logo from '../assets/Dineflow-logo.png'
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <Navbar expand="lg" className="bg-body-tertiary navbar1">
      <Container>
        <Navbar.Brand href="#home">
          <img className="image" src={logo} alt="Dineflow logo" />
        </Navbar.Brand>
        <Navbar.Toggle className="bar" aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="mx-auto">
            <Link className="fonts" to="/home">
              Home
            </Link>
            <Link className="fonts" to="/menu">
              Menu
            </Link>
            <Link className="fonts" to="/order-tracking">
              Order
            </Link>
            <Link className="fonts" to="/table">
              Reservation
            </Link>
            <Link className="fonts" to="/contact">
              Contact
            </Link>
          </Nav>
          <Nav className="ms-auto">
            <Button variant="outline-success" size="sm" className="fontsbtn">
              Login →
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header