import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Form, Image, Badge, ListGroup } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const navigate = useNavigate();
  const {
    items, updateQuantity, removeItem, subtotal, deliveryFee, tax, total, clearCart,
  } = useCart();
  const [couponCode, setCouponCode] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponDiscount, setCouponDiscount] = useState(0);

  const handleApplyCoupon = () => {
    if (couponCode.toUpperCase() === 'FOODIE20') {
      setCouponApplied(true);
      setCouponDiscount(subtotal * 0.2);
    } else if (couponCode.toUpperCase() === 'FREE50') {
      setCouponApplied(true);
      setCouponDiscount(5);
    } else {
      alert('Invalid coupon code');
    }
  };

  const finalTotal = total - couponDiscount;

  const fmtPrice = (val) => '$' + val.toFixed(2);

  if (items.length === 0) {
    return (
      <div style={{ background: '#0f172a', minHeight: '100vh', paddingTop: 80, paddingBottom: 80, color: '#fff' }}>
        <Container className="text-center py-5">
          <div style={{ fontSize: '5rem', marginBottom: '1rem' }}>🛒</div>
          <h4 className="fw-bold mb-2">Your Cart is Empty</h4>
          <p style={{ color: 'rgba(255,255,255,0.5)' }}>Looks like you haven't added anything yet</p>
          <Button
            className="rounded-pill fw-bold px-5 py-2"
            style={{
              background: 'linear-gradient(135deg, #f97316, #ef4444)',
              border: 'none',
            }}
            onClick={() => navigate('/categories')}
          >
            Browse Menu
          </Button>
        </Container>
      </div>
    );
  }

  return (
    <div style={{ background: '#0f172a', minHeight: '100vh', paddingTop: 80, paddingBottom: 100, color: '#fff' }}>
      <Container>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h4 className="fw-bold mb-0">My Cart</h4>
          <Button
            variant="link"
            style={{ color: 'rgba(255,255,255,0.4)', textDecoration: 'none', fontSize: '0.85rem' }}
            onClick={clearCart}
          >
            <i className="bi bi-trash me-1"></i> Clear All
          </Button>
        </div>

        <Row className="g-4">
          <Col lg={8}>
            {/* Cart Items */}
            <div className="d-flex flex-column gap-2 mb-4">
              {items.map((cartItem) => (
                <Card
                  key={cartItem.item.id}
                  className="border-0"
                  style={{
                    borderRadius: '14px',
                    background: 'rgba(255,255,255,0.05)',
                    backdropFilter: 'blur(10px)',
                    WebkitBackdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255,255,255,0.08)',
                  }}
                >
                  <Card.Body className="p-3">
                    <Row className="align-items-center">
                      <Col xs={3} sm={2}>
                        <Image
                          src={cartItem.item.image}
                          alt={cartItem.item.name}
                          rounded
                          style={{ width: '100%', height: 70, objectFit: 'cover', borderRadius: '10px' }}
                        />
                      </Col>
                      <Col xs={4} sm={5}>
                        <h6 className="fw-bold text-white mb-1" style={{ fontSize: '0.9rem' }}>{cartItem.item.name}</h6>
                        <span style={{ color: '#f97316', fontWeight: 600, fontSize: '0.9rem' }}>
                          {fmtPrice(cartItem.item.price)}
                        </span>
                      </Col>
                      <Col xs={5} sm={5}>
                        <div className="d-flex align-items-center justify-content-end gap-2">
                          <Button
                            size="sm"
                            className="rounded-circle d-flex align-items-center justify-content-center"
                            style={{
                              width: 28,
                              height: 28,
                              background: 'rgba(249, 115, 22, 0.15)',
                              border: '1px solid rgba(249, 115, 22, 0.3)',
                              color: '#f97316',
                              padding: 0,
                            }}
                            onClick={() => updateQuantity(cartItem.item.id, cartItem.quantity - 1)}
                          >
                            <i className="bi bi-dash"></i>
                          </Button>
                          <span className="fw-bold" style={{ minWidth: 24, textAlign: 'center' }}>
                            {cartItem.quantity}
                          </span>
                          <Button
                            size="sm"
                            className="rounded-circle d-flex align-items-center justify-content-center"
                            style={{
                              width: 28,
                              height: 28,
                              background: 'linear-gradient(135deg, #f97316, #ef4444)',
                              border: 'none',
                              padding: 0,
                            }}
                            onClick={() => updateQuantity(cartItem.item.id, cartItem.quantity + 1)}
                          >
                            <i className="bi bi-plus"></i>
                          </Button>
                          <Button
                            variant="link"
                            className="ms-1 p-1"
                            style={{ color: 'rgba(255,255,255,0.3)', textDecoration: 'none' }}
                            onClick={() => removeItem(cartItem.item.id)}
                          >
                            <i className="bi bi-x-lg"></i>
                          </Button>
                        </div>
                        <div className="text-end mt-1">
                          <small style={{ color: 'rgba(255,255,255,0.5)' }}>
                            Total: <span style={{ color: '#f97316', fontWeight: 600 }}>
                              {fmtPrice(cartItem.item.price * cartItem.quantity)}
                            </span>
                          </small>
                        </div>
                      </Col>
                    </Row>
                  </Card.Body>
                </Card>
              ))}
            </div>

            {/* Coupon Code */}
            <Card
              className="border-0"
              style={{
                borderRadius: '14px',
                background: 'rgba(255,255,255,0.05)',
                backdropFilter: 'blur(10px)',
                WebkitBackdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <Card.Body className="p-3">
                <h6 className="fw-bold mb-2"><i className="bi bi-ticket-perforated me-1" style={{ color: '#f97316' }}></i> Coupon Code</h6>
                <div className="d-flex gap-2">
                  <Form.Control
                    type="text"
                    placeholder="Enter coupon code"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    style={{
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      color: '#fff',
                      borderRadius: '10px',
                      fontSize: '0.85rem',
                    }}
                    className="shadow-none"
                    disabled={couponApplied}
                  />
                  <Button
                    className="rounded-pill fw-bold px-4 flex-shrink-0"
                    style={{
                      background: couponApplied ? '#16a34a' : 'linear-gradient(135deg, #f97316, #ef4444)',
                      border: 'none',
                      fontSize: '0.85rem',
                    }}
                    onClick={handleApplyCoupon}
                    disabled={couponApplied || !couponCode}
                  >
                    {couponApplied ? 'Applied ✓' : 'Apply'}
                  </Button>
                </div>
                {couponApplied && (
                  <small style={{ color: '#16a34a' }} className="mt-1 d-block">
                    <i className="bi bi-check-circle me-1"></i> Coupon applied! You saved {fmtPrice(couponDiscount)}
                  </small>
                )}
                <div className="mt-2 d-flex gap-2 flex-wrap">
                  <Badge
                    style={{
                      background: 'rgba(249, 115, 22, 0.15)',
                      color: '#f97316',
                      border: '1px solid rgba(249, 115, 22, 0.3)',
                      cursor: 'pointer',
                    }}
                    onClick={() => !couponApplied && setCouponCode('FOODIE20')}
                  >
                    FOODIE20 - 20% OFF
                  </Badge>
                  <Badge
                    style={{
                      background: 'rgba(22, 163, 74, 0.15)',
                      color: '#16a34a',
                      border: '1px solid rgba(22, 163, 74, 0.3)',
                      cursor: 'pointer',
                    }}
                    onClick={() => !couponApplied && setCouponCode('FREE50')}
                  >
                    FREE50 - $5 OFF
                  </Badge>
                </div>
              </Card.Body>
            </Card>
          </Col>

          <Col lg={4}>
            {/* Order Summary */}
            <Card
              className="border-0 sticky-top"
              style={{
                borderRadius: '16px',
                background: 'rgba(255,255,255,0.05)',
                backdropFilter: 'blur(10px)',
                WebkitBackdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.08)',
                top: 100,
              }}
            >
              <Card.Body className="p-4">
                <h5 className="fw-bold mb-4">Order Summary</h5>
                <div className="d-flex justify-content-between mb-2">
                  <span style={{ color: 'rgba(255,255,255,0.5)' }}>Subtotal</span>
                  <span className="fw-medium">{fmtPrice(subtotal)}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span style={{ color: 'rgba(255,255,255,0.5)' }}>Delivery Charge</span>
                  <span className="fw-medium">{fmtPrice(deliveryFee)}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span style={{ color: 'rgba(255,255,255,0.5)' }}>Tax</span>
                  <span className="fw-medium">{fmtPrice(tax)}</span>
                </div>
                {couponApplied && (
                  <div className="d-flex justify-content-between mb-2">
                    <span style={{ color: '#16a34a' }}>Discount</span>
                    <span style={{ color: '#16a34a' }}>-{fmtPrice(couponDiscount)}</span>
                  </div>
                )}
                <hr style={{ borderColor: 'rgba(255,255,255,0.1)' }} />
                <div className="d-flex justify-content-between mb-4">
                  <strong style={{ fontSize: '1.1rem' }}>Total</strong>
                  <strong style={{ color: '#f97316', fontSize: '1.2rem' }}>{fmtPrice(finalTotal)}</strong>
                </div>
                <Button
                  className="w-100 rounded-pill fw-bold py-2 mb-2"
                  style={{
                    background: 'linear-gradient(135deg, #f97316, #ef4444)',
                    border: 'none',
                    fontSize: '1rem',
                  }}
                  onClick={() => navigate('/checkout')}
                >
                  <i className="bi bi-lock-fill me-2"></i> Proceed to Checkout
                </Button>
                <Button
                  variant="link"
                  className="w-100"
                  style={{ color: 'rgba(255,255,255,0.4)', textDecoration: 'none', fontSize: '0.85rem' }}
                  onClick={() => navigate('/categories')}
                >
                  <i className="bi bi-arrow-left me-1"></i> Continue Shopping
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Cart;
