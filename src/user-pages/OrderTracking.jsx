import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import './OrderTracking.css';

const OrderTracking = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const orderNumber = location.state?.orderNumber || 'DF' + Math.random().toString(36).substr(2, 5).toUpperCase();
  
  const [currentStatus, setCurrentStatus] = useState(2);

  const trackingSteps = [
    {
      id: 0,
      title: 'Order Placed',
      time: '6:15 PM',
     
    },
    {
      id: 1,
      title: 'Accepted by Restaurant',
      time: '6:18 PM',
      
    },
    {
      id: 2,
      title: 'Being Prepared',
      time: '6:25 PM',
     
    },
    {
      id: 3,
      title: 'Out for Delivery',
      time: '6:35 PM',
   
    },
    {
      id: 4,
      title: 'Delivered',
      time: '',
     
    }
  ];

  const orderData = location.state?.orderData || {
    items: [
      {
        name: 'Margherita Pizza',
        quantity: 1,
        price: 14.00
      },
      {
        name: 'Garlic Bread',
        quantity: 2,
        price: 4.00
      },
      {
        name: 'Caesar Salad',
        quantity: 1,
        price: 10.50
      }
    ],
    subtotal: 32.50,
    deliveryFee: 3.00,
    tax: 2.75,
    total: 38.25,
    deliveryAddress: '123 Market St, Suite 200, San Francisco, CA 94103',
    estimatedTime: '6:45 PM',
    paymentMethod: 'Visa **** 1234'
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStatus(prev => {
        if (prev < trackingSteps.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getStatusBadgeText = () => {
    if (currentStatus === 4) return 'Delivered';
    if (currentStatus === 3) return 'Out for Delivery';
    if (currentStatus === 2) return 'Being Prepared';
    if (currentStatus === 1) return 'Accepted';
    return 'Order Placed';
  };

  return (
    <>
      <Header />
      
      <div className="tracking-section">
        <Container>
          <div className="order-header">
            <div>
              <h1 className="order-number">Order #{orderNumber}</h1>
              <p className="estimated-time">Estimated Delivery: {orderData.estimatedTime}</p>
            </div>
            <div className={`status-badge ${currentStatus === 4 ? 'delivered' : 'active'}`}>
              {getStatusBadgeText()}
            </div>
          </div>

          <Row className="mt-4">
            <Col lg={7} className="mb-4">
              <div className="status-timeline-card">
                <h3 className="section-title">Order Status</h3>
                
                <div className="status-timeline">
                  {trackingSteps.map((step, index) => (
                    <div 
                      key={step.id} 
                      className={`status-step ${index <= currentStatus ? 'completed' : 'pending'} ${index === currentStatus ? 'current' : ''}`}
                    >
                      <div className="step-indicator">
                        <div className="step-icon">
                          <span className="material-symbols-outlined">{step.icon}</span>
                        </div>
                        {index < trackingSteps.length - 1 && <div className="step-line"></div>}
                      </div>
                      
                      <div className="step-content">
                        <h4>{step.title}</h4>
                        {index <= currentStatus && step.time && (
                          <span className="step-time">{step.time}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Col>

            <Col lg={5}>
              <div className="order-details-card">
                <h3 className="section-title">Order Summary</h3>
                
                <div className="order-items">
                  {orderData.items.map((item, index) => (
                    <div key={index} className="summary-item">
                      <span>{item.quantity} x {item.name}</span>
                      <span>${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <div className="price-details">
                  <div className="price-item">
                    <span>Subtotal</span>
                    <span>${orderData.subtotal.toFixed(2)}</span>
                  </div>
                  <div className="price-item">
                    <span>Delivery Fee</span>
                    <span>${orderData.deliveryFee.toFixed(2)}</span>
                  </div>
                  <div className="price-item">
                    <span>Taxes</span>
                    <span>${orderData.tax.toFixed(2)}</span>
                  </div>
                  <div className="price-item total">
                    <span>Total</span>
                    <span>${orderData.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <div className="order-details-card mt-3">
                <h3 className="section-title">Delivery Address</h3>
                <p className="detail-text">{orderData.deliveryAddress}</p>
              </div>

              <div className="order-details-card mt-3">
                <h3 className="section-title">Payment Method</h3>
                <p className="detail-text">Paid with {orderData.paymentMethod}</p>
              </div>

              <div className="help-section mt-3">
                <h3 className="section-title">Need Help?</h3>
                <p className="help-text">If you have any issues with your order, please contact us.</p>
                <Button className="contact-btn">
                  <span className="material-symbols-outlined"></span>
                  Contact Support
                </Button>
              </div>
            </Col>
          </Row>
        </Container>
        <Footer />
      </div>
    </>
  );
};

export default OrderTracking;
