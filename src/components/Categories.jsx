import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Form, InputGroup, Badge } from 'react-bootstrap';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const categoriesData = [
  { name: 'Pizza', icon: '🍕', color: '#ef4444', items: 24 },
  { name: 'Burger', icon: '🍔', color: '#f97316', items: 18 },
  { name: 'Biryani', icon: '🍛', color: '#16a34a', items: 15 },
  { name: 'Chinese', icon: '🥟', color: '#ef4444', items: 22 },
  { name: 'Indian', icon: '🍛', color: '#f97316', items: 28 },
  { name: 'South Indian', icon: '🫓', color: '#16a34a', items: 20 },
  { name: 'Desserts', icon: '🍦', color: '#f97316', items: 16 },
  { name: 'Beverages', icon: '🥤', color: '#16a34a', items: 14 },
  { name: 'Healthy Food', icon: '🥗', color: '#16a34a', items: 19 },
  { name: 'Fast Food', icon: '🌮', color: '#ef4444', items: 26 },
  { name: 'Seafood', icon: '🦐', color: '#f97316', items: 12 },
  { name: 'Italian', icon: '🍝', color: '#ef4444', items: 17 },
  { name: 'Japanese', icon: '🍣', color: '#f97316', items: 21 },
  { name: 'Thai', icon: '🍜', color: '#16a34a', items: 13 },
  { name: 'Mexican', icon: '🌮', color: '#f97316', items: 11 },
];

