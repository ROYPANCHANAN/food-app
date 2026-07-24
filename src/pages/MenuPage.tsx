import React, { useState } from 'react';
import { Container, Row, Col, Nav, Form, InputGroup, Badge, Button } from 'react-bootstrap';
import MenuCard from '../components/MenuCard';
import { menuItems, categories, dietaryFilters } from '../data/menuData';

const MenuPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeDietary, setActiveDietary] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'name' | 'price' | 'rating'>('name');

  const filteredItems = menuItems
    .filter((item) => {
      if (activeCategory !== 'All' && item.category !== activeCategory) return false;
      if (searchQuery && !item.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
          !item.description.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      if (activeDietary.length > 0) {
        const itemDiets = item.dietary || [];
        return activeDietary.some((d) => itemDiets.includes(d));
      }
      return true;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'price': return a.price - b.price;
        case 'rating': return b.rating - a.rating;
        default: return a.name.localeCompare(b.name);
      }
    });

  const toggleDietary = (diet: string) => {
    setActiveDietary((prev) =>
      prev.includes(diet) ? prev.filter((d) => d !== diet) : [...prev, diet]
    );
  };

  return (
    <div className="min-vh-100 pt-5" style={{ background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)' }}>
      <Container className="py-4">
        <div className="text-center mb-5 pt-4">
          <h1 className="fw-bold mb-3">
            Our Premium{' '}
            <span style={{ background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Menu
            </span>
          </h1>
          <p className="text-muted fs-5">Discover chef-curated dishes made with the finest ingredients</p>
        </div>

        <div className="mb-4">
          <Row className="g-3 align-items-center">
            <Col md={6}>
              <InputGroup className="shadow-sm">
                <InputGroup.Text className="bg-white border-end-0"><i className="bi bi-search text-muted"></i></InputGroup.Text>
                <Form.Control type="text" placeholder="Search dishes..." value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)} className="border-start-0 ps-0"
                  style={{ borderRadius: '0 10px 10px 0' }} />
              </InputGroup>
            </Col>
            <Col md={3}>
              <Form.Select value={sortBy} onChange={(e) => setSortBy(e.target.value as any)} className="shadow-sm" style={{ borderRadius: '10px' }}>
                <option value="name">Sort by Name</option>
                <option value="price">Sort by Price</option>
                <option value="rating">Sort by Rating</option>
              </Form.Select>
            </Col>
            <Col md={3} className="text-end">
              <span className="text-muted"><Badge bg="primary" className="me-1">{filteredItems.length}</Badge>items found</span>
            </Col>
          </Row>
        </div>

        <div className="mb-4 d-flex flex-wrap gap-2">
          <small className="text-muted me-2 align-self-center fw-bold">Dietary:</small>
          {dietaryFilters.map((diet) => (
            <Button key={diet} variant={activeDietary.includes(diet) ? 'primary' : 'outline-primary'}
              size="sm" className="rounded-pill" onClick={() => toggleDietary(diet)}>
              {diet === 'vegetarian' ? '??' : diet === 'vegan' ? '??' : diet === 'gluten-free' ? '??' : '??'} {diet}
            </Button>
          ))}
        </div>

        <Nav className="mb-4 flex-nowrap overflow-auto pb-2" style={{ gap: '0.5rem' }}>
          {categories.map((category) => (
            <Nav.Item key={category}>
              <Button variant={activeCategory === category ? 'primary' : 'light'}
                className="rounded-pill fw-medium px-4 shadow-sm"
                onClick={() => setActiveCategory(category)}
                style={{
                  background: activeCategory === category ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#fff',
                  border: 'none', whiteSpace: 'nowrap',
                  color: activeCategory === category ? '#fff' : '#333',
                }}>
                {category === 'All' ? '??? All' :
                 category === 'Pizza' ? '??' : category === 'Italian' ? '??' :
                 category === 'Korean' ? '????' : category === 'Seafood' ? '??' :
                 category === 'Burgers' ? '??' : category === 'Thai' ? '??' :
                 category === 'Salads' ? '??' : category === 'Indian' ? '??' :
                 category === 'Japanese' ? '??' : category === 'American' ? '????' : '??'} {category}
              </Button>
            </Nav.Item>
          ))}
        </Nav>

        {filteredItems.length > 0 ? (
          <Row>{filteredItems.map((item) => (<MenuCard key={item.id} item={item} />))}</Row>
        ) : (
          <div className="text-center py-5">
            <i className="bi bi-emoji-frown" style={{ fontSize: '4rem', color: '#ccc' }}></i>
            <h4 className="text-muted mt-3">No dishes found</h4>
            <p className="text-muted">Try adjusting your filters or search query</p>
            <Button variant="primary" className="rounded-pill"
              onClick={() => { setActiveCategory('All'); setSearchQuery(''); setActiveDietary([]); }}>
              Reset Filters
            </Button>
          </div>
        )}
      </Container>
    </div>
  );
};

export default MenuPage;

