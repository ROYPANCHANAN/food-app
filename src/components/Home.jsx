import React, { useState, useEffect, useRef } from 'react';
import {
  Container, Row, Col, Card, Button, Form, InputGroup,
  Badge, Carousel
} from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const categoriesList = [
  { name: 'Pizza', icon: '🍕', color: '#ef4444' },
  { name: 'Burger', icon: '🍔', color: '#f97316' },
  { name: 'Biryani', icon: '🍛', color: '#16a34a' },
  { name: 'Chinese', icon: '🥟', color: '#ef4444' },
  { name: 'Indian', icon: '🍛', color: '#f97316' },
  { name: 'South Indian', icon: '🫓', color: '#16a34a' },
  { name: 'Desserts', icon: '🍦', color: '#f97316' },
  { name: 'Beverages', icon: '🥤', color: '#16a34a' },
  { name: 'Healthy', icon: '🥗', color: '#16a34a' },
  { name: 'Fast Food', icon: '🌮', color: '#ef4444' },
];

const featuredRestaurants = [
  {
    id: 1, name: 'Pizza Paradise', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400',
    rating: 4.8, time: '25-35 min', distance: '0.8 km', offer: '50% OFF', open: true,
    category: 'Pizza',
  },
  {
    id: 2, name: 'Burger Barn', image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=400',
    rating: 4.7, time: '20-30 min', distance: '1.2 km', offer: 'Buy 1 Get 1', open: true,
    category: 'Burger',
  },
  {
    id: 3, name: 'Biryani Bliss', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400',
    rating: 4.9, time: '30-40 min', distance: '2.1 km', offer: 'Free Drink', open: true,
    category: 'Biryani',
  },
  {
    id: 4, name: 'Dragon Wok', image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=400',
    rating: 4.6, time: '20-30 min', distance: '1.5 km', offer: '20% OFF', open: false,
    category: 'Chinese',
  },
  {
    id: 5, name: 'Taste of India', image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400',
    rating: 4.8, time: '25-35 min', distance: '0.5 km', offer: '15% OFF', open: true,
    category: 'Indian',
  },
];

