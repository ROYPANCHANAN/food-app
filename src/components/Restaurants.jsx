import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Badge, Form, InputGroup } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const restaurantsData = [
  { id: 1, name: 'Pizza Paradise', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400', rating: 4.8, time: '25-35 min', distance: '0.8 km', offer: '50% OFF', open: true, category: 'Pizza', address: '123 Main St, Downtown' },
  { id: 2, name: 'Burger Barn', image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=400', rating: 4.7, time: '20-30 min', distance: '1.2 km', offer: 'Buy 1 Get 1', open: true, category: 'Burger', address: '456 Oak Ave, Midtown' },
  { id: 3, name: 'Biryani Bliss', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400', rating: 4.9, time: '30-40 min', distance: '2.1 km', offer: 'Free Drink', open: true, category: 'Biryani', address: '789 Spice Rd, East Side' },
  { id: 4, name: 'Dragon Wok', image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=400', rating: 4.6, time: '20-30 min', distance: '1.5 km', offer: '20% OFF', open: false, category: 'Chinese', address: '321 Dragon Ln, Chinatown' },
  { id: 5, name: 'Taste of India', image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400', rating: 4.8, time: '25-35 min', distance: '0.5 km', offer: '15% OFF', open: true, category: 'Indian', address: '555 Curry Blvd, West End' },
  { id: 6, name: 'Sakura Sushi', image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400', rating: 4.9, time: '20-30 min', distance: '1.8 km', offer: 'Free Sushi Roll', open: true, category: 'Japanese', address: '222 Cherry Blossom Way' },
  { id: 7, name: 'Sweet Tooth', image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400', rating: 4.7, time: '15-20 min', distance: '0.9 km', offer: 'Buy 2 Get 1', open: true, category: 'Desserts', address: '777 Sugar Ave' },
  { id: 8, name: 'Green Bowl', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400', rating: 4.5, time: '15-25 min', distance: '2.3 km', offer: '10% OFF', open: true, category: 'Healthy Food', address: '123 Health St' },
  { id: 9, name: 'Taco Fiesta', image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400', rating: 4.6, time: '20-30 min', distance: '1.1 km', offer: 'Free Nachos', open: false, category: 'Fast Food', address: '456 Fiesta Dr' },
  { id: 10, name: 'Thai Orchid', image: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400', rating: 4.7, time: '25-35 min', distance: '1.6 km', offer: '20% OFF', open: true, category: 'Thai', address: '888 Orchid Rd' },
];

const Restaurants = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterOpen, setFilterOpen] = useState(false);
  const [sortBy, setSortBy] = useState('name');

  const filtered = restaurantsData
    .filter(r => {
      if (searchQuery && !r.name.toLowerCase().includes(searchQuery.toLowerCase()) && !r.category.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      if (filterOpen && !r.open) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'distance') return parseFloat(a.distance) - parseFloat(b.distance);
      return a.name.localeCompare(b.name);
    });

  return (
    <div style={{ background: '#0f172a', minHeight: '100vh', paddingTop: 80, paddingBottom: 80, color: '#fff' }}>
      <Container>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h4 className="fw-bold mb-0">Restaurants</h4>
          <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem' }}>{filtered.length} near you</span>
        </div>

        <Form className="mb-3">
          <InputGroup>
            <InputGroup.Text
              style={{
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRight: 'none',
                borderRadius: '12px 0 0 12px',
              }}
            >
              <i className="bi bi-search" style={{ color: 'rgba(255,255,255,0.5)' }}></i>
            </InputGroup.Text>
            <Form.Control
              type="text"
              placeholder="Search restaurants or cuisine..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderLeft: 'none',
                color: '#fff',
                padding: '10px 14px',
              }}
              className="shadow-none"
            />
            <InputGroup.Text
              style={{
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderLeft: 'none',
                borderRadius: '0 12px 12px 0',
                cursor: 'pointer',
              }}
              onClick={() => setFilterOpen(!filterOpen)}
            >
              <i className="bi bi-funnel" style={{ color: filterOpen ? '#f97316' : 'rgba(255,255,255,0.5)' }}></i>
            </InputGroup.Text>
          </InputGroup>
        </Form>

        <div className="d-flex gap-2 mb-4">
          <Button
            size="sm"
            className="rounded-pill fw-medium px-3"
            style={{
              background: sortBy === 'name' ? 'linear-gradient(135deg, #f97316, #ef4444)' : 'rgba(255,255,255,0.08)',
              border: '1px solid ' + (sortBy === 'name' ? 'transparent' : 'rgba(255,255,255,0.1)'),
              color: sortBy === 'name' ? '#fff' : 'rgba(255,255,255,0.7)',
            }}
            onClick={() => setSortBy('name')}
          >
            A-Z
          </Button>
          <Button
            size="sm"
            className="rounded-pill fw-medium px-3"
            style={{
              background: sortBy === 'rating' ? 'linear-gradient(135deg, #f97316, #ef4444)' : 'rgba(255,255,255,0.08)',
              border: '1px solid ' + (sortBy === 'rating' ? 'transparent' : 'rgba(255,255,255,0.1)'),
              color: sortBy === 'rating' ? '#fff' : 'rgba(255,255,255,0.7)',
            }}
            onClick={() => setSortBy('rating')}
          >
            ⭐ Rating
          </Button>
          <Button
            size="sm"
            className="rounded-pill fw-medium px-3"
            style={{
              background: sortBy === 'distance' ? 'linear-gradient(135deg, #f97316, #ef4444)' : 'rgba(255,255,255,0.08)',
              border: '1px solid ' + (sortBy === 'distance' ? 'transparent' : 'rgba(255,255,255,0.1)'),
              color: sortBy === 'distance' ? '#fff' : 'rgba(255,255,255,0.7)',
            }}
            onClick={() => setSortBy('distance')}
          >
            📍 Nearest
          </Button>
          <Button
            size="sm"
            className="rounded-pill fw-medium px-3"
            style={{
              background: filterOpen ? 'linear-gradient(135deg, #16a34a, #22c55e)' : 'rgba(255,255,255,0.08)',
              border: '1px solid ' + (filterOpen ? 'transparent' : 'rgba(255,255,255,0.1)'),
              color: filterOpen ? '#fff' : 'rgba(255,255,255,0.7)',
            }}
            onClick={() => setFilterOpen(!filterOpen)}
          >
            {filterOpen ? '● Open Only' : '● All'}
          </Button>
        </div>

        <Row className="g-3">
          {filtered.map((rest) => (
            <Col xs={12} sm={6} lg={4} key={rest.id}>
              <Card
                className="border-0 h-100"
                style={{
                  borderRadius: '16px',
                  background: 'rgba(255,255,255,0.05)',
                  backdropFilter: 'blur(10px)',
                  WebkitBackdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                  cursor: 'pointer',
                  overflow: 'hidden',
                }}
                onClick={() => navigate(`/restaurant-details/${rest.id}`)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.3)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div className="position-relative" style={{ height: 180 }}>
                  <Card.Img
                    variant="top"
                    src={rest.image}
                    alt={rest.name}
                    style={{ height: '100%', objectFit: 'cover' }}
                  />
                  {rest.offer && (
                    <Badge
                      className="position-absolute top-0 start-0 m-2 fw-bold"
                      style={{
                        background: 'linear-gradient(135deg, #f97316, #ef4444)',
                        border: 'none',
                        fontSize: '0.8rem',
                        padding: '6px 12px',
                        borderRadius: '8px',
                      }}
                    >
                      🔥 {rest.offer}
                    </Badge>
                  )}
                  <Badge
                    className="position-absolute top-0 end-0 m-2"
                    style={{
                      background: rest.open ? 'rgba(22, 163, 74, 0.9)' : 'rgba(239, 68, 68, 0.9)',
                      backdropFilter: 'blur(5px)',
                      border: 'none',
                      fontSize: '0.75rem',
                      padding: '5px 10px',
                      borderRadius: '8px',
                    }}
                  >
                    {rest.open ? '● Open' : '● Closed'}
                  </Badge>
                  <div
                    className="position-absolute bottom-0 start-0 end-0 p-2"
                    style={{
                      background: 'linear-gradient(transparent, rgba(0,0,0,0.8))',
                    }}
                  >
                    <span
                      className="badge rounded-pill px-3 py-1"
                      style={{
                        background: 'rgba(249, 115, 22, 0.9)',
                        fontSize: '0.7rem',
                      }}
                    >
                      {rest.category}
                    </span>
                  </div>
                </div>
                <Card.Body>
                  <Card.Title className="fw-bold text-white mb-2">{rest.name}</Card.Title>
                  <div className="d-flex align-items-center gap-3 mb-2" style={{ fontSize: '0.85rem' }}>
                    <span style={{ color: '#ffc107' }}>⭐ {rest.rating}</span>
                    <span style={{ color: 'rgba(255,255,255,0.5)' }}>🕐 {rest.time}</span>
                    <span style={{ color: 'rgba(255,255,255,0.5)' }}>📍 {rest.distance}</span>
                  </div>
                  <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', margin: 0 }}>
                    <i className="bi bi-geo-alt me-1"></i> {rest.address}
                  </p>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default Restaurants;
