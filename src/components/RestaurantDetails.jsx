import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Badge, Image, Carousel, ListGroup, Form } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const restaurantData = {
  1: {
    id: 1, name: 'Pizza Paradise', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400',
    images: [
      'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600',
      'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600',
      'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600',
    ],
    rating: 4.8, time: '25-35 min', distance: '0.8 km', offer: '50% OFF', open: true,
    category: 'Pizza', address: '123 Main St, Downtown', phone: '+1 (555) 234-5678',
    description: 'Authentic Italian pizzas made with imported ingredients and baked in a wood-fired oven.',
    menuCategories: [
      {
        name: 'Classic Pizzas',
        items: [
          { id: 101, name: 'Margherita Pizza', price: 14.99, image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=200', rating: 4.8, desc: 'Fresh mozzarella, San Marzano tomatoes, basil' },
          { id: 102, name: 'Pepperoni Pizza', price: 16.99, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=200', rating: 4.7, desc: 'Double pepperoni, mozzarella, oregano' },
          { id: 103, name: 'Mushroom Truffle Pizza', price: 17.99, image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=200', rating: 4.9, desc: 'Wild mushrooms, truffle oil, arugula' },
        ],
      },
      {
        name: 'Specialty Pizzas',
        items: [
          { id: 104, name: 'BBQ Chicken Pizza', price: 18.99, image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=200', rating: 4.6, desc: 'Grilled chicken, BBQ sauce, red onions' },
          { id: 105, name: 'Veggie Supreme', price: 15.99, image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=200', rating: 4.5, desc: 'Bell peppers, olives, onions, mushrooms' },
        ],
      },
      {
        name: 'Sides & Desserts',
        items: [
          { id: 106, name: 'Garlic Bread', price: 5.99, image: 'https://images.unsplash.com/photo-1619535860434-ba1d8fa12544?w=200', rating: 4.4, desc: 'Toasted bread with garlic butter' },
          { id: 107, name: 'Tiramisu', price: 8.99, image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=200', rating: 4.8, desc: 'Classic Italian coffee dessert' },
        ],
      },
    ],
    reviews: [
      { id: 1, user: 'Sarah M.', rating: 5, text: 'Best pizza in town! The crust is perfectly crispy.', date: '2 days ago', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50' },
      { id: 2, user: 'John D.', rating: 4, text: 'Great food, delivery was fast. Will order again!', date: '1 week ago', avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=50' },
      { id: 3, user: 'Emily R.', rating: 5, text: 'The truffle pizza is amazing! Highly recommended.', date: '2 weeks ago', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50' },
    ],
  },
};

const RestaurantDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [activeMenuCat, setActiveMenuCat] = useState(0);
  const [quantities, setQuantities] = useState({});

  const restaurant = restaurantData[parseInt(id)] || restaurantData[1];
  if (!restaurant) {
    return (
      <div style={{ background: '#0f172a', minHeight: '100vh', paddingTop: 80, color: '#fff' }} className="text-center py-5">
        <h4>Restaurant not found</h4>
        <Button className="mt-3 rounded-pill" style={{ background: 'linear-gradient(135deg, #f97316, #ef4444)', border: 'none' }} onClick={() => navigate('/restaurants')}>
          Back to Restaurants
        </Button>
      </div>
    );
  }

  const updateQty = (itemId, delta) => {
    setQuantities(prev => ({
      ...prev,
      [itemId]: Math.max(0, (prev[itemId] || 0) + delta),
    }));
  };

  return (
    <div style={{ background: '#0f172a', minHeight: '100vh', paddingBottom: 100, color: '#fff' }}>
      {/* Image Carousel */}
      <div style={{ position: 'relative' }}>
        <Carousel indicators={false} interval={3000}>
          {restaurant.images.map((img, idx) => (
            <Carousel.Item key={idx}>
              <div style={{ height: 300, background: `url(${img}) center/cover` }} />
            </Carousel.Item>
          ))}
        </Carousel>
        <Button
          variant="link"
          className="position-absolute top-0 start-0 m-3 text-white"
          onClick={() => navigate(-1)}
          style={{ zIndex: 10, fontSize: '1.5rem', textDecoration: 'none' }}
        >
          <i className="bi bi-arrow-left"></i>
        </Button>
        {restaurant.offer && (
          <Badge
            className="position-absolute top-0 end-0 m-3 fw-bold"
            style={{
              background: 'linear-gradient(135deg, #f97316, #ef4444)',
              border: 'none',
              fontSize: '0.85rem',
              padding: '8px 16px',
              borderRadius: '10px',
              zIndex: 10,
            }}
          >
            🔥 {restaurant.offer}
          </Badge>
        )}
      </div>

      <Container className="mt-3">
        {/* Restaurant Info */}
        <Card
          className="border-0 mb-4"
          style={{
            borderRadius: '16px',
            background: 'rgba(255,255,255,0.05)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <Card.Body>
            <div className="d-flex justify-content-between align-items-start mb-2">
              <div>
                <h4 className="fw-bold mb-1">{restaurant.name}</h4>
                <span
                  className="badge rounded-pill px-3 py-1"
                  style={{
                    background: 'rgba(249, 115, 22, 0.15)',
                    color: '#f97316',
                    border: '1px solid rgba(249, 115, 22, 0.3)',
                    fontSize: '0.75rem',
                  }}
                >
                  {restaurant.category}
                </span>
              </div>
              <Badge
                style={{
                  background: restaurant.open ? 'rgba(22, 163, 74, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                  color: restaurant.open ? '#16a34a' : '#ef4444',
                  border: `1px solid ${restaurant.open ? '#16a34a' : '#ef4444'}33`,
                  fontSize: '0.8rem',
                  padding: '6px 14px',
                }}
              >
                {restaurant.open ? '● Open' : '● Closed'}
              </Badge>
            </div>

            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem' }}>{restaurant.description}</p>

            <div className="d-flex gap-3 flex-wrap mb-3">
              <div className="d-flex align-items-center">
                <i className="bi bi-star-fill" style={{ color: '#ffc107' }}></i>
                <span className="ms-1 fw-bold">{restaurant.rating}</span>
              </div>
              <div className="d-flex align-items-center" style={{ color: 'rgba(255,255,255,0.5)' }}>
                <i className="bi bi-clock me-1"></i> {restaurant.time}
              </div>
              <div className="d-flex align-items-center" style={{ color: 'rgba(255,255,255,0.5)' }}>
                <i className="bi bi-geo-alt me-1"></i> {restaurant.distance}
              </div>
              <div className="d-flex align-items-center" style={{ color: 'rgba(255,255,255,0.5)' }}>
                <i className="bi bi-telephone me-1"></i> {restaurant.phone}
              </div>
            </div>

            <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem' }}>
              <i className="bi bi-geo-alt me-1"></i> {restaurant.address}
            </p>
          </Card.Body>
        </Card>

        {/* Menu Categories */}
        <div className="d-flex gap-2 mb-3 overflow-auto pb-2" style={{ scrollbarWidth: 'none' }}>
          {restaurant.menuCategories.map((cat, idx) => (
            <Button
              key={idx}
              size="sm"
              className="rounded-pill fw-medium px-4 flex-shrink-0"
              style={{
                background: activeMenuCat === idx ? 'linear-gradient(135deg, #f97316, #ef4444)' : 'rgba(255,255,255,0.08)',
                border: '1px solid ' + (activeMenuCat === idx ? 'transparent' : 'rgba(255,255,255,0.1)'),
                color: activeMenuCat === idx ? '#fff' : 'rgba(255,255,255,0.7)',
              }}
              onClick={() => setActiveMenuCat(idx)}
            >
              {cat.name}
            </Button>
          ))}
        </div>

        {/* Menu Items */}
        <h5 className="fw-bold mb-3">{restaurant.menuCategories[activeMenuCat]?.name}</h5>
        <div className="d-flex flex-column gap-2 mb-4">
          {restaurant.menuCategories[activeMenuCat]?.items.map((item) => (
            <Card
              key={item.id}
              className="border-0"
              style={{
                borderRadius: '14px',
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              <Card.Body className="p-3">
                <Row className="align-items-center">
                  <Col xs={3} sm={2}>
                    <Image
                      src={item.image}
                      alt={item.name}
                      rounded
                      style={{ width: '100%', height: 70, objectFit: 'cover', borderRadius: '10px' }}
                    />
                  </Col>
                  <Col xs={5} sm={6}>
                    <h6 className="fw-bold text-white mb-1">{item.name}</h6>
                    <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.75rem', margin: 0 }}>
                      {item.desc}
                    </p>
                    <div className="d-flex align-items-center mt-1">
                      <span style={{ color: '#ffc107', fontSize: '0.75rem' }}>⭐ {item.rating}</span>
                    </div>
                  </Col>
                  <Col xs={4} sm={4} className="text-end">
                    <div className="fw-bold mb-2" style={{ color: '#f97316', fontSize: '1rem' }}>
                      ${item.price.toFixed(2)}
                    </div>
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
                        onClick={() => updateQty(item.id, -1)}
                        disabled={!quantities[item.id]}
                      >
                        <i className="bi bi-dash"></i>
                      </Button>
                      <span className="fw-bold" style={{ minWidth: 20, textAlign: 'center' }}>
                        {quantities[item.id] || 0}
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
                        onClick={() => {
                          updateQty(item.id, 1);
                          addItem({
                            id: item.id,
                            name: item.name,
                            price: item.price,
                            image: item.image,
                            description: item.desc,
                            category: restaurant.category,
                            rating: item.rating,
                            prepTime: '20-30 min',
                            isAvailable: true,
                          });
                        }}
                      >
                        <i className="bi bi-plus"></i>
                      </Button>
                    </div>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          ))}
        </div>

        {/* Reviews */}
        <h5 className="fw-bold mb-3">Reviews & Ratings ⭐</h5>
        <div className="d-flex flex-column gap-2 mb-4">
          {restaurant.reviews.map((review) => (
            <Card
              key={review.id}
              className="border-0"
              style={{
                borderRadius: '14px',
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              <Card.Body className="p-3">
                <div className="d-flex align-items-center mb-2">
                  <Image
                    src={review.avatar}
                    roundedCircle
                    style={{ width: 36, height: 36, objectFit: 'cover' }}
                    className="me-2"
                  />
                  <div>
                    <h6 className="fw-bold text-white mb-0" style={{ fontSize: '0.85rem' }}>{review.user}</h6>
                    <small style={{ color: 'rgba(255,255,255,0.4)' }}>{review.date}</small>
                  </div>
                  <div className="ms-auto">
                    {[...Array(5)].map((_, i) => (
                      <i
                        key={i}
                        className="bi bi-star-fill"
                        style={{ color: i < review.rating ? '#ffc107' : 'rgba(255,255,255,0.15)', fontSize: '0.75rem' }}
                      ></i>
                    ))}
                  </div>
                </div>
                <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem', margin: 0 }}>{review.text}</p>
              </Card.Body>
            </Card>
          ))}
        </div>

        {/* Add Review */}
        <Card
          className="border-0 mb-4"
          style={{
            borderRadius: '14px',
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          <Card.Body>
            <h6 className="fw-bold mb-3">Write a Review</h6>
            <div className="d-flex gap-1 mb-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <i key={star} className="bi bi-star-fill" style={{ color: 'rgba(255,255,255,0.2)', fontSize: '1.3rem', cursor: 'pointer' }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#ffc107'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.2)'}
                ></i>
              ))}
            </div>
            <Form.Control
              as="textarea"
              rows={2}
              placeholder="Share your experience..."
              style={{
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.1)',
                color: '#fff',
                borderRadius: '10px',
                fontSize: '0.85rem',
                marginBottom: 8,
              }}
              className="shadow-none"
            />
            <Button
              size="sm"
              className="rounded-pill fw-bold px-4"
              style={{
                background: 'linear-gradient(135deg, #f97316, #ef4444)',
                border: 'none',
              }}
            >
              <i className="bi bi-send me-1"></i> Submit Review
            </Button>
          </Card.Body>
        </Card>
      </Container>
    </div>
  );
};

export default RestaurantDetails;