const popularDishes = [
  { id: 1, name: 'Margherita Pizza', price: 14.99, image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=300', rating: 4.8, restaurant: 'Pizza Paradise' },
  { id: 2, name: 'Wagyu Burger', price: 22.99, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300', rating: 4.9, restaurant: 'Burger Barn' },
  { id: 3, name: 'Chicken Biryani', price: 16.99, image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300', rating: 4.9, restaurant: 'Biryani Bliss' },
  { id: 4, name: 'Sushi Platter', price: 28.99, image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=300', rating: 4.9, restaurant: 'Sushi Master' },
  { id: 5, name: 'Chicken Tikka Masala', price: 16.99, image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300', rating: 4.7, restaurant: 'Taste of India' },
  { id: 6, name: 'Tiramisu', price: 8.99, image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=300', rating: 4.8, restaurant: 'Dolce Vita' },
];

const Home = () => {
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const categoriesRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/categories?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const scrollCategories = (direction) => {
    if (categoriesRef.current) {
      categoriesRef.current.scrollBy({
        left: direction * 200,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div style={{ background: '#0f172a', minHeight: '100vh', paddingBottom: 80, color: '#fff' }}>
      {/* Hero Section */}
      <section
        className="position-relative overflow-hidden"
        style={{
          padding: '120px 0 60px',
          background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)',
        }}
      >
        {/* Animated background particles */}
        <div className="position-absolute w-100 h-100" style={{ pointerEvents: 'none', opacity: 0.3 }}>
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="position-absolute rounded-circle"
              style={{
                width: Math.random() * 4 + 2 + 'px',
                height: Math.random() * 4 + 2 + 'px',
                background: Math.random() > 0.5 ? '#f97316' : '#ef4444',
                top: Math.random() * 100 + '%',
                left: Math.random() * 100 + '%',
                animation: `float ${3 + Math.random() * 5}s ease-in-out infinite`,
                animationDelay: Math.random() * 5 + 's',
              }}
            />
          ))}
        </div>

        <Container className="position-relative">
          <Row className="align-items-center">
            <Col lg={7}>
              <Badge
                className="mb-3 px-3 py-2 fw-bold"
                style={{
                  background: 'linear-gradient(135deg, #f97316, #ef4444)',
                  fontSize: '0.8rem',
                  letterSpacing: '1px',
                  textTransform: 'uppercase',
                  border: 'none',
                }}
              >
                🤖 AI-Powered Food Delivery
              </Badge>
              <h1 className="fw-bold mb-3" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: 1.2 }}>
                Premium Dining{' '}
                <span
                  style={{
                    background: 'linear-gradient(135deg, #f97316, #ef4444)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  Delivered
                </span>{' '}
                with AI
              </h1>
              <p className="mb-4" style={{ color: 'rgba(255,255,255,0.6)', fontSize: '1.1rem', lineHeight: 1.8 }}>
                Experience the future of food delivery. AI-curated recommendations,
                real-time tracking, and intelligent chatbot assistance.
              </p>

              {/* Search Bar */}
              <Form onSubmit={handleSearch} className="mb-4" style={{ maxWidth: 500 }}>
                <InputGroup className="shadow-lg">
                  <InputGroup.Text
                    style={{
                      background: 'rgba(255,255,255,0.1)',
                      border: '1px solid rgba(255,255,255,0.15)',
                      borderRight: 'none',
                      borderRadius: '50px 0 0 50px',
                    }}
                  >
                    <i className="bi bi-search" style={{ color: 'rgba(255,255,255,0.5)' }}></i>
                  </InputGroup.Text>
                  <Form.Control
                    type="text"
                    placeholder="Search for food, restaurants, cuisine..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    style={{
                      background: 'rgba(255,255,255,0.1)',
                      border: '1px solid rgba(255,255,255,0.15)',
                      borderLeft: 'none',
                      borderRight: 'none',
                      color: '#fff',
                      padding: '14px 16px',
                      fontSize: '0.95rem',
                    }}
                    className="shadow-none"
                  />
                  <Button
                    type="submit"
                    style={{
                      background: 'linear-gradient(135deg, #f97316, #ef4444)',
                      border: 'none',
                      borderRadius: '0 50px 50px 0',
                      padding: '0 24px',
                    }}
                  >
                    <i className="bi bi-arrow-right"></i>
                  </Button>
                </InputGroup>
              </Form>

              <div className="d-flex gap-4 flex-wrap">
                <div>
                  <h3 className="fw-bold mb-0" style={{ color: '#f97316' }}>500+</h3>
                  <small style={{ color: 'rgba(255,255,255,0.5)' }}>Premium Dishes</small>
                </div>
                <div>
                  <h3 className="fw-bold mb-0" style={{ color: '#f97316' }}>50K+</h3>
                  <small style={{ color: 'rgba(255,255,255,0.5)' }}>Happy Customers</small>
                </div>
                <div>
                  <h3 className="fw-bold mb-0" style={{ color: '#f97316' }}>30 min</h3>
                  <small style={{ color: 'rgba(255,255,255,0.5)' }}>Avg. Delivery</small>
                </div>
              </div>
            </Col>

            <Col lg={5} className="d-none d-lg-block">
              <div className="position-relative" style={{ perspective: '1000px' }}>
                <img
                  src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500"
                  alt="Premium Food"
                  className="img-fluid rounded-4"
                  style={{
                    transform: 'rotateY(-5deg) rotateX(3deg)',
                    boxShadow: '0 30px 60px rgba(0,0,0,0.5)',
                    borderRadius: '20px',
                  }}
                />
                <div
                  className="position-absolute rounded-4 overflow-hidden shadow-lg"
                  style={{ bottom: '-20px', right: '-20px', width: '180px' }}
                >
                  <img
                    src="https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=200"
                    alt="Dessert"
                    className="img-fluid"
                  />
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Special Offers Banner */}
      <Container className="mb-4">
        <Card
          className="border-0 overflow-hidden"
          style={{
            borderRadius: '20px',
            background: 'linear-gradient(135deg, #f97316, #ef4444)',
          }}
        >
          <Card.Body className="p-4 text-center text-white">
            <h4 className="fw-bold mb-2">🔥 Special Offer!</h4>
            <p className="mb-3 opacity-90">Get 20% OFF on your first order. Use code: <strong>FOODIE20</strong></p>
            <Button
              variant="light"
              className="rounded-pill fw-bold px-4"
              onClick={() => navigate('/categories')}
            >
              Order Now <i className="bi bi-arrow-right ms-1"></i>
            </Button>
          </Card.Body>
        </Card>
      </Container>

      {/* Food Categories Slider */}
      <Container className="mb-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="fw-bold mb-0">Categories</h5>
          <Link to="/categories" style={{ color: '#f97316', textDecoration: 'none', fontSize: '0.9rem' }}>
            View All <i className="bi bi-chevron-right"></i>
          </Link>
        </div>
        <div className="position-relative">
          <Button
            variant="link"
            className="position-absolute start-0 top-50 translate-middle-y z-index-1"
            style={{ color: '#fff', fontSize: '1.5rem', display: categoriesList.length > 5 ? 'block' : 'none' }}
            onClick={() => scrollCategories(-1)}
          >
            <i className="bi bi-chevron-left"></i>
          </Button>
          <div
            ref={categoriesRef}
            className="d-flex gap-3 overflow-auto pb-2"
            style={{ scrollBehavior: 'smooth', scrollbarWidth: 'none' }}
          >
            {categoriesList.map((cat, idx) => (
              <div
                key={idx}
                className="text-center flex-shrink-0"
                style={{ cursor: 'pointer', width: 80 }}
                onClick={() => navigate(`/categories?cat=${cat.name}`)}
              >
                <div
                  className="d-flex align-items-center justify-content-center rounded-3 mb-2 mx-auto"
                  style={{
                    width: 70,
                    height: 70,
                    background: `linear-gradient(135deg, ${cat.color}22, ${cat.color}11)`,
                    border: `1px solid ${cat.color}33`,
                    fontSize: '1.8rem',
                    transition: 'transform 0.3s ease',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.1)')}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                >
                  {cat.icon}
                </div>
                <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.75rem', fontWeight: 500 }}>
                  {cat.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Container>

      {/* Featured Restaurants */}
      <Container className="mb-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="fw-bold mb-0">Featured Restaurants</h5>
          <Link to="/restaurants" style={{ color: '#f97316', textDecoration: 'none', fontSize: '0.9rem' }}>
            View All <i className="bi bi-chevron-right"></i>
          </Link>
        </div>
        <div className="d-flex gap-3 overflow-auto pb-2" style={{ scrollbarWidth: 'none' }}>
          {featuredRestaurants.map((rest) => (
            <div
              key={rest.id}
              className="flex-shrink-0"
              style={{ cursor: 'pointer', width: 280 }}
              onClick={() => navigate(`/restaurant-details/${rest.id}`)}
            >
              <Card
                className="border-0 h-100"
                style={{
                  borderRadius: '16px',
                  background: 'rgba(255,255,255,0.05)',
                  backdropFilter: 'blur(10px)',
                  WebkitBackdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                  overflow: 'hidden',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.3)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div className="position-relative" style={{ height: 160 }}>
                  <Card.Img
                    variant="top"
                    src={rest.image}
                    alt={rest.name}
                    style={{ height: '100%', objectFit: 'cover' }}
                  />
                  {/* Offer Badge */}
                  {rest.offer && (
                    <Badge
                      className="position-absolute top-0 start-0 m-2 fw-bold"
                      style={{
                        background: 'linear-gradient(135deg, #f97316, #ef4444)',
                        border: 'none',
                        fontSize: '0.75rem',
                      }}
                    >
                      {rest.offer}
                    </Badge>
                  )}
                  {/* Open/Closed Status */}
                  <Badge
                    className="position-absolute top-0 end-0 m-2"
                    style={{
                      background: rest.open ? '#16a34a' : '#ef4444',
                      border: 'none',
                      fontSize: '0.7rem',
                    }}
                  >
                    {rest.open ? '● Open' : '● Closed'}
                  </Badge>
                </div>
                <Card.Body>
                  <Card.Title className="fw-bold text-white mb-1" style={{ fontSize: '1rem' }}>
                    {rest.name}
                  </Card.Title>
                  <div className="d-flex align-items-center gap-3 mb-2">
                    <span style={{ color: '#ffc107', fontSize: '0.85rem' }}>
                      ⭐ {rest.rating}
                    </span>
                    <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem' }}>
                      🕐 {rest.time}
                    </span>
                    <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem' }}>
                      📍 {rest.distance}
                    </span>
                  </div>
                  <span
                    className="badge rounded-pill px-3 py-1"
                    style={{
                      background: `rgba(249, 115, 22, 0.15)`,
                      color: '#f97316',
                      fontSize: '0.7rem',
                      border: `1px solid rgba(249, 115, 22, 0.3)`,
                    }}
                  >
                    {rest.category}
                  </span>
                </Card.Body>
              </Card>
            </div>
          ))}
        </div>
      </Container>

      {/* Popular Dishes */}
      <Container className="mb-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="fw-bold mb-0">Popular Dishes 🔥</h5>
          <Link to="/categories" style={{ color: '#f97316', textDecoration: 'none', fontSize: '0.9rem' }}>
            View All <i className="bi bi-chevron-right"></i>
          </Link>
        </div>
        <Row className="g-3">
          {popularDishes.map((dish) => (
            <Col xs={6} md={4} lg={2} key={dish.id}>
              <Card
                className="border-0 h-100"
                style={{
                  borderRadius: '16px',
                  background: 'rgba(255,255,255,0.05)',
                  backdropFilter: 'blur(10px)',
                  WebkitBackdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  transition: 'transform 0.3s ease',
                  cursor: 'pointer',
                  overflow: 'hidden',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-5px)')}
                onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
              >
                <div style={{ height: 140, overflow: 'hidden' }}>
                  <Card.Img
                    variant="top"
                    src={dish.image}
                    alt={dish.name}
                    style={{ height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <Card.Body className="p-3">
                  <Card.Title className="fw-bold text-white mb-1" style={{ fontSize: '0.85rem' }}>
                    {dish.name}
                  </Card.Title>
                  <div className="d-flex justify-content-between align-items-center">
                    <span style={{ color: '#f97316', fontWeight: 700, fontSize: '0.9rem' }}>
                      ${dish.price.toFixed(2)}
                    </span>
                    <span style={{ color: '#ffc107', fontSize: '0.75rem' }}>
                      ⭐ {dish.rating}
                    </span>
                  </div>
                  <small style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.7rem' }}>
                    {dish.restaurant}
                  </small>
                  <Button
                    size="sm"
                    className="w-100 mt-2 rounded-pill fw-bold"
                    style={{
                      background: 'linear-gradient(135deg, #f97316, #ef4444)',
                      border: 'none',
                      fontSize: '0.75rem',
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      addItem({
                        id: dish.id,
                        name: dish.name,
                        price: dish.price,
                        image: dish.image,
                        description: `Delicious ${dish.name} from ${dish.restaurant}`,
                        category: 'Popular',
                        rating: dish.rating,
                        prepTime: '20-30 min',
                        isAvailable: true,
                      });
                    }}
                  >
                    <i className="bi bi-plus-circle me-1"></i> Add
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      {/* AI Food Assistant Button */}
      <Container className="mb-4">
        <Card
          className="border-0 overflow-hidden"
          style={{
            borderRadius: '20px',
            background: 'linear-gradient(135deg, #1e293b, #0f172a)',
            border: '1px solid rgba(249, 115, 22, 0.2)',
          }}
        >
          <Card.Body className="p-4">
            <Row className="align-items-center">
              <Col xs={8}>
                <div className="d-flex align-items-center mb-2">
                  <span
                    className="d-inline-flex align-items-center justify-content-center rounded-2 me-2"
                    style={{
                      width: 40,
                      height: 40,
                      background: 'linear-gradient(135deg, #f97316, #ef4444)',
                      fontSize: '1.3rem',
                    }}
                  >
                    🤖
                  </span>
                  <h5 className="fw-bold text-white mb-0">AI Food Assistant</h5>
                </div>
                <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem', marginBottom: 0 }}>
                  Get personalized recommendations, dietary advice & calorie info
                </p>
              </Col>
              <Col xs={4} className="text-end">
                <Button
                  className="rounded-pill fw-bold px-3 py-2"
                  style={{
                    background: 'linear-gradient(135deg, #f97316, #ef4444)',
                    border: 'none',
                    fontSize: '0.85rem',
                  }}
                  onClick={() => navigate('/ai-chat')}
                >
                  Chat Now <i className="bi bi-chevron-right ms-1"></i>
                </Button>
              </Col>
            </Row>
          </Card.Body>
        </Card>
      </Container>

      {/* Scroll to top */}
      {showScrollTop && (
        <Button
          className="position-fixed rounded-circle shadow-lg"
          style={{
            bottom: 100,
            right: 20,
            width: 45,
            height: 45,
            background: 'linear-gradient(135deg, #f97316, #ef4444)',
            border: 'none',
            zIndex: 1000,
          }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <i className="bi bi-arrow-up"></i>
        </Button>
      )}
    </div>
  );
};

export default Home;
