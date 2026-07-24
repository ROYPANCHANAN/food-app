import React, { useState, useEffect } from 'react';
import { Container, Card, Row, Col, Badge, Button, ProgressBar, Image } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const statusSteps = [
  { status: 'confirmed', label: 'Order Placed', icon: '📋' },
  { status: 'preparing', label: 'Preparing', icon: '👨‍🍳' },
  { status: 'out-for-delivery', label: 'Out for Delivery', icon: '🛵' },
  { status: 'delivered', label: 'Delivered', icon: '✅' },
];

const OrderTracking = () => {
  const navigate = useNavigate();
  const { items, total, deliveryAddress, restaurantNote, deliveryOption } = useCart();
  const [currentStatus, setCurrentStatus] = useState('confirmed');
  const [timeElapsed, setTimeElapsed] = useState(0);

  const orderId = 'FOOD-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).substr(2, 4).toUpperCase();

  useEffect(() => {
    const timer = setInterval(() => setTimeElapsed((prev) => prev + 1), 1000);
    const timers = [
      setTimeout(() => setCurrentStatus('preparing'), 4000),
      setTimeout(() => setCurrentStatus('out-for-delivery'), 8000),
      setTimeout(() => setCurrentStatus('delivered'), 12000),
    ];
    return () => { clearInterval(timer); timers.forEach(clearTimeout); };
  }, []);

  const statusIndex = statusSteps.findIndex((s) => s.status === currentStatus);
  const progress = ((statusIndex + 1) / statusSteps.length) * 100;
  const estimatedMinutes = deliveryOption === 'express' ? 15 : 30;
  const remainingMinutes = Math.max(0, estimatedMinutes - timeElapsed);

  const fmtPrice = (val) => '$' + val.toFixed(2);
  const addrText = deliveryAddress
    ? deliveryAddress.street + ', ' + deliveryAddress.city
    : '123 Main St, New York, NY';

  return (
    <div style={{ background: '#0f172a', minHeight: '100vh', paddingTop: 80, paddingBottom: 80, color: '#fff' }}>
      <Container>
        {items.length === 0 ? (
          <Card
            className="border-0 text-center p-5"
            style={{
              borderRadius: '16px',
              background: 'rgba(255,255,255,0.05)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255,255,255,0.08)',
            }}
          >
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🛵</div>
            <h5 className="fw-bold mb-2">No Active Orders</h5>
            <p style={{ color: 'rgba(255,255,255,0.5)' }}>Place an order to start tracking!</p>
            <Button
              className="rounded-pill fw-bold px-4"
              style={{ background: 'linear-gradient(135deg, #f97316, #ef4444)', border: 'none' }}
              onClick={() => navigate('/categories')}
            >
              Order Now
            </Button>
          </Card>
        ) : (
          <Row className="g-4">
            <Col lg={8}>
              {/* Order Status */}
              <Card
                className="border-0 mb-4"
                style={{
                  borderRadius: '16px',
                  background: 'rgba(255,255,255,0.05)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <Card.Body className="p-4">
                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <h5 className="fw-bold mb-0">
                      <i className="bi bi-box me-2" style={{ color: '#f97316' }}></i> Order Status
                    </h5>
                    <Badge
                      style={{
                        background: 'rgba(255,255,255,0.08)',
                        color: 'rgba(255,255,255,0.6)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        fontSize: '0.7rem',
                        padding: '6px 12px',
                      }}
                    >
                      #{orderId}
                    </Badge>
                  </div>

                  <ProgressBar
                    now={progress}
                    className="mb-4"
                    style={{ height: '8px', borderRadius: '4px', background: 'rgba(255,255,255,0.1)' }}
                  >
                    <div
                      style={{
                        width: `${progress}%`,
                        height: '100%',
                        background: 'linear-gradient(135deg, #f97316, #ef4444)',
                        borderRadius: '4px',
                        transition: 'width 0.5s ease',
                      }}
                    />
                  </ProgressBar>

                  <div className="d-flex justify-content-between">
                    {statusSteps.map((step, idx) => {
                      const completed = idx <= statusIndex;
                      const active = idx === statusIndex;
                      return (
                        <div key={step.status} className="text-center" style={{ flex: 1 }}>
                          <div
                            className="d-inline-flex align-items-center justify-content-center rounded-circle mb-2"
                            style={{
                              width: 48,
                              height: 48,
                              background: completed
                                ? 'linear-gradient(135deg, #f97316, #ef4444)'
                                : 'rgba(255,255,255,0.08)',
                              fontSize: '1.3rem',
                              transition: 'all 0.3s ease',
                              transform: active ? 'scale(1.15)' : 'scale(1)',
                              border: active ? '2px solid #f97316' : 'none',
                            }}
                          >
                            {step.icon}
                          </div>
                          <small
                            className="d-block fw-medium"
                            style={{
                              fontSize: '0.65rem',
                              color: active ? '#f97316' : completed ? '#16a34a' : 'rgba(255,255,255,0.4)',
                            }}
                          >
                            {step.label}
                          </small>
                        </div>
                      );
                    })}
                  </div>

                  {/* Timer */}
                  <div
                    className="mt-4 p-3 rounded-3 text-center"
                    style={{ background: 'rgba(249, 115, 22, 0.08)' }}
                  >
                    <h2 className="fw-bold mb-0" style={{ color: '#f97316' }}>
                      {currentStatus !== 'delivered'
                        ? `${Math.floor(remainingMinutes / 60)}:${String(Math.floor(remainingMinutes % 60)).padStart(2, '0')} min`
                        : 'Delivered! ✅'}
                    </h2>
                    <small style={{ color: 'rgba(255,255,255,0.5)' }}>Estimated delivery time</small>
                  </div>
                </Card.Body>
              </Card>

              {/* Delivery Map Demo */}
              <Card
                className="border-0 mb-4"
                style={{
                  borderRadius: '16px',
                  overflow: 'hidden',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <div
                  className="d-flex align-items-center justify-content-center"
                  style={{
                    height: 250,
                    background: 'linear-gradient(135deg, #1e293b, #0f172a)',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  {/* Simulated map grid */}
                  <div style={{ position: 'absolute', width: '100%', height: '100%', opacity: 0.15 }}>
                    {[...Array(10)].map((_, i) => (
                      <div key={i} style={{
                        position: 'absolute',
                        left: `${i * 11}%`,
                        top: 0,
                        width: '1px',
                        height: '100%',
                        background: '#f97316',
                      }} />
                    ))}
                    {[...Array(8)].map((_, i) => (
                      <div key={i} style={{
                        position: 'absolute',
                        top: `${i * 14}%`,
                        left: 0,
                        width: '100%',
                        height: '1px',
                        background: '#f97316',
                      }} />
                    ))}
                  </div>

                  {/* Animated delivery indicator */}
                  <div style={{
                    position: 'absolute',
                    width: 40,
                    height: 40,
                    fontSize: '2rem',
                    animation: 'float 2s ease-in-out infinite',
                  }}>
                    🛵
                  </div>
                  <div className="text-center position-relative" style={{ zIndex: 2 }}>
                    <i className="bi bi-map" style={{ fontSize: '2.5rem', color: '#f97316' }}></i>
                    <h6 className="mt-2 fw-bold">Live Tracking</h6>
                    <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem', margin: 0 }}>
                      {currentStatus === 'delivered'
                        ? 'Order has been delivered!'
                        : 'Driver location updating in real-time'}
                    </p>
                    {currentStatus !== 'delivered' && (
                      <div className="mt-2">
                        <span className="spinner-grow spinner-grow-sm me-2" style={{ color: '#f97316' }} role="status"></span>
                        <small style={{ color: 'rgba(255,255,255,0.5)' }}>Tracking live...</small>
                      </div>
                    )}
                  </div>
                </div>
              </Card>

              {/* Delivery Partner */}
              {currentStatus !== 'delivered' && (
                <Card
                  className="border-0"
                  style={{
                    borderRadius: '16px',
                    background: 'rgba(255,255,255,0.05)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255,255,255,0.08)',
                  }}
                >
                  <Card.Body className="p-4">
                    <h5 className="fw-bold mb-3">
                      <i className="bi bi-person me-2" style={{ color: '#f97316' }}></i> Delivery Partner
                    </h5>
                    <div className="d-flex align-items-center">
                      <Image
                        src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100"
                        roundedCircle
                        className="me-3"
                        style={{ width: 56, height: 56, objectFit: 'cover' }}
                      />
                      <div className="flex-grow-1">
                        <h6 className="fw-bold mb-1">Alex Rider</h6>
                        <small style={{ color: 'rgba(255,255,255,0.5)' }} className="d-block">⭐ 4.9 • 500+ deliveries</small>
                        <small style={{ color: 'rgba(255,255,255,0.4)' }}>Honda Activa • White</small>
                      </div>
                      <Button
                        className="rounded-pill fw-bold"
                        style={{
                          background: 'linear-gradient(135deg, #16a34a, #22c55e)',
                          border: 'none',
                          fontSize: '0.85rem',
                        }}
                        href="tel:+15559876543"
                      >
                        <i className="bi bi-telephone me-1"></i> Call
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              )}
            </Col>

            <Col lg={4}>
              <Card
                className="border-0 sticky-top"
                style={{
                  borderRadius: '16px',
                  background: 'rgba(255,255,255,0.05)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  top: 100,
                }}
              >
                <Card.Body className="p-4">
                  <h5 className="fw-bold mb-3">Order Details</h5>
                  <div className="mb-3">
                    {items.map((cartItem, idx) => (
                      <div key={idx} className="d-flex justify-content-between align-items-center mb-2">
                        <div className="d-flex align-items-center">
                          <Badge
                            style={{
                              background: 'rgba(255,255,255,0.1)',
                              color: 'rgba(255,255,255,0.7)',
                              marginRight: 8,
                            }}
                          >
                            {cartItem.quantity}x
                          </Badge>
                          <small>{cartItem.item.name}</small>
                        </div>
                        <small className="fw-medium">{fmtPrice(cartItem.item.price * cartItem.quantity)}</small>
                      </div>
                    ))}
                  </div>
                  <hr style={{ borderColor: 'rgba(255,255,255,0.1)' }} />
                  <div className="mb-3">
                    <div className="d-flex align-items-center mb-2">
                      <i className="bi bi-geo-alt me-2" style={{ color: '#f97316' }}></i>
                      <div>
                        <small className="fw-bold d-block">Delivery Address</small>
                        <small style={{ color: 'rgba(255,255,255,0.5)' }}>{addrText}</small>
                      </div>
                    </div>
                    {restaurantNote && (
                      <div className="p-2 rounded-3" style={{ background: 'rgba(255,255,255,0.04)' }}>
                        <small className="fw-bold d-block mb-1"><i className="bi bi-chat-text me-1"></i> Note</small>
                        <small style={{ color: 'rgba(255,255,255,0.5)' }}>{restaurantNote}</small>
                      </div>
                    )}
                  </div>
                  <div className="d-flex justify-content-between mb-3">
                    <strong>Total</strong>
                    <strong style={{ color: '#f97316' }}>{fmtPrice(total) || '$0.00'}</strong>
                  </div>
                  {currentStatus !== 'delivered' && (
                    <Button
                      variant="outline-danger"
                      className="w-100 rounded-pill mt-2"
                      size="sm"
                      style={{ borderColor: 'rgba(239, 68, 68, 0.3)', color: '#ef4444' }}
                    >
                      <i className="bi bi-x-circle me-1"></i> Cancel Order
                    </Button>
                  )}
                  {currentStatus === 'delivered' && (
                    <Button
                      className="w-100 rounded-pill fw-bold mt-2"
                      style={{ background: 'linear-gradient(135deg, #f97316, #ef4444)', border: 'none' }}
                      onClick={() => navigate('/categories')}
                    >
                      <i className="bi bi-plus-circle me-1"></i> Order Again
                    </Button>
                  )}
                </Card.Body>
              </Card>
            </Col>
          </Row>
        )}
      </Container>
    </div>
  );
};

export default OrderTracking;
