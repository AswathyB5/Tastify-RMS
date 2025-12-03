import React from 'react'
import Header from '../components/Header'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import food1 from '../assets/food1.png'
import burger from '../assets/burger.png'
import pizza from '../assets/pizza.png'
import iceCream from '../assets/ice-cream.png'
import drinks from '../assets/Drinks.png'
import '../user-pages/HomePage.css'
import Footer from '../components/Footer'


const HomePage = () => {
  const categories = [
    { id: 1, name: 'Burger', image: burger },
    { id: 2, name: 'Pizza', image: pizza },
    { id: 3, name: 'Deserts', image: iceCream },
    { id: 4, name: 'Drinks', image: drinks }
  ];

  return (
    <>
      <Header />
      <div className="hero-section">
        <Container className="hero-container">
          <Row className="align-items-center">
            <Col md={6} className="text-content mt-4">
              <h1 className="heading fw-bolder">
                Delicious Food,
                <br />
                Delivered Fast.
              </h1>
              <p className="description">
                Experience the best dining experience with our seamless ordering
                and delivery service. Enjoy delicious meals from your favorite
                restaurants delivered right to your doorstep.
              </p>

              <div className="buttons-group">
                <Button className="cta-button" size="lg">
                  Browse Menu
                </Button>
                <Button className="cta-button secondary-button" size="lg">
                  View Offers
                </Button>
              </div>
            </Col>
            <Col md={6} className="image-content">
              <div className="image-wrapper">
                <img src={food1} alt="DineFlow" className="hero-image" />
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      <div className="categories-section">
        <Container>
          <h2 className="categories-title">Popular Categories</h2>
          <Row className="justify-content-center">
            {categories.map((category) => (
              <Col
                key={category.id}
                xs={6}
                sm={6}
                md={3}
                className="category-col"
              >
                <div className="category-card">
                  <div className="category-card-content">
                    <p className="category-name-side">{category.name}</p>
                    <img
                      src={category.image}
                      alt={category.name}
                      className="category-image"
                    />
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </div>

      <Container className="py-5">
        <Row className="align-items-center g-5">
          {/* LEFT IMAGE */}
          <Col md={6}>
            <img
              src="https://images.unsplash.com/photo-1551218808-94e220e084d2"
              alt="Restaurant"
              className="w-100 rounded-4 shadow-lg"
              style={{ height: "380px", objectFit: "cover" }}
            />
          </Col>

          {/* RIGHT TEXT */}
          <Col md={6}>
            <h2 className="fw-bold mb-3">Our Story</h2>
            <p className="text-muted fs-5">
              At DineFlow, we believe great food brings people together. Our
              chefs craft each dish with fresh ingredients, bold flavors, and
              unmatched passion.
            </p>

            <p className="text-muted fs-5">
              With warm service, a relaxing ambiance, and top-quality cuisine,
              we are dedicated to creating memorable dining moments for every
              guest who walks through our doors.
            </p>

            <Button
              size="lg"
              className="mt-3 text-white fw-semibold"
              style={{ backgroundColor: "#28a745", border: "none" }}
            >
              Explore Our Menu
            </Button>
          </Col>
        </Row>
      </Container>

      {/* MISSION & VISION SECTION */}
      <div className="bg-light py-5">
        <Container>
          <Row className="g-4">
            <Col md={4}>
              <div className="p-4 bg-white shadow rounded-4 h-100">
                <h4 className="fw-bold mb-2">Our Mission</h4>
                <p className="text-muted">
                  To serve outstanding dishes with quality ingredients and
                  exceptional hospitality.
                </p>
              </div>
            </Col>

            <Col md={4}>
              <div className="p-4 bg-white shadow rounded-4 h-100">
                <h4 className="fw-bold mb-2">Our Vision</h4>
                <p className="text-muted">
                  To become the most loved dining destination for families,
                  professionals, and food lovers everywhere.
                </p>
              </div>
            </Col>

            <Col md={4}>
              <div className="p-4 bg-white shadow rounded-4 h-100">
                <h4 className="fw-bold mb-2">Why Choose Us?</h4>
                <p className="text-muted">
                  Premium quality, modern ambiance, quick service, and food made
                  with true passion.
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
  
   
      <Footer />
    </>
  );
}

export default HomePage