const foodItems = [
  { id: 1, name: 'Margherita Pizza', price: 14.99, image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=300', rating: 4.8, category: 'Pizza', desc: 'Fresh mozzarella, basil, olive oil' },
  { id: 2, name: 'Pepperoni Pizza', price: 16.99, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=300', rating: 4.7, category: 'Pizza', desc: 'Classic pepperoni with mozzarella' },
  { id: 3, name: 'Classic Burger', price: 12.99, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300', rating: 4.6, category: 'Burger', desc: 'Beef patty, lettuce, tomato, cheese' },
  { id: 4, name: 'Chicken Biryani', price: 16.99, image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300', rating: 4.9, category: 'Biryani', desc: 'Aromatic basmati rice with tender chicken' },
  { id: 5, name: 'Veg Biryani', price: 14.99, image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=300', rating: 4.7, category: 'Biryani', desc: 'Mixed vegetables in aromatic spices' },
  { id: 6, name: 'Kung Pao Chicken', price: 15.99, image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=300', rating: 4.6, category: 'Chinese', desc: 'Spicy stir-fried chicken with peanuts' },
  { id: 7, name: 'Chicken Tikka Masala', price: 16.99, image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300', rating: 4.8, category: 'Indian', desc: 'Tandoori chicken in creamy tomato sauce' },
  { id: 8, name: 'Butter Chicken', price: 17.99, image: '/img/f5.jpg', rating: 4.9, category: 'Indian', desc: 'Rich, creamy butter chicken curry' },
  { id: 9, name: 'Masala Dosa', price: 11.99, image: '/img/f6.jpg', rating: 4.7, category: 'South Indian', desc: 'Crispy rice crepe with potato filling' },
  { id: 10, name: 'Idli Sambar', price: 9.99, image: '/img/idli.jpg', rating: 4.6, category: 'South Indian', desc: 'Steamed rice cakes with lentil soup' },
  { id: 11, name: 'Tiramisu', price: 8.99, image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=300', rating: 4.8, category: 'Desserts', desc: 'Classic Italian coffee dessert' },
  { id: 12, name: 'Chocolate Lava Cake', price: 9.99, image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=300', rating: 4.9, category: 'Desserts', desc: 'Warm chocolate with molten center' },
  { id: 13, name: 'Fresh Lemonade', price: 4.99, image: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=300', rating: 4.5, category: 'Beverages', desc: 'Freshly squeezed lemonade' },
  { id: 14, name: 'Mango Smoothie', price: 6.99, image: 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=300', rating: 4.7, category: 'Beverages', desc: 'Creamy mango smoothie bowl' },
  { id: 15, name: 'Greek Salad', price: 12.99, image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=300', rating: 4.6, category: 'Healthy Food', desc: 'Fresh Greek salad with feta cheese' },
  { id: 16, name: 'Quinoa Bowl', price: 14.99, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300', rating: 4.7, category: 'Healthy Food', desc: 'Superfood quinoa bowl with veggies' },
  { id: 17, name: 'French Fries', price: 5.99, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=300', rating: 4.5, category: 'Fast Food', desc: 'Crispy golden French fries' },
  { id: 18, name: 'Chicken Nuggets', price: 7.99, image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=300', rating: 4.4, category: 'Fast Food', desc: 'Crispy chicken nuggets' },
];

const Categories = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { addItem } = useCart();
  const [activeCategory, setActiveCategory] = useState(searchParams.get('cat') || 'All');
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [sortBy, setSortBy] = useState('name');

  const filteredItems = foodItems
    .filter(item => {
      if (activeCategory !== 'All' && item.category !== activeCategory) return false;
      if (searchQuery && !item.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'price') return a.price - b.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return a.name.localeCompare(b.name);
    });

  const handleSearch = (e) => {
    e.preventDefault();
    // Filter is already reactive
  };

  return (
    <div style={{ background: '#0f172a', minHeight: '100vh', paddingTop: 80, paddingBottom: 80, color: '#fff' }}>
      <Container>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div>
            <h4 className="fw-bold mb-1">Categories</h4>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', margin: 0 }}>
              {filteredItems.length} items found
            </p>
          </div>
        </div>

        {/* Search */}
        <Form onSubmit={handleSearch} className="mb-3">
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
              placeholder="Search dishes..."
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
              }}
            >
              <Form.Select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'rgba(255,255,255,0.7)',
                  fontSize: '0.8rem',
                  padding: 0,
                }}
                className="shadow-none"
              >
                <option value="name">Sort</option>
                <option value="price">Price</option>
                <option value="rating">Rating</option>
              </Form.Select>
            </InputGroup.Text>
          </InputGroup>
        </Form>

        {/* Category Grid */}
        <div className="d-flex flex-wrap gap-2 mb-4">
          <Button
            size="sm"
            className="rounded-pill fw-medium px-3"
            style={{
              background: activeCategory === 'All' ? 'linear-gradient(135deg, #f97316, #ef4444)' : 'rgba(255,255,255,0.08)',
              border: '1px solid ' + (activeCategory === 'All' ? 'transparent' : 'rgba(255,255,255,0.1)'),
              color: activeCategory === 'All' ? '#fff' : 'rgba(255,255,255,0.7)',
            }}
            onClick={() => setActiveCategory('All')}
          >
            🔥 All
          </Button>
          {categoriesData.map((cat) => (
            <Button
              key={cat.name}
              size="sm"
              className="rounded-pill fw-medium px-3"
              style={{
                background: activeCategory === cat.name ? 'linear-gradient(135deg, #f97316, #ef4444)' : 'rgba(255,255,255,0.08)',
                border: '1px solid ' + (activeCategory === cat.name ? 'transparent' : 'rgba(255,255,255,0.1)'),
                color: activeCategory === cat.name ? '#fff' : 'rgba(255,255,255,0.7)',
              }}
              onClick={() => setActiveCategory(cat.name)}
            >
              {cat.icon} {cat.name}
            </Button>
          ))}
        </div>

        {/* Food Items */}
        {filteredItems.length > 0 ? (
          <Row className="g-3">
            {filteredItems.map((item) => (
              <Col xs={6} md={4} lg={3} key={item.id}>
                <Card
                  className="border-0 h-100"
                  style={{
                    borderRadius: '16px',
                    background: 'rgba(255,255,255,0.05)',
                    backdropFilter: 'blur(10px)',
                    WebkitBackdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    transition: 'transform 0.3s ease',
                    overflow: 'hidden',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-5px)')}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
                >
                  <div style={{ height: 150, overflow: 'hidden' }}>
                    <Card.Img
                      variant="top"
                      src={item.image}
                      alt={item.name}
                      style={{ height: '100%', objectFit: 'cover' }}
                    />
                    <Badge
                      className="position-absolute top-0 end-0 m-2"
                      style={{
                        background: 'rgba(0,0,0,0.6)',
                        backdropFilter: 'blur(5px)',
                        fontSize: '0.7rem',
                      }}
                    >
                      ⭐ {item.rating}
                    </Badge>
                  </div>
                  <Card.Body className="p-3">
                    <Card.Title className="fw-bold text-white mb-1" style={{ fontSize: '0.9rem' }}>
                      {item.name}
                    </Card.Title>
                    <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.75rem', marginBottom: 8 }}>
                      {item.desc}
                    </p>
                    <div className="d-flex justify-content-between align-items-center">
                      <span style={{ color: '#f97316', fontWeight: 700, fontSize: '1rem' }}>
                        ${item.price.toFixed(2)}
                      </span>
                      <Button
                        size="sm"
                        className="rounded-pill fw-bold"
                        style={{
                          background: 'linear-gradient(135deg, #f97316, #ef4444)',
                          border: 'none',
                          fontSize: '0.75rem',
                          padding: '4px 12px',
                        }}
                        onClick={() => {
                          addItem({
                            id: item.id,
                            name: item.name,
                            price: item.price,
                            image: item.image,
                            description: item.desc,
                            category: item.category,
                            rating: item.rating,
                            prepTime: '20-30 min',
                            isAvailable: true,
                          });
                        }}
                      >
                        <i className="bi bi-plus-circle me-1"></i> Add
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        ) : (
          <div className="text-center py-5">
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>😕</div>
            <h5 className="text-white-50">No items found</h5>
            <p style={{ color: 'rgba(255,255,255,0.4)' }}>Try adjusting your search or category filter</p>
            <Button
              className="rounded-pill"
              style={{
                background: 'linear-gradient(135deg, #f97316, #ef4444)',
                border: 'none',
              }}
              onClick={() => { setActiveCategory('All'); setSearchQuery(''); }}
            >
              Reset Filters
            </Button>
          </div>
        )}
      </Container>
    </div>
  );
};

export default Categories;
