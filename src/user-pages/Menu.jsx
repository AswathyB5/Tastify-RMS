import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

import {
  IoRestaurant,
  IoFastFood,
  IoRestaurantOutline,
  IoIceCream,
  IoBeer,
} from "react-icons/io5";
import "./Menu.css";
import { Link } from "react-router-dom";

const Menu = () => {
  const categories = [
    { id: "all", name: "All", icon: IoRestaurant },
    { id: "starters", name: "Starters", icon: IoFastFood },
    { id: "mains", name: "Main", icon: IoRestaurantOutline },
    { id: "desserts", name: "Desserts", icon: IoIceCream },
    { id: "beverages", name: "Beverages", icon: IoBeer },
  ];

  const menuItems = [
    {
      id: 1,
      name: "Garden Fresh Salad",
      description:
        "A mix of fresh greens, cherry tomatoes, and cucumber with a light vinaigrette.",
      price: 9.5,
      rating: 4.7,
      reviews: 120,
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAjJD2un4FqBvplXICKVwP9brAYbjwN7v8C4lGDy6LdKOVbsCYoMhSw_nmFCkG5-MkTMy2ECsUDi93HKLSuP5oHH7jzfRt5KIaPqC9xRob0pNqaC5Lbq6pr-Zx8YLKO8mum5O6W4u2AARRDtH1rW0SndusGP3Hm6qzaZrlVELqMm1Y1S7aVo__MDoTKfwpPJ1yQmGwt1yTCVvoAdNLiRjhSjFp1Nk673YNj28UHWKf_UmIma4topMBVx2qHoF1BXAZvxv99LMpG2q8",
      isVeg: true,
    },
    {
      id: 2,
      name: "Margherita Pizza",
      description:
        "Classic pizza with fresh mozzarella, basil, and a rich tomato sauce.",
      price: 14.0,
      rating: 4.9,
      reviews: 250,
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBRI8fLGnywSf1nchZ5SPx3FtS1kAS1Z6ot7prDldknQ3dchdPoKOpOWHxueJBwFk8WqD8QQwlg_1JsrSqIMgW_sWqHuq_s8P2j4U9K9afMdNKNUttgRXK9141rJLv4ebkMpMR5JEDNgA2Poa-UiNeWWiKCc2nYdGDtvbp2uPK245Q3jYAoFpTUV7ZSIX2EsEGQqzrTJKel9Rjrhz8gQrd8r6G8haUHhcoVZAm--mVyKUkaafIQ-_zdws6jGznUdeNZi0VYIGApeJk",
      isVeg: false,
    },
    {
      id: 3,
      name: "Berry Pancakes",
      description:
        "Fluffy buttermilk pancakes topped with fresh mixed berries and maple syrup.",
      price: 11.5,
      rating: 4.6,
      reviews: 98,
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuC4Z7-9hV2j3AwjGU9ICngKCaK4_-PauFztM_6sbJcmKOGy30bnJfNAl97kAOm-4bmxwgr_blalSKzuUWxRj8lGHfLWOz3efJCGs_uw6ypBgLDEbv5z0whsMohDZN1gsmD69qZgc0bZZdKDperZ_AG8lCH6iFKqP05gXosU7nVABXR8xl6iq6i05cfhfnaBgKIwubd1hxCE9qCS3m4AkcjYuGfwuGE1_sUf4TDIE8VoLoGsF9LNdk9_OhbPT1_858wmLX2lV6lcCoU",
      isVeg: true,
      inCart: true,
    },
  ];

  return (
    <>
      <Header />

      <div className="menu-section">
        <Container>
          <Row>
  
            <Col lg={3} md={4} className="mb-4">
    
              <div className="categories-sidebar">
                <h3 className="sidebar-title">Categories</h3>
                {categories.map((category) => {
                  const IconComponent = category.icon;
                  return (
                    <div key={category.id} className="category-item">
                      <IconComponent className="category-icon" />
                      <span className="category-name">{category.name}</span>
                    </div>
                  );
                })}
              </div>
            </Col>


            <Col lg={9} md={8}>
              <h2 className="menu-page-title">Our Menu</h2>

              <Row>
                {menuItems.map((item) => (
                  <Col
                    key={item.id}
                    lg={4}
                    md={6}
                    sm={6}
                    xs={12}
                    className="mb-4"
                  >
                    <div className="menu-card">
                      <div className="card-image-container">
                        <img
                          className="card-image"
                          src={item.image}
                          alt={item.name}
                        />
                        <div
                          className={`veg-indicator ${
                            item.isVeg ? "veg" : "non-veg"
                          }`}
                        >
                          <div className="veg-dot"></div>
                        </div>
                      </div>
                      <div className="card-content">
                        <h4 className="card-title">{item.name}</h4>
                        <p className="card-description">{item.description}</p>
                        <div className="card-info">
                          <div className="rating-container">
                            <span className="material-symbols-outlined star-icon">
                              star
                            </span>
                            <span className="rating-value">{item.rating}</span>
                            <span className="review-count">
                              ({item.reviews})
                            </span>
                          </div>
                          <p className="price">
                            &#8377;{item.price.toFixed(2)}
                          </p>
                        </div>
                        <Link to="/checkout" style={{ textDecoration: "none" }}>
                          <button className="add-to-cart-btn">
                            Add to Cart
                          </button>
                        </Link>
                      </div>
                    </div>
                  </Col>
                ))}
              </Row>
            </Col>
          </Row>
        </Container>
        <Footer />
      </div>
    </>
  );
};

export default Menu;
