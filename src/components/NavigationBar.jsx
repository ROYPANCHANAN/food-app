import React, { useState } from 'react';
import { Navbar, Container, Nav, Button } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const NavigationBar = () => {
  const { totalItems } = useCart();
  const location = useLocation();
  const [expanded, setExpanded] = useState(false);

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <Navbar
      expand="lg"
      fixed="top"
      expanded={expanded}
      onToggle={setExpanded}
      className="shadow-sm"
      style={{
        background: 'rgba(15, 23, 42, 0.95)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
      }}
      variant="dark"
    >
      <Container>
        <Link to="/" className="text-decoration-none" onClick={() => setExpanded(false)}>
          <Navbar.Brand className="d-flex align-items-center fw-bold fs-4">
            <span
              className="d-inline-flex align-items-center justify-content-center rounded-2 me-2"
              style={{
                width: 32,
                height: 32,
                background: 'linear-gradient(135deg, #f97316, #ef4444)',
                fontSize: '1rem',
              }}
            >
              🍽️
            </span>
            <span style={{ color: '#fff' }}>Foodie</span>
            <span style={{ color: '#f97316' }}>AI</span>
          </Navbar.Brand>
        </Link>

        <Navbar.Toggle aria-controls="main-navbar" />

        <Navbar.Collapse id="main-navbar">
          <Nav className="mx-auto gap-1">
            <Nav.Link
              as={Link}
              to="/"
              active={isActive('/')}
              onClick={() => setExpanded(false)}
              className="px-3 fw-medium"
              style={{
                color: isActive('/') ? '#f97316' : 'rgba(255,255,255,0.7)',
                borderRadius: '8px',
              }}
            >
              <i className="bi bi-house-fill me-1"></i> Home
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/categories"
              active={isActive('/categories')}
              onClick={() => setExpanded(false)}
              className="px-3 fw-medium"
              style={{
                color: isActive('/categories') ? '#f97316' : 'rgba(255,255,255,0.7)',
                borderRadius: '8px',
              }}
            >
              <i className="bi bi-grid-fill me-1"></i> Categories
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/restaurants"
              active={isActive('/restaurants')}
              onClick={() => setExpanded(false)}
              className="px-3 fw-medium"
              style={{
                color: isActive('/restaurants') ? '#f97316' : 'rgba(255,255,255,0.7)',
                borderRadius: '8px',
              }}
            >
              <i className="bi bi-shop me-1"></i> Restaurants
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/ai-chat"
              active={isActive('/ai-chat')}
              onClick={() => setExpanded(false)}
              className="px-3 fw-medium"
              style={{
                color: isActive('/ai-chat') ? '#f97316' : 'rgba(255,255,255,0.7)',
                borderRadius: '8px',
              }}
            >
              <i className="bi bi-robot me-1"></i> AI Chef
            </Nav.Link>
          </Nav>

          <div className="d-flex align-items-center gap-2">
            <Link to="/notifications" onClick={() => setExpanded(false)}>
              <Button variant="link" className="text-white-50 p-1 position-relative">
                <i className="bi bi-bell-fill" style={{ fontSize: '1.2rem' }}></i>
                <span
                  className="position-absolute top-0 start-100 translate-middle rounded-circle"
                  style={{
                    width: 8,
                    height: 8,
                    background: '#ef4444',
                  }}
                ></span>
              </Button>
            </Link>
            <Link to="/cart" onClick={() => setExpanded(false)}>
              <Button
                variant="outline-light"
                className="position-relative rounded-pill px-3"
                style={{ borderColor: 'rgba(255,255,255,0.2)' }}
              >
                <i className="bi bi-cart-fill me-1"></i>
                <span className="d-none d-sm-inline">Cart</span>
                {totalItems > 0 && (
                  <span
                    className="position-absolute top-0 start-100 translate-middle badge rounded-pill"
                    style={{
                      background: '#ef4444',
                      fontSize: '0.65rem',
                      padding: '3px 6px',
                    }}
                  >
                    {totalItems}
                  </span>
                )}
              </Button>
            </Link>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavigationBar;
