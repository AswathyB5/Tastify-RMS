import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import './DishDetail.css';

const DishDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('regular');
  const [addOns, setAddOns] = useState({
    extraCheese: false,
    garlicBread: false
  });

  
  const dish = {
    id: id,
    name: 'Spicy Chicken Alfredo',
    description: 'Creamy Alfredo sauce with a kick of spice, tossed with tender grilled chicken and fettuccine pasta. A classic comfort dish elevated with a touch of heat and fresh parmesan.',
    price: 18.99,
    rating: 4.5,
    reviews: 120,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuARnki65G36qgNQAyQw2HnjPoGkCO8iU_k6Z0PJ9ZDZfyPVwnnitOjLUNCaoRtHBzh27jtkgDkix-OsaMkYhb7z50KdgFegJjdukJ8XLe3nyGRURrg8hwEDnG30igtFLkA_h9KeMVPYqRxltXs29pHzICRWKqlB53PeSKr9mPEMoA5L2FqbZ1g3DPRXfT5L-0Aw432vRc5YqabNKW5FDKqEwaye37Bva84Wgzs2JCwKk6SyFmxlcn1lV8ppUsV7E55Y7X-LAI0_QuA',
    isVeg: false,
    category: 'Main Course',
    attributes: [
      { label: 'Spicy', color: 'orange' },
      { label: 'Contains Nuts', color: 'amber' }
    ]
  };

  const relatedItems = [
    {
      id: 101,
      name: 'Caesar Salad',
      price: 12.50,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAl1iLmwRcngoT33l3Dx_KE3HxsvG03eW8xiD2aPH6XkDcGhOaFygelIGRfyk370ns2KEZ_AOU3S9jKT-32dobcrevvznPksOxns4ZTqkF1QD4LAqu2WR422tAtwm5_jUnrn978WPYOyurDyb2GDPuHBrxI0mtc2Up8YwXMDbiHxwPKLb56OvpLUdhM8ssXSaGpW1vtTiO-eOtQudqaG-o2qDau3MUESMoK9HLKyBvpz_GPkXjdIdDM2srw55lGSxhV5mtIpNiJ7_o'
    },
    {
      id: 102,
      name: 'Cheesy Garlic Bread',
      price: 8.00,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBVsoiM2oqJHCwUK-PNZIrYCATrytUhamXzDj49K0BtRr3FcCIxN3Da-_iyk1DEq_j7Xlkzv0iwriuic-uShJY5B8wA2FjgwLRDQZ8oRz6HgZ2jXieeRnv-uhf4mdbztrnzTei5mlP9r8x0Ql_hWCMgit2ypfgGF6qofpYIRaqZdkndpLw_qsF2y7uqFiHROMdxQVz9oLs2Dh_UtgVlJRDWKCBbTWEORjW4i3FRFsfRqwRdL1vjXL94QKJ2rnsChiB3L79lg3LYGMQ'
    },
    {
      id: 103,
      name: 'Beef Lasagna',
      price: 19.50,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuABmt7KntNaWBh0L-IjNnxb3L_oFpGcI2dSD4GDmFGB7CaSouKcpvW1n7llNb8uq5s17q-F-euUe-ul8hfIMPJb5iOLLsggQa8GtfG4di3PNFlZXdSm5NWsI5byvdmPrym2PeN991MPh2Bkoh4gE0zYsBM0qgvK07zNM-h2UTa3ZUt3ZC34z0ktU88AgYI4HYLOphx9jvaBPgYUgmI-Da_TNLxjYlMMMktNNfKXCsSWFvvkHrIH0-I0LQSP0lMg92F_iQw_OC61cIk'
    },
    {
      id: 104,
      name: 'Molten Chocolate Cake',
      price: 9.00,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuByhDrjjgoX7o4YG2AzdIxIO2WKG65aGBFfreutusMTThvFDMhph7iD0yBJFcrQxz6QPAUAI4MJQlpta43RC4q-WhpCTEyW-ZWFueZKTo6--EjeMhmJZmc-D0iV9tladwb0-kHaelm8_D-K4mlNnnbKtm_6bJzbHeOy0Szc4kYfer-rwqup3Pi3NI4En6p9VhVIPxhZD45L5lAjyLiwGHLyGWFl9up6NStfmvKZKr33lW0W67yjzH0AI05YchBBnwmCRXWnwE8V17E'
    }
  ];

  const handleQuantityChange = (delta) => {
    setQuantity(Math.max(1, quantity + delta));
  };

  const handleAddOnChange = (addOn) => {
    setAddOns(prev => ({
      ...prev,
      [addOn]: !prev[addOn]
    }));
  };

  const calculateTotal = () => {
    let total = dish.price;
    if (selectedSize === 'large') total += 3.00;
    if (addOns.extraCheese) total += 1.50;
    if (addOns.garlicBread) total += 2.00;
    return (total * quantity).toFixed(2);
  };

  const handleBuyNow = () => {
    navigate('/checkout', {
      state: {
        dish,
        quantity,
        selectedSize,
        addOns,
        total: calculateTotal()
      }
    });
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <span key={`full-${i}`} className="material-symbols-outlined star-icon filled"></span>
      );
    }

    if (hasHalfStar) {
      stars.push(
        <span key="half" className="material-symbols-outlined star-icon filled"></span>
      );
    }

    const remainingStars = 5 - Math.ceil(rating);
    for (let i = 0; i < remainingStars; i++) {
      stars.push(
        <span key={`empty-${i}`} className="material-symbols-outlined star-icon"></span>
      );
    }

    return stars;
  };

  return (
    <>
      <Header />
      
      <div className="dish-detail-section">
        <Container>
        
          <div className="breadcrumbs">
            <span onClick={() => navigate('/')} className="breadcrumb-link">Home</span>
            <span className="breadcrumb-separator">/</span>
            <span onClick={() => navigate('/menu')} className="breadcrumb-link">Menu</span>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-link">{dish.category}</span>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">{dish.name}</span>
          </div>

       
          <Row className="mt-4">
       
            <Col lg={6} className="mb-4">
              <div className="dish-image-container">
                <img src={dish.image} alt={dish.name} className="dish-image" />
              </div>
            </Col>

          
            <Col lg={6}>
              <div className="dish-details">
          
                <h1 className="dish-name">{dish.name}</h1>
                
                <div className="rating-section">
                  <div className="stars-container">
                    {renderStars(dish.rating)}
                  </div>
                  <p className="review-text">{dish.rating} ({dish.reviews} Reviews)</p>
                </div>

               
                <div className="price-dietary-row">
                  <p className="dish-price">${dish.price.toFixed(2)}</p>
                  <div className={`dietary-badge ${dish.isVeg ? 'veg' : 'non-veg'}`}>
                    <div className="dietary-dot"></div>
                    <span>{dish.isVeg ? 'Veg' : 'Non-Veg'}</span>
                  </div>
                </div>

                
                <p className="dish-description">{dish.description}</p>

             
                <div className="attributes-container">
                  {dish.attributes.map((attr, index) => (
                    <div key={index} className={`attribute-badge ${attr.color}`}>
                      <span className="material-symbols-outlined">{attr.icon}</span>
                      <span>{attr.label}</span>
                    </div>
                  ))}
                </div>

                <hr className="divider" />

               
                <div className="customization-section">
                  <h3 className="section-title">Select Size</h3>
                  <div className="size-options">
                    <button
                      className={`size-btn ${selectedSize === 'regular' ? 'active' : ''}`}
                      onClick={() => setSelectedSize('regular')}
                    >
                      Regular
                    </button>
                    <button
                      className={`size-btn ${selectedSize === 'large' ? 'active' : ''}`}
                      onClick={() => setSelectedSize('large')}
                    >
                      Large (+$3.00)
                    </button>
                  </div>
                </div>
  
                <div className="customization-section">
                  <h3 className="section-title">Add-ons</h3>
                  <div className="addons-container">
                    <label className={`addon-item ${addOns.extraCheese ? 'checked' : ''}`}>
                      <div className="addon-left">
                        <input
                          type="checkbox"
                          checked={addOns.extraCheese}
                          onChange={() => handleAddOnChange('extraCheese')}
                        />
                        <span>Extra Cheese</span>
                      </div>
                      <span className="addon-price">+$1.50</span>
                    </label>
                    <label className={`addon-item ${addOns.garlicBread ? 'checked' : ''}`}>
                      <div className="addon-left">
                        <input
                          type="checkbox"
                          checked={addOns.garlicBread}
                          onChange={() => handleAddOnChange('garlicBread')}
                        />
                        <span>Garlic Bread (2 pcs)</span>
                      </div>
                      <span className="addon-price">+$2.00</span>
                    </label>
                  </div>
                </div>

              
                <div className="action-section">
                  <div className="quantity-section">
                    <h3 className="section-title">Quantity</h3>
                    <div className="quantity-controls">
                      <button onClick={() => handleQuantityChange(-1)}>
                        <span className="material-symbols-outlined">remove</span>
                      </button>
                      <input type="text" value={quantity} readOnly />
                      <button onClick={() => handleQuantityChange(1)}>
                        <span className="material-symbols-outlined">add</span>
                      </button>
                    </div>
                  </div>
                  <Button className="add-to-cart-main" variant="success">
                    <span className="material-symbols-outlined"></span>
                    Add to Cart - ${calculateTotal()}
                  </Button>
                  <Button className="buy-now-btn" variant="warning" onClick={handleBuyNow}>
                    <span className="material-symbols-outlined"></span>
                    Buy Now - ${calculateTotal()}
                  </Button>
                </div>
              </div>
            </Col>
          </Row>

       
          <div className="related-section">
            <h2 className="related-title">You May Also Like</h2>
            <Row>
              {relatedItems.map(item => (
                <Col key={item.id} xs={6} md={3} className="mb-4">
                  <div className="related-item" onClick={() => navigate(`/dish/${item.id}`)}>
                    <div className="related-image-container">
                      <img src={item.image} alt={item.name} className="related-image" />
                    </div>
                    <div className="related-info">
                      <h3 className="related-name">{item.name}</h3>
                      <p className="related-price">${item.price.toFixed(2)}</p>
                    </div>
                    
                  </div>
                </Col>
              ))}
            </Row>
          </div>
        </Container>
        <Footer />
      </div>

      
    </>
  );
};

export default DishDetail;
