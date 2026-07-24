import React, { useState } from 'react';
import { Container, Card, Row, Col, Form, Button, Image } from 'react-bootstrap';

const Contact = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    // In real app, send to API
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setName('');
      setEmail('');
      setMessage('');
    }, 3000);
  };

  return (
    <div style={{ background: '#0f172a', minHeight: '100vh', paddingTop: 80, paddingBottom: 100, color: '#fff' }}>
      <Container>
        <div className="text-center mb-4">
          <h4 className="fw-bold mb-2">Contact Support</h4>
          <p style={{ color: 'rgba(255,255,255,0.5)' }}>We're here to help 24/7</p>
        </div>

        <Row className="g-4">
          <Col lg={7}>
            {/* Contact Form */}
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
                <h5 className="fw-bold mb-4">
                  <i className="bi bi-envelope me-2" style={{ color: '#f97316' }}></i>
                  Send us a Message
                </h5>
                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label className="small fw-medium" style={{ color: 'rgba(255,255,255,0.7)' }}>Full Name</Form.Label>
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
                      required
                    />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label className="small fw-medium" style={{ color: 'rgba(255,255,255,0.7)' }}>Email Address</Form.Label>
                    <Form.Control
                      type="email"
                      placeholder="john@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      style={{
                        background: 'rgba(255,255,255,0.06)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        color: '#fff',
                        borderRadius: '10px',
                        padding: '12px 16px',
                      }}
                      className="shadow-none"
                      required
                    />
                  </Form.Group>
                  <Form.Group className="mb-4">
                    <Form.Label className="small fw-medium" style={{ color: 'rgba(255,255,255,0.7)' }}>Message</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={4}
                      placeholder="How can we help you?"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      style={{
                        background: 'rgba(255,255,255,0.06)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        color: '#fff',
                        borderRadius: '10px',
                      }}
                      className="shadow-none"
                      required
                    />
                  </Form.Group>
                  <Button
                    type="submit"
                    className="w-100 rounded-pill fw-bold py-2"
                    style={{
                      background: sent ? '#16a34a' : 'linear-gradient(135deg, #f97316, #ef4444)',
                      border: 'none',
                      fontSize: '1rem',
                    }}
                    disabled={sent}
                  >
                    {sent ? (
                      <><i className="bi bi-check-circle me-2"></i> Message Sent!</>
                    ) : (
                      <><i className="bi bi-send me-2"></i> Send Message</>
                    )}
                  </Button>
                </Form>
              </Card.Body>
            </Card>
          </Col>

          <Col lg={5}>
            {/* Quick Support Options */}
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
                <h5 className="fw-bold mb-4">
                  <i className="bi bi-headset me-2" style={{ color: '#f97316' }}></i>
                  Quick Support
                </h5>

                {/* WhatsApp Support */}
                <div
                  className="d-flex align-items-center p-3 mb-3 rounded-3"
                  style={{
                    background: 'rgba(22, 163, 74, 0.06)',
                    border: '1px solid rgba(22, 163, 74, 0.15)',
                    cursor: 'pointer',
                    transition: 'transform 0.2s ease',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateX(5px)')}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateX(0)')}
                  onClick={() => window.open('https://wa.me/15551234567', '_blank')}
                >
                  <div
                    className="d-flex align-items-center justify-content-center rounded-2 me-3"
                    style={{
                      width: 48,
                      height: 48,
                      background: 'rgba(22, 163, 74, 0.15)',
                      fontSize: '1.5rem',
                    }}
                  >
                    💬
                  </div>
                  <div className="flex-grow-1">
                    <h6 className="fw-bold mb-0" style={{ fontSize: '0.9rem' }}>WhatsApp Support</h6>
                    <small style={{ color: 'rgba(255,255,255,0.5)' }}>Instant replies on WhatsApp</small>
                  </div>
                  <i className="bi bi-chevron-right" style={{ color: 'rgba(255,255,255,0.3)' }}></i>
                </div>

                {/* Live Chat */}
                <div
                  className="d-flex align-items-center p-3 mb-3 rounded-3"
                  style={{
                    background: 'rgba(249, 115, 22, 0.06)',
                    border: '1px solid rgba(249, 115, 22, 0.15)',
                    cursor: 'pointer',
                    transition: 'transform 0.2s ease',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateX(5px)')}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateX(0)')}
                  onClick={() => window.location.href = '/ai-chat'}
                >
                  <div
                    className="d-flex align-items-center justify-content-center rounded-2 me-3"
                    style={{
                      width: 48,
                      height: 48,
                      background: 'rgba(249, 115, 22, 0.15)',
                      fontSize: '1.5rem',
                    }}
                  >
                    🤖
                  </div>
                  <div className="flex-grow-1">
                    <h6 className="fw-bold mb-0" style={{ fontSize: '0.9rem' }}>Live AI Chat</h6>
                    <small style={{ color: 'rgba(255,255,255,0.5)' }}>Chat with our AI assistant 24/7</small>
                  </div>
                  <i className="bi bi-chevron-right" style={{ color: 'rgba(255,255,255,0.3)' }}></i>
                </div>
              </Card.Body>
            </Card>

            {/* Contact Info */}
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
                <h5 className="fw-bold mb-4">
                  <i className="bi bi-info-circle me-2" style={{ color: '#f97316' }}></i>
                  Contact Info
                </h5>
                <div className="d-flex flex-column gap-3">
                  {[
                    { icon: 'bi-telephone', label: 'Phone', value: '+1 (555) 123-4567', href: 'tel:+15551234567' },
                    { icon: 'bi-envelope', label: 'Email', value: 'support@foodieai.com', href: 'mailto:support@foodieai.com' },
                    { icon: 'bi-geo-alt', label: 'Address', value: '123 Gourmet Street, NYC', href: null },
                    { icon: 'bi-clock', label: 'Hours', value: '24/7 Support Available', href: null },
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="d-flex align-items-center"
                      style={{ cursor: item.href ? 'pointer' : 'default' }}
                      onClick={() => item.href && (window.location.href = item.href)}
                    >
                      <i className={`bi ${item.icon} me-3`} style={{ color: '#f97316', fontSize: '1.1rem' }}></i>
                      <div>
                        <small style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.7rem' }}>{item.label}</small>
                        <p className="fw-medium mb-0" style={{ fontSize: '0.85rem' }}>{item.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Contact;
