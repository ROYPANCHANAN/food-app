import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Image, Badge, Alert, Modal } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Checkout = () => {
  const navigate = useNavigate();
  const { items, subtotal, deliveryFee, tax, total, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);
  const [processing, setProcessing] = useState(false);

  // Form fields
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [address, setAddress] = useState('');
  const [landmark, setLandmark] = useState('');
  const [deliveryInstructions, setDeliveryInstructions] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('upi');

  const paymentMethods = [
    { id: 'upi', name: 'UPI', icon: '📱', desc: 'Pay via any UPI app' },
    { id: 'phonepe', name: 'PhonePe', icon: '📲', desc: 'PhonePe wallet' },
    { id: 'googlepay', name: 'Google Pay', icon: '💳', desc: 'GPay wallet' },
    { id: 'paytm', name: 'Paytm', icon: '💰', desc: 'Paytm wallet' },
    { id: 'razorpay', name: 'Razorpay', icon: '🛡️', desc: 'Demo payment' },
    { id: 'stripe', name: 'Stripe Demo', icon: '🔒', desc: 'Card payment demo' },
    { id: 'cod', name: 'Cash on Delivery', icon: '💵', desc: 'Pay when delivered' },
  ];

  const handlePlaceOrder = () => {
    if (!name || !mobile || !address) {
      alert('Please fill in all required fields');
      return;
    }
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setShowSuccess(true);
      setTimeout(() => {
        clearCart();
        navigate('/orders');
      }, 3000);
    }, 2000);
  };

  const fmtPrice = (val) => '$' + val.toFixed(2);

  if (items.length === 0 && !showSuccess) {
    return (
      <div style={{ background: '#0f172a', minHeight: '100vh', paddingTop: 80, paddingBottom: 80, color: '#fff' }}>
        <Container className="text-center py-5">
          <div style={{ fontSize: '5rem', marginBottom: '1rem' }}>🛒</div>
          <h4 className="fw-bold mb-2">Your cart is empty</h4>
          <Button className="rounded-pill fw-bold px-4" style={{ background: 'linear-gradient(135deg, #f97316, #ef4444)', border: 'none' }}
            onClick={() => navigate('/categories')}>
            Browse Menu
          </Button>
        </Container>
      </div>
    );
  }

  return (
    <div style={{ background: '#0f172a', minHeight: '100vh', paddingTop: 80, paddingBottom: 100, color: '#fff' }}>
      <Container>
        <div className="text-center mb-4">
          <h4 className="fw-bold">Checkout</h4>
          <p style={{ color: 'rgba(255,255,255,0.5)' }}>Almost there! Fill in your details</p>
        </div>

        {/* Step Indicator */}
        <div className="d-flex justify-content-center mb-4">
          {['Details', 'Payment', 'Confirm'].map((label, idx) => (
            <div key={idx} className="d-flex align-items-center">
              <div
                className="d-flex align-items-center justify-content-center rounded-circle fw-bold"
                style={{
                  width: 36,
                  height: 36,
                  background: step >= idx + 1 ? 'linear-gradient(135deg, #f97316, #ef4444)' : 'rgba(255,255,255,0.1)',
                  color: step >= idx + 1 ? '#fff' : 'rgba(255,255,255,0.4)',
                  fontSize: '0.85rem',
                  transition: 'all 0.3s ease',
                }}
              >
                {step > idx + 1 ? '✓' : idx + 1}
              </div>
              {idx < 2 && (
                <div
                  style={{
                    width: 50,
                    height: 3,
                    background: step > idx + 1 ? 'linear-gradient(135deg, #f97316, #ef4444)' : 'rgba(255,255,255,0.1)',
                    margin: '0 6px',
                    borderRadius: 2,
                  }}
                />
              )}
            </div>
          ))}
        </div>

        <Row className="g-4">
          <Col lg={7}>
            {step === 1 && (
              <Card
                className="border-0"
                style={{
                  borderRadius: '16px',
                  background: 'rgba(255,255,255,0.05)',
                  backdropFilter: 'blur(10px)',
                  WebkitBackdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <Card.Body className="p-4">
                  <h5 className="fw-bold mb-4">
                    <i className="bi bi-person me-2" style={{ color: '#f97316' }}></i>
                    Delivery Details
                  </h5>
                  <div className="d-flex flex-column gap-3">
                    <Form.Group>
                      <Form.Label className="small fw-medium" style={{ color: 'rgba(255,255,255,0.7)' }}>
                        Full Name <span style={{ color: '#ef4444' }}>*</span>
                      </Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="John Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        style={{
                          background: 'rgba(255,255,255,0.06)',
                          border: '1px solid rgba(255,255,255,0.1)',
                          color: '#fff',
                          borderRadius: '10px',
                          padding: '12px 16px',
                        }}
                        className="shadow-none"
                      />
                    </Form.Group>
                    <Form.Group>
                      <Form.Label className="small fw-medium" style={{ color: 'rgba(255,255,255,0.7)' }}>
                        Mobile Number <span style={{ color: '#ef4444' }}>*</span>
                      </Form.Label>
                      <Form.Control
                        type="tel"
                        placeholder="+1 (555) 123-4567"
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        style={{
                          background: 'rgba(255,255,255,0.06)',
                          border: '1px solid rgba(255,255,255,0.1)',
                          color: '#fff',
                          borderRadius: '10px',
                          padding: '12px 16px',
                        }}
                        className="shadow-none"
                      />
                    </Form.Group>
                    <Form.Group>
                      <Form.Label className="small fw-medium" style={{ color: 'rgba(255,255,255,0.7)' }}>
                        Address <span style={{ color: '#ef4444' }}>*</span>
                      </Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={2}
                        placeholder="Street, building, apartment number"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        style={{
                          background: 'rgba(255,255,255,0.06)',
                          border: '1px solid rgba(255,255,255,0.1)',
                          color: '#fff',
                          borderRadius: '10px',
                        }}
                        className="shadow-none"
                      />
                    </Form.Group>
                    <Row>
                      <Col md={6}>
                        <Form.Group>
                          <Form.Label className="small fw-medium" style={{ color: 'rgba(255,255,255,0.7)' }}>
                            Landmark
                          </Form.Label>
                          <Form.Control
                            type="text"
                            placeholder="Nearby landmark"
                            value={landmark}
                            onChange={(e) => setLandmark(e.target.value)}
                            style={{
                              background: 'rgba(255,255,255,0.06)',
                              border: '1px solid rgba(255,255,255,0.1)',
                              color: '#fff',
                              borderRadius: '10px',
                            }}
                            className="shadow-none"
                          />
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group>
                          <Form.Label className="small fw-medium" style={{ color: 'rgba(255,255,255,0.7)' }}>
                            Delivery Instructions
                          </Form.Label>
                          <Form.Control
                            type="text"
                            placeholder="Gate code, etc."
                            value={deliveryInstructions}
                            onChange={(e) => setDeliveryInstructions(e.target.value)}
                            style={{
                              background: 'rgba(255,255,255,0.06)',
                              border: '1px solid rgba(255,255,255,0.1)',
                              color: '#fff',
                              borderRadius: '10px',
                            }}
                            className="shadow-none"
                          />
                        </Form.Group>
                      </Col>
                    </Row>
                  </div>
                  <div className="d-flex justify-content-end mt-4">
                    <Button
                      className="rounded-pill fw-bold px-5 py-2"
                      style={{
                        background: 'linear-gradient(135deg, #f97316, #ef4444)',
                        border: 'none',
                      }}
                      onClick={() => setStep(2)}
                    >
                      Continue <i className="bi bi-arrow-right ms-1"></i>
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            )}

            {step === 2 && (
              <Card
                className="border-0"
                style={{
                  borderRadius: '16px',
                  background: 'rgba(255,255,255,0.05)',
                  backdropFilter: 'blur(10px)',
                  WebkitBackdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <Card.Body className="p-4">
                  <h5 className="fw-bold mb-4">
                    <i className="bi bi-credit-card me-2" style={{ color: '#f97316' }}></i>
                    Payment Method
                  </h5>
                  <div className="d-flex flex-column gap-2">
                    {paymentMethods.map((pm) => (
                      <div
                        key={pm.id}
                        className="d-flex align-items-center p-3 rounded-3"
                        style={{
                          background: paymentMethod === pm.id ? 'rgba(249, 115, 22, 0.1)' : 'rgba(255,255,255,0.03)',
                          border: `1px solid ${paymentMethod === pm.id ? 'rgba(249, 115, 22, 0.3)' : 'rgba(255,255,255,0.06)'}`,
                          cursor: 'pointer',
                          transition: 'all 0.2s ease',
                        }}
                        onClick={() => setPaymentMethod(pm.id)}
                      >
                        <div
                          className="d-flex align-items-center justify-content-center rounded-2 me-3"
                          style={{
                            width: 44,
                            height: 44,
                            background: paymentMethod === pm.id
                              ? 'linear-gradient(135deg, #f97316, #ef4444)'
                              : 'rgba(255,255,255,0.08)',
                            fontSize: '1.3rem',
                          }}
                        >
                          {pm.icon}
                        </div>
                        <div className="flex-grow-1">
                          <h6 className="fw-bold text-white mb-0" style={{ fontSize: '0.9rem' }}>{pm.name}</h6>
                          <small style={{ color: 'rgba(255,255,255,0.4)' }}>{pm.desc}</small>
                        </div>
                        <div
                          className="rounded-circle d-flex align-items-center justify-content-center"
                          style={{
                            width: 22,
                            height: 22,
                            border: `2px solid ${paymentMethod === pm.id ? '#f97316' : 'rgba(255,255,255,0.2)'}`,
                          }}
                        >
                          {paymentMethod === pm.id && (
                            <div
                              style={{
                                width: 12,
                                height: 12,
                                borderRadius: '50%',
                                background: '#f97316',
                              }}
                            />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="d-flex justify-content-between mt-4">
                    <Button
                      variant="outline-light"
                      className="rounded-pill px-4"
                      style={{ borderColor: 'rgba(255,255,255,0.2)' }}
                      onClick={() => setStep(1)}
                    >
                      <i className="bi bi-arrow-left me-1"></i> Back
                    </Button>
                    <Button
                      className="rounded-pill fw-bold px-5 py-2"
                      style={{
                        background: 'linear-gradient(135deg, #f97316, #ef4444)',
                        border: 'none',
                      }}
                      onClick={() => setStep(3)}
                    >
                      Review Order <i className="bi bi-arrow-right ms-1"></i>
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            )}

            {step === 3 && (
              <Card
                className="border-0"
                style={{
                  borderRadius: '16px',
                  background: 'rgba(255,255,255,0.05)',
                  backdropFilter: 'blur(10px)',
                  WebkitBackdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <Card.Body className="p-4">
                  <h5 className="fw-bold mb-4">
                    <i className="bi bi-check-circle me-2" style={{ color: '#16a34a' }}></i>
                    Confirm Order
                  </h5>

                  <div className="mb-4">
                    <h6 className="fw-bold mb-2" style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)' }}>DELIVERY TO</h6>
                    <div className="p-3 rounded-3" style={{ background: 'rgba(255,255,255,0.04)' }}>
                      <p className="fw-bold mb-1">{name}</p>
                      <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem', margin: 0 }}>{mobile}</p>
                      <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem', margin: 0 }}>{address}{landmark ? `, ${landmark}` : ''}</p>
                      {deliveryInstructions && (
                        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', marginTop: 4 }}>
                          <i className="bi bi-info-circle me-1"></i> {deliveryInstructions}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mb-4">
                    <h6 className="fw-bold mb-2" style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)' }}>PAYMENT METHOD</h6>
                    <div className="p-3 rounded-3" style={{ background: 'rgba(255,255,255,0.04)' }}>
                      <div className="d-flex align-items-center">
                        <span style={{ fontSize: '1.3rem', marginRight: 10 }}>
                          {paymentMethods.find(p => p.id === paymentMethod)?.icon}
                        </span>
                        <span className="fw-medium">
                          {paymentMethods.find(p => p.id === paymentMethod)?.name}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <h6 className="fw-bold mb-2" style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)' }}>ORDER ITEMS</h6>
                    {items.map((cartItem) => (
                      <div key={cartItem.item.id} className="d-flex justify-content-between align-items-center mb-2 p-2 rounded-3" style={{ background: 'rgba(255,255,255,0.04)' }}>
                        <div className="d-flex align-items-center">
                          <Badge bg="light" text="dark" className="me-2">{cartItem.quantity}x</Badge>
                          <span style={{ fontSize: '0.85rem' }}>{cartItem.item.name}</span>
                        </div>
                        <span className="fw-medium" style={{ fontSize: '0.85rem', color: '#f97316' }}>
                          {fmtPrice(cartItem.item.price * cartItem.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>

                  {processing && (
                    <Alert style={{ background: 'rgba(22, 163, 74, 0.1)', border: '1px solid rgba(22, 163, 74, 0.3)', color: '#16a34a', borderRadius: '12px' }}>
                      <div className="d-flex align-items-center">
                        <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                        Processing your order...
                      </div>
                    </Alert>
                  )}

                  <div className="d-flex justify-content-between mt-4">
                    <Button
                      variant="outline-light"
                      className="rounded-pill px-4"
                      style={{ borderColor: 'rgba(255,255,255,0.2)' }}
                      onClick={() => setStep(2)}
                    >
                      <i className="bi bi-arrow-left me-1"></i> Back
                    </Button>
                    <Button
                      className="rounded-pill fw-bold px-5 py-2"
                      style={{
                        background: 'linear-gradient(135deg, #f97316, #ef4444)',
                        border: 'none',
                      }}
                      onClick={handlePlaceOrder}
                      disabled={processing}
                    >
                      {processing ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                          Processing...
                        </>
                      ) : (
                        <>
                          <i className="bi bi-lock-fill me-2"></i>
                          Place Order - {fmtPrice(total)}
                        </>
                      )}
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            )}
          </Col>

          <Col lg={5}>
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
                <h6 className="fw-bold mb-3">Order Summary</h6>
                <div className="d-flex justify-content-between mb-2">
                  <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem' }}>Subtotal</span>
                  <span className="fw-medium">{fmtPrice(subtotal)}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem' }}>Delivery</span>
                  <span className="fw-medium">{fmtPrice(deliveryFee)}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem' }}>Tax</span>
                  <span className="fw-medium">{fmtPrice(tax)}</span>
                </div>
                <hr style={{ borderColor: 'rgba(255,255,255,0.1)' }} />
                <div className="d-flex justify-content-between">
                  <strong>Total</strong>
                  <strong style={{ color: '#f97316', fontSize: '1.2rem' }}>{fmtPrice(total)}</strong>
                </div>
                <div className="mt-3 p-3 rounded-3" style={{ background: 'rgba(255,255,255,0.04)' }}>
                  <small style={{ color: 'rgba(255,255,255,0.5)' }}>
                    <i className="bi bi-shield-check me-1" style={{ color: '#16a34a' }}></i> Secure checkout
                  </small>
                  <br />
                  <small style={{ color: 'rgba(255,255,255,0.5)' }}>
                    <i className="bi bi-arrow-return-left me-1" style={{ color: '#f97316' }}></i> Easy cancellation within 5 min
                  </small>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* Success Modal */}
      <Modal show={showSuccess} centered backdrop="static" keyboard={false}>
        <Modal.Body
          className="text-center p-5"
          style={{
            background: '#0f172a',
            borderRadius: '20px',
            border: '1px solid rgba(255,255,255,0.1)',
            color: '#fff',
          }}
        >
          <div
            className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
            style={{
              width: 80,
              height: 80,
              background: 'rgba(22, 163, 74, 0.15)',
              fontSize: '3rem',
            }}
          >
            ✅
          </div>
          <h4 className="fw-bold mb-2">Order Placed! 🎉</h4>
          <p style={{ color: 'rgba(255,255,255,0.6)' }}>Your delicious food is being prepared!</p>
          <div className="spinner-border" style={{ color: '#f97316' }} role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="small mt-2" style={{ color: 'rgba(255,255,255,0.4)' }}>Redirecting to your orders...</p>
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default Checkout;
