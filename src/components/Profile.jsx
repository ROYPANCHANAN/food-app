import React, { useState } from 'react';
import { Container, Card, Row, Col, Button, Image, ListGroup, Badge, Modal } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const navigate = useNavigate();
  const [showLogout, setShowLogout] = useState(false);

  const orderHistory = [
    { id: '#FOOD-001', date: '2 hours ago', items: 'Margherita Pizza, Tiramisu', total: 23.98, status: 'Delivered' },
    { id: '#FOOD-002', date: 'Yesterday', items: 'Wagyu Burger, French Fries', total: 28.98, status: 'Delivered' },
    { id: '#FOOD-003', date: '3 days ago', items: 'Chicken Biryani, Raita', total: 19.98, status: 'Delivered' },
    { id: '#FOOD-004', date: '1 week ago', items: 'Sushi Platter, Miso Soup', total: 34.98, status: 'Cancelled' },
  ];

  const savedAddresses = [
    { id: 1, label: 'Home', address: '123 Main St, Downtown', isDefault: true },
    { id: 2, label: 'Office', address: '456 Business Ave, Midtown', isDefault: false },
  ];

  const favoriteRestaurants = [
    { id: 1, name: 'Pizza Paradise', rating: 4.8, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=100' },
    { id: 2, name: 'Biryani Bliss', rating: 4.9, image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=100' },
    { id: 3, name: 'Burger Barn', rating: 4.7, image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=100' },
  ];

  const handleLogout = () => {
    setShowLogout(false);
    navigate('/');
  };

  return (
    <div style={{ background: '#0f172a', minHeight: '100vh', paddingTop: 80, paddingBottom: 100, color: '#fff' }}>
      <Container>
        {/* Profile Header */}
        <Card
          className="border-0 mb-4 text-center"
          style={{
            borderRadius: '20px',
            background: 'linear-gradient(135deg, rgba(249, 115, 22, 0.1), rgba(239, 68, 68, 0.05))',
            border: '1px solid rgba(249, 115, 22, 0.15)',
          }}
        >
          <Card.Body className="p-4">
            <div className="position-relative d-inline-block mb-3">
              <Image
                src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150"
                roundedCircle
                style={{ width: 90, height: 90, objectFit: 'cover', border: '3px solid rgba(249, 115, 22, 0.3)' }}
              />
              <div
                className="position-absolute bottom-0 end-0 rounded-circle d-flex align-items-center justify-content-center"
                style={{
                  width: 28,
                  height: 28,
                  background: 'linear-gradient(135deg, #f97316, #ef4444)',
                  cursor: 'pointer',
                }}
              >
                <i className="bi bi-camera-fill" style={{ fontSize: '0.7rem', color: '#fff' }}></i>
              </div>
            </div>
            <h4 className="fw-bold mb-1">John Doe</h4>
            <p style={{ color: 'rgba(255,255,255,0.5)' }}>john.doe@example.com</p>
            <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem' }}>
              <i className="bi bi-phone me-1"></i> +1 (555) 123-4567
            </p>
            <Badge
              style={{
                background: 'rgba(16, 163, 74, 0.15)',
                color: '#16a34a',
                border: '1px solid rgba(16, 163, 74, 0.3)',
                padding: '6px 16px',
                fontSize: '0.8rem',
              }}
            >
              ⭐ Foodie Premium Member
            </Badge>
          </Card.Body>
        </Card>

        {/* Stats */}
        <Row className="g-2 mb-4">
          {[
            { label: 'Orders', value: 24, icon: '📦' },
            { label: 'Reviews', value: 12, icon: '⭐' },
            { label: 'Saved', value: 8, icon: '❤️' },
            { label: 'Points', value: 1450, icon: '🏆' },
          ].map((stat, idx) => (
            <Col xs={3} key={idx}>
              <Card
                className="border-0 text-center"
                style={{
                  borderRadius: '14px',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.06)',
                }}
              >
                <Card.Body className="p-3">
                  <div style={{ fontSize: '1.5rem', marginBottom: 4 }}>{stat.icon}</div>
                  <h5 className="fw-bold mb-0" style={{ color: '#f97316' }}>{stat.value}</h5>
                  <small style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.65rem' }}>{stat.label}</small>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Order History */}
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
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="fw-bold mb-0"><i className="bi bi-clock-history me-2" style={{ color: '#f97316' }}></i>Order History</h5>
              <Button variant="link" style={{ color: '#f97316', textDecoration: 'none', fontSize: '0.85rem' }}>View All</Button>
            </div>
            {orderHistory.map((order) => (
              <div
                key={order.id}
                className="d-flex justify-content-between align-items-center p-3 mb-2 rounded-3"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.05)',
                  cursor: 'pointer',
                }}
              >
                <div>
                  <h6 className="fw-bold mb-1" style={{ fontSize: '0.85rem' }}>{order.id}</h6>
                  <small style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.75rem' }}>{order.items}</small>
                  <br />
                  <small style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.7rem' }}>{order.date}</small>
                </div>
                <div className="text-end">
                  <div className="fw-bold" style={{ color: '#f97316' }}>${order.total.toFixed(2)}</div>
                  <Badge
                    style={{
                      background: order.status === 'Delivered'
                        ? 'rgba(22, 163, 74, 0.15)'
                        : 'rgba(239, 68, 68, 0.15)',
                      color: order.status === 'Delivered' ? '#16a34a' : '#ef4444',
                      border: `1px solid ${order.status === 'Delivered' ? '#16a34a' : '#ef4444'}33`,
                      fontSize: '0.65rem',
                    }}
                  >
                    {order.status}
                  </Badge>
                </div>
              </div>
            ))}
          </Card.Body>
        </Card>

        {/* Saved Addresses */}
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
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="fw-bold mb-0"><i className="bi bi-geo-alt me-2" style={{ color: '#f97316' }}></i>Saved Addresses</h5>
              <Button
                size="sm"
                className="rounded-pill"
                style={{
                  background: 'linear-gradient(135deg, #f97316, #ef4444)',
                  border: 'none',
                  fontSize: '0.75rem',
                }}
              >
                <i className="bi bi-plus me-1"></i> Add New
              </Button>
            </div>
            {savedAddresses.map((addr) => (
              <div
                key={addr.id}
                className="d-flex align-items-center p-3 mb-2 rounded-3"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.05)',
                }}
              >
                <div
                  className="d-flex align-items-center justify-content-center rounded-2 me-3"
                  style={{
                    width: 40,
                    height: 40,
                    background: addr.isDefault
                      ? 'linear-gradient(135deg, #f97316, #ef4444)'
                      : 'rgba(255,255,255,0.08)',
                    fontSize: '1.1rem',
                  }}
                >
                  {addr.label === 'Home' ? '🏠' : '🏢'}
                </div>
                <div className="flex-grow-1">
                  <h6 className="fw-bold mb-0" style={{ fontSize: '0.85rem' }}>
                    {addr.label} {addr.isDefault && <span style={{ color: '#f97316', fontSize: '0.7rem' }}>(Default)</span>}
                  </h6>
                  <small style={{ color: 'rgba(255,255,255,0.4)' }}>{addr.address}</small>
                </div>
                <i className="bi bi-pencil" style={{ color: 'rgba(255,255,255,0.3)', cursor: 'pointer' }}></i>
              </div>
            ))}
          </Card.Body>
        </Card>

        {/* Favorite Restaurants */}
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
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="fw-bold mb-0"><i className="bi bi-heart me-2" style={{ color: '#ef4444' }}></i>Favorite Restaurants</h5>
              <Button variant="link" style={{ color: '#f97316', textDecoration: 'none', fontSize: '0.85rem' }}>View All</Button>
            </div>
            <div className="d-flex flex-column gap-2">
              {favoriteRestaurants.map((rest) => (
                <div
                  key={rest.id}
                  className="d-flex align-items-center p-2 rounded-3"
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    cursor: 'pointer',
                  }}
                  onClick={() => navigate(`/restaurant-details/${rest.id}`)}
                >
                  <Image
                    src={rest.image}
                    rounded
                    style={{ width: 50, height: 50, objectFit: 'cover', borderRadius: '10px' }}
                    className="me-3"
                  />
                  <div className="flex-grow-1">
                    <h6 className="fw-bold mb-0" style={{ fontSize: '0.85rem' }}>{rest.name}</h6>
                    <small style={{ color: '#ffc107' }}>⭐ {rest.rating}</small>
                  </div>
                  <i className="bi bi-chevron-right" style={{ color: 'rgba(255,255,255,0.3)' }}></i>
                </div>
              ))}
            </div>
          </Card.Body>
        </Card>

        {/* Settings Options */}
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
            <h5 className="fw-bold mb-3"><i className="bi bi-gear me-2" style={{ color: '#f97316' }}></i>Settings</h5>
            {[
              { icon: 'bi-bell', label: 'Notifications', color: '#f97316' },
              { icon: 'bi-moon', label: 'Dark Mode', color: '#6366f1', toggle: true },
              { icon: 'bi-translate', label: 'Language', color: '#16a34a', value: 'English' },
              { icon: 'bi-shield-check', label: 'Privacy & Security', color: '#f97316' },
              { icon: 'bi-question-circle', label: 'Help & Support', color: '#ef4444', link: '/contact' },
            ].map((item, idx) => (
              <div
                key={idx}
                className="d-flex align-items-center py-3"
                style={{
                  borderBottom: idx < 4 ? '1px solid rgba(255,255,255,0.05)' : 'none',
                  cursor: item.link ? 'pointer' : 'default',
                }}
                onClick={() => item.link && navigate(item.link)}
              >
                <i className={`bi ${item.icon} me-3`} style={{ color: item.color, fontSize: '1.1rem' }}></i>
                <span className="flex-grow-1" style={{ fontSize: '0.9rem' }}>{item.label}</span>
                {item.toggle ? (
                  <div
                    className="rounded-pill"
                    style={{
                      width: 44,
                      height: 24,
                      background: 'linear-gradient(135deg, #f97316, #ef4444)',
                      padding: 2,
                      cursor: 'pointer',
                    }}
                  >
                    <div
                      className="rounded-circle bg-white"
                      style={{
                        width: 20,
                        height: 20,
                        float: 'right',
                      }}
                    />
                  </div>
                ) : item.value ? (
                  <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem' }}>{item.value}</span>
                ) : (
                  <i className="bi bi-chevron-right" style={{ color: 'rgba(255,255,255,0.3)' }}></i>
                )}
              </div>
            ))}
          </Card.Body>
        </Card>

        {/* Logout */}
        <Button
          className="w-100 rounded-pill fw-bold py-3 mb-4"
          variant="outline-danger"
          style={{
            borderColor: 'rgba(239, 68, 68, 0.3)',
            color: '#ef4444',
            fontSize: '1rem',
          }}
          onClick={() => setShowLogout(true)}
        >
          <i className="bi bi-box-arrow-right me-2"></i> Logout
        </Button>
      </Container>

      {/* Logout Modal */}
      <Modal show={showLogout} onHide={() => setShowLogout(false)} centered>
        <Modal.Body
          className="text-center p-4"
          style={{
            background: '#1e293b',
            borderRadius: '16px',
            border: '1px solid rgba(255,255,255,0.1)',
            color: '#fff',
          }}
        >
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>👋</div>
          <h5 className="fw-bold mb-2">Logout?</h5>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem' }}>Are you sure you want to logout?</p>
          <div className="d-flex gap-2 justify-content-center">
            <Button
              variant="outline-light"
              className="rounded-pill px-4"
              style={{ borderColor: 'rgba(255,255,255,0.2)' }}
              onClick={() => setShowLogout(false)}
            >
              Cancel
            </Button>
            <Button
              className="rounded-pill px-4 fw-bold"
              style={{ background: '#ef4444', border: 'none' }}
              onClick={handleLogout}
            >
              Yes, Logout
            </Button>
          </div>
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default Profile;
